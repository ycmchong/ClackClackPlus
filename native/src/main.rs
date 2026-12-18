#![windows_subsystem = "windows"]
mod audio;
mod input;
mod menu;
mod win;
use serde_json::{json, Value};
use std::{cell::RefCell, path::PathBuf, ptr::null_mut};
use tauri::{
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder,
};
use windows_sys::Win32::{
    Foundation::*, System::Threading::CreateMutexW, UI::WindowsAndMessaging::*,
};

// Raw Input, the tray and all window mutations run on the same GUI thread.
// Never hold a cross-thread lock during a modal window message loop.
thread_local! { static PET:RefCell<Option<Pet>>=const{RefCell::new(None)}; }
fn access(f: impl FnOnce(&mut Pet)) {
    PET.with(|cell| {
        if let Ok(mut slot) = cell.try_borrow_mut() {
            if let Some(p) = slot.as_mut() {
                f(p)
            }
        }
    })
}
fn send(w: &WebviewWindow, msg: Value) {
    let data = win::wide(&msg.to_string());
    let _ = w.with_webview(move |view| unsafe {
        if let Ok(core) = view.controller().CoreWebView2() {
            let _ = core.PostWebMessageAsJson(windows::core::PCWSTR(data.as_ptr()));
        }
    });
}
struct Pet {
    w: WebviewWindow,
    h: HWND,
    path: PathBuf,
    breeds: Vec<Value>,
    state: Value,
    ready: bool,
    panel: bool,
    blank: bool,
    hidden: bool,
    auto: bool,
    override_show: bool,
    audio_mode: bool,
    input: input::Input,
    music: Option<audio::Audio>,
    test: String,
    simulated: bool,
}
impl Pet {
    fn action(&self, action: &str, id: &str) {
        send(&self.w, json!({"action":action,"id":id}))
    }
    fn save(&self) {
        if self.ready && !self.panel && !self.hidden {
            win::save(&self.w, &self.path)
        }
    }
    fn update(&mut self) {
        let active = self.ready && !self.panel && !self.hidden && self.state["paused"] != true;
        let dj = self.audio_mode || self.state["mode"] == "dj";
        let caps = self.state["labels"] == true && self.state["privacy"] != true;
        unsafe {
            self.input
                .set(self.h, active && !dj && self.test.is_empty(), caps, &self.w)
        }
        if active && self.audio_mode {
            if self.music.is_none() {
                self.music = Some(audio::Audio::start(self.w.clone()))
            }
        } else {
            self.music = None
        }
        self.apply_hit();
    }
    fn apply_hit(&self) {
        let _ = self
            .w
            .set_ignore_cursor_events(!self.panel && (self.blank || self.state["pass"] == true));
        unsafe {
            if !self.panel
                && !self.hidden
                && self.blank
                && (self.state["paused"] == true || self.state["mode"] == "dj")
            {
                SetTimer(self.h, input::PROBE, 40, None);
            } else {
                KillTimer(self.h, input::PROBE);
            }
        }
    }
    fn visible(&mut self, on: bool) {
        if on == !self.hidden {
            return;
        }
        self.hidden = !on;
        if on {
            let _ = self.w.show();
        } else {
            let _ = self.w.hide();
        }
        self.action(
            if on && !self.panel {
                "resume"
            } else {
                "suspend"
            },
            "",
        );
        self.update();
    }
    fn show(&mut self) {
        if self.auto {
            self.override_show = true;
            self.auto = false
        }
        self.visible(true)
    }
    fn fullscreen(&mut self) {
        if self.panel || (self.hidden && !self.auto) {
            return;
        }
        let covered =
            self.state["fullscreen"] == true && unsafe { win::covered(self.h, &self.state) };
        if !covered {
            self.override_show = false;
            if self.auto {
                self.auto = false;
                self.visible(true)
            }
        } else if !self.override_show && !self.hidden {
            self.auto = true;
            self.visible(false)
        }
    }
    fn panel(&mut self, open: bool) {
        if open == self.panel {
            return;
        }
        if open {
            self.save()
        }
        self.panel = open;
        self.blank = false;
        self.update();
        let _ = self.w.set_focusable(open);
        if open {
            let (mut x, mut y) = (800., 640.);
            if let Ok(Some(m)) = self.w.current_monitor() {
                let area = m.work_area().size.to_logical::<f64>(m.scale_factor());
                x = area.width.min(x);
                y = area.height.min(y);
            }
            let _ = self.w.set_size(tauri::LogicalSize::new(x, y));
            let _ = self.w.center();
            let _ = self.w.set_focus();
        } else {
            let _ = self.w.set_size(tauri::LogicalSize::new(564., 480.));
            win::restore(&self.w, Some(&self.path));
        }
    }
    fn settings(&mut self, d: &Value) -> Result<Value, String> {
        if !self.panel {
            return Err("请先打开设置".into());
        }
        match d["method"].as_str().unwrap_or_default() {
            "startup" | "setStartup" => {
                let set = if d["method"] == "setStartup" {
                    d["enabled"].as_bool()
                } else {
                    None
                };
                if !self.test.is_empty() {
                    if let Some(b) = set {
                        self.simulated = b
                    }
                    return Ok(json!({"enabled":self.simulated,"requiresApproval":false}));
                }
                win::startup(set).map_err(|e| e.to_string())
            }
            "apps" => Ok(win::apps()),
            "browse" => Ok(unsafe { win::browse(self.h) }),
            _ => Err("未知设置项".into()),
        }
    }
    fn choose(&mut self, id: usize) {
        match id {
            1 => {
                if self.hidden {
                    self.show()
                } else {
                    self.visible(false)
                }
            }
            2 | 3 => {
                self.show();
                self.action("pairMode", if id == 2 { "solo" } else { "duo" })
            }
            4 => self.action("swapRoles", ""),
            5 => self.action("dj", ""),
            6 => {
                self.show();
                self.action("settings", "")
            }
            7..=9 => self.action("toggle", ["paused", "privacyMode", "clickThrough"][id - 7]),
            10 => {
                self.show();
                if self.panel {
                    win::reset(&self.path);
                } else {
                    win::restore(&self.w, None);
                    self.save()
                }
            }
            11 | 12 => {
                self.save();
                self.w.app_handle().exit(if id == 11 { 71 } else { 0 })
            }
            100..=299 => {
                self.show();
                if let Some(cat) = self.breeds.get(id % 100) {
                    self.action(
                        if id >= 200 { "mouseBreed" } else { "breed" },
                        cat[0].as_str().unwrap_or_default(),
                    )
                }
            }
            _ => (),
        }
    }
    fn popup(&mut self) {
        let id = unsafe { menu::popup(self) };
        self.action("resetInput", "");
        if self.test != "--test-menu" {
            self.choose(id)
        }
    }
    fn message(&mut self, d: Value) {
        match d["action"].as_str().unwrap_or_default() {
            "ready" if !self.ready => {
                self.breeds = d["breeds"].as_array().cloned().unwrap_or_default();
                self.ready = true;
                if self.test.is_empty() {
                    self.show();
                    let _ = self.w.eval(
                        "if(window.importedV6)window.petHost.postMessage({action:'migrated'})",
                    );
                } else {
                    let _ = self.w.eval(format!(
                        "window.testMode={:?};{}",
                        self.test,
                        include_str!("../test.js")
                    ));
                }
            }
            "state" => {
                self.state = d;
                let top = self.test.is_empty() && self.state["top"] == true;
                let _ = self.w.set_always_on_top(top);
                let tip = if self.state["privacy"] == true {
                    " · 隐私模式"
                } else if self.state["paused"] == true {
                    " · 已暂停"
                } else if self.state["labels"] == true {
                    " · 键位飘字开启"
                } else {
                    ""
                };
                if let Some(t) = self.w.app_handle().tray_by_id("pet") {
                    let _ = t.set_tooltip(Some(format!("Clack Clack · 个人版{tip}")));
                }
                if self.test.is_empty() {
                    unsafe {
                        if self.state["fullscreen"] == true {
                            SetTimer(self.h, input::CHECK, 400, None);
                        } else {
                            KillTimer(self.h, input::CHECK);
                            self.fullscreen()
                        }
                    }
                }
                self.update();
            }
            "blank" => {
                self.blank = d["blank"] == true;
                self.apply_hit();
            }
            "migrated" if self.test.is_empty() => {
                if let Some(dir) = self.path.parent() {
                    let _ = std::fs::remove_file(dir.join("v6-preferences.json"));
                }
            }
            "audioMode" => {
                self.audio_mode = d["enabled"] == true;
                self.update()
            }
            "desktopRequest" => {
                let answer = match self.settings(&d) {
                    Ok(value) => json!({"value":value}),
                    Err(error) => json!({"error":error}),
                };
                let mut reply = answer;
                reply["action"] = json!("reply");
                reply["request"] = d["request"].clone();
                send(&self.w, reply)
            }
            "panel" => self.panel(d["open"] == true),
            "drag" if !self.panel && self.test.is_empty() => {
                let _ = self.w.start_dragging();
            }
            "menu" if !self.panel => self.popup(),
            "exercise" if !self.test.is_empty() => {
                if let Some(id) = d["id"].as_u64() {
                    self.choose(id as usize)
                }
                if let Some(input) = d.get("input") {
                    send(&self.w, input.clone())
                }
            }
            "finished" if !self.test.is_empty() => {
                let mut result = d;
                result["native"] = self.state.clone();
                result["panel"] = json!(self.panel);
                result["audio"] = json!(self.music.is_some());
                result["tray"] = json!(self.w.app_handle().tray_by_id("pet").is_some());
                if self.test == "--test-save" {
                    let _ = self.w.set_position(tauri::PhysicalPosition::new(123, 91));
                    win::save(&self.w, &self.path);
                }
                result["position"] = json!(self.w.outer_position().ok().map(|p| (p.x, p.y)));
                let _ = std::fs::write(format!("{}.json", self.test), result.to_string());
                self.w
                    .app_handle()
                    .exit(if result["ok"] == true { 0 } else { 1 })
            }
            _ => (),
        }
    }
}

#[tauri::command]
fn pet(window: WebviewWindow, data: Value) {
    let _ = window.run_on_main_thread(move || access(|p| p.message(data)));
}

fn main() {
    let test = std::env::args()
        .find(|s| {
            matches!(
                &**s,
                "--test" | "--test-menu" | "--test-save" | "--test-restore"
            )
        })
        .unwrap_or_default();
    let checking = !test.is_empty();
    let mutex = unsafe {
        let name = if checking {
            r"Local\ClackClackPersonal13Test"
        } else {
            r"Local\ClackClackPersonal13"
        };
        let lock = CreateMutexW(std::ptr::null(), 0, win::wide(name).as_ptr());
        if lock.is_null() || GetLastError() == ERROR_ALREADY_EXISTS {
            std::process::exit(if checking { 2 } else { 0 })
        }
        lock
    };
    let root = PathBuf::from(std::env::var_os("LOCALAPPDATA").unwrap()).join(if checking {
        "ClackClackPersonalTestV7"
    } else {
        "ClackClackPersonal"
    });
    std::fs::create_dir_all(&root).unwrap();
    let app = tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![pet])
        .setup(move |app| {
            let path = root.join("placement-v5.json");
            let prefs=std::fs::read(root.join("v6-preferences.json")).ok()
              .and_then(|data|serde_json::from_slice::<Value>(&data).ok()).unwrap_or_default();
            let init=format!(r#"if(location.hostname==='tauri.localhost'&&window===top){{
              const prefs={prefs};
              if(prefs){{
                for(const [key,value] of Object.entries(prefs)){{
                  if(key.startsWith('clack-clack.preview.')&&typeof value==='string'&&localStorage.getItem(key)===null)
                    localStorage.setItem(key,value);
                }}
                window.importedV6=true;
              }}
            }}"#);
            let w = WebviewWindowBuilder::new(app, "main", WebviewUrl::App("index.html".into()))
                .title("Clack Clack · 个人版")
                .decorations(false)
                .shadow(false)
                .transparent(true)
                .resizable(false)
                .skip_taskbar(true)
                .focused(false)
                .focusable(false)
                .visible(false)
                .inner_size(564., 480.)
                .initialization_script(init)
                .data_directory(root.join("WebView7"))
                .on_navigation(|u| {
                    matches!(u.host_str(), Some("tauri.localhost")) && u.path() == "/index.html"
                        || u.as_str() == "http://tauri.localhost/"
                })
                .devtools(false)
                .build()?;
            let h = w.hwnd()?.0;
            w.with_webview(|view|unsafe{
                if let Ok(settings)=view.controller().CoreWebView2().and_then(|c|c.Settings()){
                  let _=settings.SetAreDefaultContextMenusEnabled(false);
                  let _=settings.SetIsZoomControlEnabled(false);
                  let _=settings.SetAreDevToolsEnabled(false);
                }
            })?;
            if !unsafe { input::attach(h) } {
                return Err("window subclass failed".into());
            }
            win::restore(&w, Some(&path));
            if checking {
                let _ = w.show();
            }
            let wc = w.clone();
            w.on_window_event(move |e| match e {
                tauri::WindowEvent::CloseRequested { .. } => {
                    access(|p| p.save());
                    wc.app_handle().exit(0)
                }
                tauri::WindowEvent::Moved(_) => access(|p| unsafe {
                    SetTimer(p.h, input::SAVE, 300, None);
                }),
                _ => (),
            });
            let tray = TrayIconBuilder::with_id("pet")
                .icon(app.default_window_icon().ok_or("missing icon")?.clone())
                .tooltip("Clack Clack · 个人版")
                .show_menu_on_left_click(false)
                .on_tray_icon_event(|_, e| match e {
                    TrayIconEvent::DoubleClick {
                        button: MouseButton::Left,
                        ..
                    } => access(|p| p.choose(6)),
                    TrayIconEvent::Click {
                        button: MouseButton::Right,
                        button_state: MouseButtonState::Up,
                        ..
                    } => access(|p| p.popup()),
                    _ => (),
                })
                .build(app)?;
            app.manage(tray);
            PET.with(|cell| {
                *cell.borrow_mut() = Some(Pet {
                    w,
                    h,
                    path,
                    test,
                    breeds: Vec::new(),
                    state: Value::Null,
                    ready: false,
                    panel: false,
                    blank: false,
                    hidden: !checking,
                    auto: false,
                    override_show: false,
                    audio_mode: false,
                    input: Default::default(),
                    music: None,
                    simulated: false,
                })
            });
            let handle = app.handle().clone();
            std::thread::spawn(move || {
                std::thread::sleep(std::time::Duration::from_secs(if checking {
                    30
                } else {
                    15
                }));
                let _ = handle.run_on_main_thread(move || {
                    access(|p| {
                        if checking || !p.ready {
                            if !checking {
                                unsafe {
                                    MessageBoxW(
                                        null_mut(),
                                        win::wide("WebView2 页面未就绪，请检查运行环境。").as_ptr(),
                                        win::wide("Clack Clack").as_ptr(),
                                        MB_ICONERROR,
                                    );
                                }
                            }
                            p.w.app_handle().exit(3)
                        }
                    })
                });
            });
            Ok(())
        })
        .build(tauri::generate_context!());
    let code = match app {
        Ok(a) => a.run_return(|_, _| {}),
        Err(err) => {
            if checking {
                let _ = std::fs::write("startup-error.txt", err.to_string());
            } else {
                unsafe {
                    MessageBoxW(
                        null_mut(),
                        win::wide(&err.to_string()).as_ptr(),
                        win::wide("Clack Clack").as_ptr(),
                        MB_ICONERROR,
                    );
                }
            }
            1
        }
    };
    unsafe {
        CloseHandle(mutex);
    }
    if code == 71 {
        let _ = std::process::Command::new(std::env::current_exe().unwrap()).spawn();
        return;
    }
    std::process::exit(code)
}
