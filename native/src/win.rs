use super::*;
use std::{
    mem::{size_of, zeroed},
    path::Path,
};
use windows_sys::Win32::{Graphics::Gdi::*, System::Threading::*, UI::Controls::Dialogs::*};
use winreg::{enums::*, RegKey};
pub fn wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain([0]).collect()
}

pub fn startup(set: Option<bool>) -> Result<Value, std::io::Error> {
    let command = format!("\"{}\"", std::env::current_exe()?.display());
    let path = r"Software\Microsoft\Windows\CurrentVersion\Run";
    let root = RegKey::predef(HKEY_CURRENT_USER);
    let name = "ClackClackPersonal";
    if let Some(on) = set {
        let (key, _) = root.create_subkey(path)?;
        if on {
            key.set_value(name, &command)?
        } else if let Err(e) = key.delete_value(name) {
            if e.kind() != std::io::ErrorKind::NotFound {
                return Err(e);
            }
        }
    }
    let current: String = root
        .open_subkey(path)
        .and_then(|key| key.get_value(name))
        .unwrap_or_default();
    Ok(json!({"enabled":current.eq_ignore_ascii_case(&command),"requiresApproval":false}))
}
unsafe fn app_path(hwnd: HWND) -> Option<String> {
    let mut pid = 0;
    GetWindowThreadProcessId(hwnd, &mut pid);
    if pid == 0 || pid == std::process::id() {
        return None;
    }
    let h = OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, 0, pid);
    if h.is_null() {
        return None;
    }
    let mut buf = [0u16; 4096];
    let mut n = buf.len() as u32;
    let ok = QueryFullProcessImageNameW(h, 0, buf.as_mut_ptr(), &mut n);
    CloseHandle(h);
    (ok != 0).then(|| String::from_utf16_lossy(&buf[..n as usize]))
}
fn app(path: String) -> Value {
    let p = Path::new(&path);
    let name = p.file_stem().unwrap_or_default().to_string_lossy();
    json!({"id":path.to_lowercase(),"appName":name,"name":name,"dir":p.parent().unwrap_or(Path::new("")).display().to_string(),"title":p.file_name().unwrap_or_default().to_string_lossy()})
}
pub fn apps() -> Value {
    unsafe extern "system" fn each(h: HWND, l: isize) -> i32 {
        if IsWindowVisible(h) != 0 && GetWindow(h, GW_OWNER).is_null() {
            if let Some(p) = app_path(h) {
                let list = &mut *(l as *mut Vec<Value>);
                if !list.iter().any(|a| a["id"] == p.to_lowercase()) {
                    list.push(app(p))
                }
            }
        }
        1
    }
    let mut list: Vec<Value> = Vec::new();
    unsafe {
        EnumWindows(Some(each), &mut list as *mut _ as isize);
    }
    Value::Array(list)
}
pub unsafe fn browse(h: HWND) -> Value {
    let mut file = [0u16; 4096];
    let filter = wide("Windows 应用 (*.exe)\0*.exe\0");
    let mut o: OPENFILENAMEW = zeroed();
    o.lStructSize = size_of::<OPENFILENAMEW>() as u32;
    o.hwndOwner = h;
    o.lpstrFilter = filter.as_ptr();
    o.lpstrFile = file.as_mut_ptr();
    o.nMaxFile = file.len() as u32;
    o.Flags = OFN_FILEMUSTEXIST | OFN_NOCHANGEDIR;
    if GetOpenFileNameW(&mut o) == 0 {
        return Value::Null;
    }
    app(String::from_utf16_lossy(
        &file[..file.iter().position(|x| *x == 0).unwrap_or(0)],
    ))
}
pub unsafe fn covered(pet: HWND, state: &Value) -> bool {
    let h = GetForegroundWindow();
    if h.is_null() || h == pet || IsIconic(h) != 0 {
        return false;
    }
    let mut mi: MONITORINFO = zeroed();
    mi.cbSize = size_of::<MONITORINFO>() as u32;
    if GetMonitorInfoW(MonitorFromWindow(pet, MONITOR_DEFAULTTONEAREST), &mut mi) == 0 {
        return false;
    }
    let b = mi.rcMonitor;
    let mut r: RECT = zeroed();
    let mut p: POINT = zeroed();
    if GetClientRect(h, &mut r) == 0
        || ClientToScreen(h, &mut p) == 0
        || p.x > b.left + 1
        || p.y > b.top + 1
        || p.x + r.right < b.right - 1
        || p.y + r.bottom < b.bottom - 1
    {
        return false;
    }
    let mut buf = [0u16; 128];
    let n = GetClassNameW(h, buf.as_mut_ptr(), 128);
    if matches!(
        &*String::from_utf16_lossy(&buf[..n as usize]),
        "Progman" | "WorkerW" | "Shell_TrayWnd" | "Shell_SecondaryTrayWnd"
    ) {
        return false;
    }
    if GetWindowLongW(h, GWL_STYLE) as u32 & WS_CAPTION == WS_CAPTION
        && (p.x != b.left || p.y != b.top || p.x + r.right != b.right || p.y + r.bottom != b.bottom)
    {
        return false;
    }
    match state["targets"].as_array() {
        Some(ids) if !ids.is_empty() => {
            app_path(h).is_some_and(|path| ids.contains(&Value::String(path.to_lowercase())))
        }
        _ => true,
    }
}
pub fn save(w: &WebviewWindow, path: &Path) {
    let (Ok(Some(m)), Ok(pos), Ok(s)) = (w.current_monitor(), w.outer_position(), w.outer_size())
    else {
        return;
    };
    let a = m.work_area();
    let frac = |x: i32, d: u32, b: u32| x as f64 / (d.saturating_sub(b).max(1) as f64);
    let data = json!({"Screen":m.name(),"X":frac(pos.x-a.position.x,a.size.width,s.width),"Y":frac(pos.y-a.position.y,a.size.height,s.height)});
    let tmp = path.with_extension("tmp");
    if std::fs::write(&tmp, data.to_string()).is_ok() {
        let _ = std::fs::rename(tmp, path);
    }
}
pub fn restore(w: &WebviewWindow, path: Option<&Path>) {
    let data: Value = path
        .and_then(|p| std::fs::read(p).ok())
        .and_then(|x| serde_json::from_slice(&x).ok())
        .unwrap_or_default();
    let monitor = w
        .available_monitors()
        .unwrap_or_default()
        .into_iter()
        .find(|m| m.name().map(String::as_str) == data["Screen"].as_str());
    let Some(m) = monitor.or_else(|| w.primary_monitor().ok().flatten()) else {
        return;
    };
    let a = m.work_area();
    let point = |key: &str, size: u32, pixels: f64| {
        let extent = (pixels * m.scale_factor()).round() as i32;
        let travel = (size as i32 - extent).max(0);
        let pad = extent.min(size as i32) / 3;
        ((travel as f64 * data[key].as_f64().unwrap_or(1.)).round() as i32)
            .clamp(-pad, travel + pad)
    };
    let _ = w.set_position(tauri::PhysicalPosition::new(
        a.position.x + point("X", a.size.width, 564.),
        a.position.y + point("Y", a.size.height, 480.),
    ));
}

pub fn reset(path: &Path) {
    let _ = std::fs::write(path, b"{}");
}
