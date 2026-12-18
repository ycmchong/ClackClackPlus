use super::*;
use win::wide;

const BACKGROUND: u32 = 0x2b2b2b;
const DIVIDER: u32 = 13;

// Rebuild on open so custom names and role check marks always match the renderer.
pub unsafe fn popup(p: &Pet) -> usize {
    let m = CreatePopupMenu();
    if m.is_null() {
        return 0;
    }
    let duo = p.state["duo"] == true;
    let item = |menu, id, name: &str, check: bool| {
        AppendMenuW(
            menu,
            MF_OWNERDRAW | if check { MF_CHECKED } else { 0 },
            id,
            label(name),
        );
    };
    let group = |name: &str| {
        let sub = CreatePopupMenu();
        AppendMenuW(m, MF_POPUP | MF_OWNERDRAW, sub as usize, label(name));
        sub
    };
    let cats = |title: &str, offset: usize, role: &str| {
        let sub = group(title);
        for (i, b) in p.breeds.iter().enumerate() {
            let id = b[0].as_str().unwrap_or_default();
            let name = p.state["names"][id]
                .as_str()
                .or_else(|| b[1].as_str())
                .unwrap_or(id);
            item(sub, offset + i, name, p.state[role] == id);
        }
    };
    item(m, 1, "显示 / 隐藏桌宠", false);
    cats(if duo { "键盘猫" } else { "换班" }, 100, "breed");
    let modes = group("桌宠模式");
    item(modes, 2, "单猫模式", !duo);
    item(modes, 3, "双猫模式", duo);
    if duo {
        cats("鼠标猫", 200, "mouseBreed");
        item(m, 4, "交换分工", false);
    }
    item(
        m,
        5,
        if p.state["mode"] == "dj" {
            "牛马模式"
        } else {
            "Party Time"
        },
        false,
    );
    for (id, text) in [
        (6, "设置..."),
        (7, "切换暂停 / 恢复"),
        (8, "切换隐私模式"),
        (9, "切换完全穿透"),
        (10, "重置桌宠位置"),
    ] {
        item(m, id, text, false);
    }
    // The native separator paints a light band even with owner-drawn neighbors.
    AppendMenuW(
        m,
        MF_OWNERDRAW | MF_GRAYED | MF_DISABLED,
        DIVIDER as usize,
        label(""),
    );
    item(m, 11, "重启 Clack Clack", false);
    item(m, 12, "退出 Clack Clack", false);
    let background = CreateSolidBrush(BACKGROUND);
    let mut info = MENUINFO::default();
    info.cbSize = std::mem::size_of::<MENUINFO>() as u32;
    info.fMask = MIM_BACKGROUND | MIM_APPLYTOSUBMENUS;
    info.hbrBack = background;
    SetMenuInfo(m, &info);
    let mut pos = POINT::default();
    GetCursorPos(&mut pos);
    SetForegroundWindow(p.h);
    let id = TrackPopupMenu(
        m,
        TPM_RETURNCMD | TPM_RIGHTBUTTON,
        pos.x,
        pos.y,
        0,
        p.h,
        std::ptr::null(),
    );
    DestroyMenu(m);
    DeleteObject(background);
    LABELS.with(|rows| rows.borrow_mut().clear());
    PostMessageW(p.h, WM_NULL, 0, 0);
    id as usize
}

use windows_sys::Win32::{
    Graphics::Gdi::*,
    UI::{Controls::*, HiDpi::GetDpiForWindow},
};
// Windows runs a nested event loop inside TrackPopupMenu. Keep label storage
// independent of the borrowed Pet until DestroyMenu returns.
thread_local! {static LABELS:RefCell<Vec<Vec<u16>>>=const{RefCell::new(Vec::new())};}
fn label(text: &str) -> *const u16 {
    LABELS.with(|labels| {
        let mut rows = labels.borrow_mut();
        rows.push(wide(text));
        rows.len() as *const u16
    })
}
pub unsafe fn paint(h: HWND, msg: u32, l: isize) -> bool {
    if l == 0 || LABELS.with(|s| s.borrow().is_empty()) {
        return false;
    }
    let dpi = GetDpiForWindow(h) as i32;
    let px = |n: i32| (n * dpi + 48) / 96;
    if msg == WM_MEASUREITEM {
        let m = &mut *(l as *mut MEASUREITEMSTRUCT);
        if m.CtlType != ODT_MENU {
            return false;
        }
        m.itemWidth = px(174) as u32;
        m.itemHeight = px(if m.itemID == DIVIDER { 9 } else { 22 }) as u32;
        return true;
    }
    let d = &*(l as *const DRAWITEMSTRUCT);
    if d.CtlType != ODT_MENU {
        return false;
    }
    let dc = d.hDC;
    let brush = CreateSolidBrush(if d.itemID != DIVIDER && d.itemState & ODS_SELECTED != 0 {
        0x444444
    } else {
        BACKGROUND
    });
    FillRect(dc, &d.rcItem, brush);
    DeleteObject(brush);
    if d.itemID == DIVIDER {
        let mut line = d.rcItem;
        line.left += px(9);
        line.right -= px(9);
        line.top += (line.bottom - line.top) / 2;
        line.bottom = line.top + 1;
        let rule = CreateSolidBrush(0x414141);
        FillRect(dc, &line, rule);
        DeleteObject(rule);
        return true;
    }
    let saved = SaveDC(dc);
    SetBkMode(dc, TRANSPARENT as i32);
    SetTextColor(dc, 0xffffff);
    let mut r = d.rcItem;
    if d.itemState & ODS_CHECKED != 0 {
        r.left += px(7);
        DrawTextW(
            dc,
            wide("✓").as_ptr(),
            -1,
            &mut r,
            DT_VCENTER | DT_SINGLELINE,
        );
    }
    r.left = d.rcItem.left + px(30);
    r.right -= px(16);
    LABELS.with(|s| {
        if let Some(text) = s.borrow().get(d.itemData.wrapping_sub(1)) {
            DrawTextW(
                dc,
                text.as_ptr(),
                -1,
                &mut r,
                DT_VCENTER | DT_SINGLELINE | DT_END_ELLIPSIS | DT_NOPREFIX,
            );
        }
    });
    RestoreDC(dc, saved);
    true
}
