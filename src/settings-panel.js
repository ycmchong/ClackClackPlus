import { breedIds } from "./breeds.js";
import {
  g as Nt,
  t as K,
  l as _e,
  C as Kt,
  c as ce,
  i as g,
  D as at,
  K as st,
  L as nt,
  k as it,
  m as ot,
  S as He,
  p as G,
  h as Ct,
  f as I,
} from "./event.js";

function je(o, a, e = _e()) {
  return o.breedNames?.[a] || K(e).general.breeds[a];
}
function rt(o, a, e) {
  if (!breedIds.includes(a)) return "unknown";
  if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(o)) return "invalid";
  const n = o.trim();
  if (!n) return "empty";
  if ([...n].length > 16) return "long";
  const i = n.toLowerCase();
  for (const r of breedIds)
    if (
      r !== a &&
      (e[r]?.trim().toLowerCase() === i ||
        Object.values(Nt).some((d) => d.general.breeds[r].toLowerCase() === i))
    )
      return "duplicate";
  return null;
}
function Fe(o, a) {
  const e = { ...o };
  for (const [n, i] of Object.entries(a)) {
    if (!breedIds.includes(n)) throw "cat-name-unknown";
    if (typeof i != "string") throw "cat-name-invalid";
    i === "" ? delete e[n] : (e[n] = i);
  }
  for (const [n, i] of Object.entries(e)) {
    const r = rt(i, n, e);
    if (r) throw `cat-name-${r}`;
    e[n] = i.trim();
  }
  return e;
}
const $ = { x: 118, y: 331, width: 276, height: 76 },
  Ke = 66,
  Bt = 0,
  _t = 52,
  ia = 8,
  Pt = 11.8,
  le = $.x + $.width / 2,
  ct = $.y + $.height,
  W = 520,
  lt = 0.68,
  ut = 340;
function Y(o, a, e = 0) {
  const n = W / (W + ct - a),
    i = (o - le) * n;
  return { x: le + i, y: ut + (a - $.y) * lt * n - e * n };
}
function oa(o) {
  const a = o.y - ut,
    e = $.y + (a * (W + $.height)) / (W * lt + a);
  return { x: le + ((o.x - le) * (W + ct - e)) / W, y: e };
}
function ra(o, a, e, n, i) {
  return [Y(o, a, i), Y(o + e, a, i), Y(o + e, a + n, i), Y(o, a + n, i)];
}
const ke = [
    ["Escape", "esc"],
    ...Array.from({ length: 12 }, (o, a) => [`F${a + 1}`, `F${a + 1}`]),
    ["Delete", "del"],
  ],
  we = "1234567890".split("").map((o) => [`Digit${o}`, o]),
  $e = "QWERTYUIOP".split("").map((o) => [`Key${o}`, o]),
  Se = "ASDFGHJKL".split("").map((o) => [`Key${o}`, o]),
  Me = "ZXCVBNM".split("").map((o) => [`Key${o}`, o]),
  xt = new Set(["gb", "fr", "de", "es"]),
  Rt = {
    us: "ansi",
    gb: "iso",
    fr: "iso",
    de: "iso",
    ja: "jis",
    ko: "ansi",
    ru: "ansi",
    es: "iso",
    uk: "ansi",
  },
  dt = {
    us: { Backquote: "`", Minus: "−", Equal: "=" },
    gb: {
      Backquote: "`",
      Minus: "−",
      Equal: "=",
      Backslash: "#",
      IntlBackslash: "\\",
    },
    fr: {
      Backquote: "²",
      Digit1: "&",
      Digit2: "é",
      Digit3: '"',
      Digit4: "'",
      Digit5: "(",
      Digit6: "-",
      Digit7: "è",
      Digit8: "_",
      Digit9: "ç",
      Digit0: "à",
      Minus: ")",
      Equal: "=",
      KeyQ: "A",
      KeyW: "Z",
      BracketLeft: "^",
      BracketRight: "$",
      KeyA: "Q",
      Semicolon: "M",
      Quote: "ù",
      Backslash: "*",
      IntlBackslash: "<",
      KeyZ: "W",
      KeyM: ",",
      Comma: ";",
      Period: ":",
      Slash: "!",
    },
    de: {
      Backquote: "^",
      KeyY: "Z",
      KeyZ: "Y",
      Minus: "ß",
      Equal: "´",
      BracketLeft: "Ü",
      BracketRight: "+",
      Semicolon: "Ö",
      Quote: "Ä",
      Backslash: "#",
      IntlBackslash: "<",
      Slash: "−",
    },
    ja: {
      Backquote: "半/全",
      Minus: "−",
      Equal: "^",
      IntlYen: "¥",
      BracketLeft: "@",
      BracketRight: "[",
      Semicolon: ";",
      Quote: ":",
      Backslash: "]",
      IntlRo: "_",
      Lang1: "かな",
      Lang2: "英数",
      Convert: "変換",
      NonConvert: "無変換",
      KanaMode: "かな",
    },
    ko: {
      Backquote: "`",
      Minus: "−",
      Equal: "=",
      Backslash: "₩",
      KeyQ: "ㅂ",
      KeyW: "ㅈ",
      KeyE: "ㄷ",
      KeyR: "ㄱ",
      KeyT: "ㅅ",
      KeyY: "ㅛ",
      KeyU: "ㅕ",
      KeyI: "ㅑ",
      KeyO: "ㅐ",
      KeyP: "ㅔ",
      KeyA: "ㅁ",
      KeyS: "ㄴ",
      KeyD: "ㅇ",
      KeyF: "ㄹ",
      KeyG: "ㅎ",
      KeyH: "ㅗ",
      KeyJ: "ㅓ",
      KeyK: "ㅏ",
      KeyL: "ㅣ",
      KeyZ: "ㅋ",
      KeyX: "ㅌ",
      KeyC: "ㅊ",
      KeyV: "ㅍ",
      KeyB: "ㅠ",
      KeyN: "ㅜ",
      KeyM: "ㅡ",
      Lang1: "한/영",
      Lang2: "한자",
    },
    ru: {
      Backquote: "Ё",
      IntlBackslash: "Ё",
      Minus: "−",
      Equal: "=",
      Backslash: "\\",
      KeyQ: "Й",
      KeyW: "Ц",
      KeyE: "У",
      KeyR: "К",
      KeyT: "Е",
      KeyY: "Н",
      KeyU: "Г",
      KeyI: "Ш",
      KeyO: "Щ",
      KeyP: "З",
      BracketLeft: "Х",
      BracketRight: "Ъ",
      KeyA: "Ф",
      KeyS: "Ы",
      KeyD: "В",
      KeyF: "А",
      KeyG: "П",
      KeyH: "Р",
      KeyJ: "О",
      KeyK: "Л",
      KeyL: "Д",
      Semicolon: "Ж",
      Quote: "Э",
      KeyZ: "Я",
      KeyX: "Ч",
      KeyC: "С",
      KeyV: "М",
      KeyB: "И",
      KeyN: "Т",
      KeyM: "Ь",
      Comma: "Б",
      Period: "Ю",
      Slash: ".",
    },
    es: {
      Backquote: "º",
      Minus: "'",
      Equal: "¡",
      BracketLeft: "`",
      BracketRight: "+",
      Semicolon: "Ñ",
      Quote: "´",
      Backslash: "Ç",
      IntlBackslash: "<",
      Slash: "−",
    },
    uk: {
      Backquote: "ʼ",
      IntlBackslash: "Ґ",
      Minus: "−",
      Equal: "=",
      Backslash: "Ґ",
      KeyQ: "Й",
      KeyW: "Ц",
      KeyE: "У",
      KeyR: "К",
      KeyT: "Е",
      KeyY: "Н",
      KeyU: "Г",
      KeyI: "Ш",
      KeyO: "Щ",
      KeyP: "З",
      BracketLeft: "Х",
      BracketRight: "Ї",
      KeyA: "Ф",
      KeyS: "І",
      KeyD: "В",
      KeyF: "А",
      KeyG: "П",
      KeyH: "Р",
      KeyJ: "О",
      KeyK: "Л",
      KeyL: "Д",
      Semicolon: "Ж",
      Quote: "Є",
      KeyZ: "Я",
      KeyX: "Ч",
      KeyC: "С",
      KeyV: "М",
      KeyB: "И",
      KeyN: "Т",
      KeyM: "Ь",
      Comma: "Б",
      Period: "Ю",
      Slash: ".",
    },
  },
  Ve = {
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Insert: "Ins",
    Delete: "Del",
    Home: "Home",
    End: "End",
    PageUp: "PgUp",
    PageDown: "PgDn",
    PrintScreen: "PrtSc",
    ScrollLock: "ScrLk",
    Pause: "Pause",
    NumLock: "NumLk",
    ContextMenu: "Menu",
    Fn: "Fn",
    NumpadAdd: "Num +",
    NumpadSubtract: "Num −",
    NumpadMultiply: "Num ×",
    NumpadDivide: "Num ÷",
    NumpadDecimal: "Num .",
    NumpadEqual: "Num =",
    NumpadComma: "Num ,",
  },
  Ge = {
    IntlBackslash: "ShiftLeft",
    IntlYen: "Backslash",
    IntlRo: "Slash",
    Lang1: "AltRight",
    Lang2: "AltLeft",
    Convert: "Space",
    NonConvert: "Space",
    KanaMode: "AltRight",
    ContextMenu: "ControlRight",
    NumpadEnter: "Enter",
  };
function H() {
  return typeof navigator < "u" && /^Win/i.test(navigator.platform)
    ? "windows"
    : "macos";
}
function Q(o, a) {
  return o && o !== "auto" ? o : (a ?? "us");
}
function Dt(o) {
  return o === "windows"
    ? [
        ["ControlLeft", "Ctrl", 1.35],
        ["MetaLeft", "Win", 1.25],
        ["AltLeft", "Alt", 1.3],
        ["Space", "", 5.5],
        ["AltRight", "Alt", 1.25],
        ["MetaRight", "Win", 1.25],
        ["ControlRight", "Ctrl", 1],
        ["ArrowLeft", "←"],
        ["ArrowDown", "↓"],
        ["ArrowRight", "→"],
      ]
    : [
        ["ControlLeft", "⌃", 1.35],
        ["AltLeft", "⌥", 1.2],
        ["MetaLeft", "⌘", 1.35],
        ["Space", "", 5.5],
        ["MetaRight", "⌘", 1.3],
        ["AltRight", "⌥", 1.2],
        ["ControlRight", "⌃", 1],
        ["ArrowLeft", "←"],
        ["ArrowDown", "↓"],
        ["ArrowRight", "→"],
      ];
}
function Ot(o, a) {
  const e = Dt(a);
  return o === "iso"
    ? [
        ke,
        [
          ["Backquote", "`"],
          ...we,
          ["Minus", "−"],
          ["Equal", "="],
          ["Backspace", "⌫", 2],
        ],
        [
          ["Tab", "⇥", 1.35],
          ...$e,
          ["BracketLeft", "["],
          ["BracketRight", "]"],
          ["EnterUpper", "", 1.45],
        ],
        [
          ["CapsLock", "⇪", 1.7],
          ...Se,
          ["Semicolon", ";"],
          ["Quote", "'"],
          ["Backslash", "#"],
          ["Enter", "↵", 1.1],
        ],
        [
          ["ShiftLeft", "⇧", 1.15],
          ["IntlBackslash", "<"],
          ...Me,
          ["Comma", ","],
          ["Period", "."],
          ["Slash", "/"],
          ["ShiftRight", "⇧", 2.65],
        ],
        e,
      ]
    : o === "jis"
      ? [
          ke,
          [
            ["Backquote", "半/全"],
            ...we,
            ["Minus", "−"],
            ["Equal", "^"],
            ["IntlYen", "¥"],
            ["Backspace", "⌫", 1.5],
          ],
          [
            ["Tab", "⇥", 1.35],
            ...$e,
            ["BracketLeft", "@"],
            ["BracketRight", "["],
            ["EnterUpper", "", 1.45],
          ],
          [
            ["CapsLock", "英数", 1.7],
            ...Se,
            ["Semicolon", ";"],
            ["Quote", ":"],
            ["Backslash", "]"],
            ["Enter", "↵", 1.1],
          ],
          [
            ["ShiftLeft", "⇧", 2],
            ...Me,
            ["Comma", ","],
            ["Period", "."],
            ["Slash", "/"],
            ["IntlRo", "_"],
            ["ShiftRight", "⇧", 1.8],
          ],
          e,
        ]
      : [
          ke,
          [
            ["Backquote", "`"],
            ...we,
            ["Minus", "−"],
            ["Equal", "="],
            ["Backspace", "⌫", 2],
          ],
          [
            ["Tab", "⇥", 1.35],
            ...$e,
            ["BracketLeft", "["],
            ["BracketRight", "]"],
            ["Backslash", "\\", 1.45],
          ],
          [
            ["CapsLock", "⇪", 1.7],
            ...Se,
            ["Semicolon", ";"],
            ["Quote", "'"],
            ["Enter", "↵", 2.1],
          ],
          [
            ["ShiftLeft", "⇧", 2.15],
            ...Me,
            ["Comma", ","],
            ["Period", "."],
            ["Slash", "/"],
            ["ShiftRight", "⇧", 2.65],
          ],
          e,
        ];
}
const Ce = 11,
  U = 9.2,
  pt = 5.5;
function qt(o) {
  const a = (Ke - 4) / 4,
    e = (i) => $.y + $.height - pt - i * Ce - U,
    n = (i, r, d, p, f = 1, L = 1) => {
      const l = f * a - 1.8,
        h = L === 1 ? U : U + (L - 1) * Ce,
        k = e(p + L - 1),
        S = o + Ke - 2 - (d + f) * a + 0.9;
      return {
        code: i,
        label: r,
        x: S,
        y: k,
        width: l,
        height: h,
        side: "left",
      };
    };
  return [
    n("Home", "Hm", 0, 0),
    n("End", "End", 1, 0),
    n("PageUp", "PU", 2, 0),
    n("PageDown", "PD", 3, 0),
    n("NumLock", "Num", 0, 1),
    n("NumpadDivide", "/", 1, 1),
    n("NumpadMultiply", "×", 2, 1),
    n("NumpadSubtract", "−", 3, 1),
    n("Numpad7", "7", 0, 2),
    n("Numpad8", "8", 1, 2),
    n("Numpad9", "9", 2, 2),
    n("NumpadAdd", "+", 3, 2, 1, 2),
    n("Numpad4", "4", 0, 3),
    n("Numpad5", "5", 1, 3),
    n("Numpad6", "6", 2, 3),
    n("Numpad1", "1", 0, 4),
    n("Numpad2", "2", 1, 4),
    n("Numpad3", "3", 2, 4),
    n("NumpadEnter", "↵", 3, 4, 1, 2),
    n("Numpad0", "0", 0, 5, 2, 1),
    n("NumpadDecimal", ".", 2, 5),
  ];
}
function It(o, a = !1) {
  const e = a ? _t : 0,
    n = o.flatMap((p, f) => {
      const L = p.reduce((k, S) => k + (S[2] ?? 1), 0),
        l = ($.width - 12) / L;
      let h = 0;
      return p.flatMap(([k, S, D = 1]) => {
        const j = D * l - 2,
          C = {
            code: k,
            label: S,
            x: $.x + e + $.width - 6 - h * l - j,
            y: $.y + $.height - pt - f * Ce - U,
            width: j,
            height: U,
            side: h + D / 2 < L / 2 ? "right" : "left",
          };
        if (((h += D), k === "ArrowDown")) {
          const M = (U - 1) / 2;
          return [
            { ...C, height: M },
            { ...C, code: "ArrowUp", label: "↑", y: C.y + M + 1, height: M },
          ];
        }
        return [C];
      });
    }),
    i = n.find((p) => p.code === "EnterUpper"),
    r = i
      ? (() => {
          const p = n.find((f) => f.code === "Enter");
          return (
            (p.extension = {
              width: i.width,
              height: i.y + i.height - p.y - p.height,
            }),
            n.filter((f) => f !== i)
          );
        })()
      : n;
  if (!a) return r;
  const d = $.x + e - Bt - Ke;
  return [...r, ...qt(d)];
}
const Ye = new Map();
function ue(o, a, e = !1) {
  const n = Rt[o],
    i = `${n}:${a}:${e ? 1 : 0}`;
  let r = Ye.get(i);
  if (!r) {
    const d = It(Ot(n, a), e);
    (r = { keys: d, index: new Map(d.map((p) => [p.code, p])) }), Ye.set(i, r);
  }
  return r;
}
for (const o of ["macos", "windows"]) for (const a of Kt) ue(a, o);
ue("us", "macos").keys;
function ca(o = "us", a = H(), e = !1) {
  return ue(Q(o), a, e).keys;
}
function Be(o, a = "us", e = H(), n = !1) {
  return ue(Q(a), e, n).index.get(o);
}
function ht(o, a, e, n, i) {
  const r = K().keys;
  if (e === "windows") {
    switch (o) {
      case "MetaLeft":
      case "MetaRight":
        return "Win";
      case "AltLeft":
        return "Alt";
      case "AltRight":
        return xt.has(a) ? "AltGr" : a === "ko" ? "한/영" : "Alt";
      case "ControlLeft":
      case "ControlRight":
        return "Ctrl";
      case "ShiftLeft":
      case "ShiftRight":
        return n && i ? "⇧" : "Shift";
      case "CapsLock":
        return a === "ja" ? "英数" : "Caps";
      case "Tab":
        return "Tab";
      case "Escape":
        return "Esc";
      case "Backspace":
        return n
          ? (r.caps.Backspace ?? "⌫")
          : (r.words.Backspace ?? "Backspace");
      case "Enter":
      case "NumpadEnter":
        return n
          ? i
            ? "↵"
            : (r.caps.Enter ?? "↵")
          : (r.words.Enter ?? "Enter");
    }
    return;
  }
  switch (o) {
    case "MetaLeft":
    case "MetaRight":
      return "⌘";
    case "AltLeft":
    case "AltRight":
      return "⌥";
    case "ControlLeft":
    case "ControlRight":
      return "⌃";
    case "ShiftLeft":
    case "ShiftRight":
      return "⇧";
    case "CapsLock":
      return a === "ja" ? "英数" : (r.caps.CapsLock ?? "⇪");
    case "Tab":
      return r.caps.Tab ?? "⇥";
    case "Escape":
      return "Esc";
    case "Backspace":
      return n
        ? (r.caps.Backspace ?? "⌫")
        : (r.words.Backspace ?? r.caps.Backspace ?? "⌫");
    case "Enter":
    case "NumpadEnter":
      return n
        ? i
          ? "↵"
          : (r.caps.Enter ?? "↵")
        : (r.words.Enter ?? r.caps.Enter ?? "↵");
  }
}
function la(o, a = "us", e = H()) {
  const n = Q(a),
    i = dt[n][o];
  if (i !== void 0) return i;
  const r = K().keys.words[o];
  if (r !== void 0) return r;
  const d = ht(o, n, e, !1, !1);
  return d !== void 0
    ? d
    : Ve[o]
      ? Ve[o]
      : /^Numpad\d$/.test(o)
        ? `Num ${o.slice(6)}`
        : Wt(o, n, e);
}
function Wt(o, a = "us", e = H(), n = !1) {
  const i = Q(a),
    r = dt[i][o];
  if (r !== void 0) return r;
  const d = Be(o, i, e, n),
    p = !!(d && d.width < 16),
    f = ht(o, i, e, !0, p);
  return f !== void 0
    ? f
    : (K().keys.caps[o] ??
        K().keys.words[o] ??
        d?.label ??
        o.replace(/^(Key|Digit)/, "").replace(/Left|Right/g, ""));
}
function ua(o, a = "us", e = H(), n = !1) {
  const i = Q(a),
    r = Be(o, i, e, n) ?? (Ge[o] ? Be(Ge[o], i, e, n) : void 0);
  return r
    ? { ...Y(r.x + r.width / 2, r.y + r.height / 2, Pt), side: r.side }
    : void 0;
}
const z = "0.2.44",
  Le = "clack-clack.preview.breed",
  ze = ["MouseLeft", "MouseMiddle", "MouseRight", "MouseBack", "MouseForward"],
  Qe = [
    "duo", "pairInteractions", "showKeyBubbles", "privacyMode", "alwaysOnTop",
    "showKeyLabels", "showNumpad", "clickThrough", "reducedMotion",
    "paused", "showOnAllSpaces", "hideInFullscreen",
    "handoverAnimation",
    "duelVoice",
    "autoSwap",
    "mirrorMode",
    "keyboardSound",
    "mouseSound",
  ],
  b = !window.petHost && "__TAURI_INTERNALS__" in window,
  R = b && navigator.platform.startsWith("Win"),
  windowsHost = !!window.chrome?.webview,
  supportsStartup = b || windowsHost;
class Ut {
  constructor() {
    this.cleanups = [];
  }
  async start(a, e, n) {
    return (
      this.cleanups.push(
        await ce("pet-input", (i) => a(i.payload), { target: "main" }),
      ),
      this.cleanups.push(await ce("pet-settings", (i) => e(i.payload))),
      this.cleanups.push(await ce("pet-action", (i) => n(i.payload))),
      g("get_state")
    );
  }
  updateSettings(a) {
    return g("update_settings", { patch: a });
  }
  hitRegions(a) {
    return g("set_hit_regions", { regions: a });
  }
  async permission(a, e = !1) {
    return g(e ? "open_privacy_settings" : "request_permission", { kind: a });
  }
  drag() {
    return g("begin_drag");
  }
  checkUpdate() {
    return g("check_update");
  }
  async downloadUpdate(a) {
    return (await g("download_update", { file: a })).path;
  }
  cancelUpdate() {
    return g("cancel_update");
  }
  revealDownload(a) {
    return g("reveal_download", { path: a });
  }
  openLink(a) {
    return g("open_link", { url: a });
  }
  autostartEnabled() {
    return g("autostart_enabled");
  }
  diagNote(a) {
    return g("diag_note", { note: a });
  }
  rendererHeartbeat() {
    return g("renderer_heartbeat");
  }
  showPetMenu() {
    return g("show_pet_menu");
  }
  presentWin7Frame(a, e, n, i, r, d, p) {
    const f = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
    return g("present_win7_frame", f, {
      headers: {
        "x-width": String(e),
        "x-height": String(n),
        "x-rx": String(i),
        "x-ry": String(r),
        "x-rw": String(d),
        "x-rh": String(p),
      },
    });
  }
  petHidden() {
    return g("pet_hidden");
  }
  setPetHidden(a) {
    return g("set_pet_hidden", { hidden: a });
  }
  pickFullscreenApp() {
    return g("pick_fullscreen_app");
  }
  listRunningApps() {
    return g("list_running_apps");
  }
  setAutostart(a) {
    return g("set_autostart", { enabled: a });
  }
  async onUpdateProgress(a) {
    return ce("update-progress", (e) => a(e.payload));
  }
  reset() {
    return g("reset_position");
  }
  resetWindowBounds(a, e) {
    return g("reset_window_bounds", { width: a, height: e });
  }
  quit() {
    return g("quit_app");
  }
  demo() {}
  dispose() {
    this.cleanups.forEach((a) => a()), (this.cleanups = []);
  }
}
const Ze = () => ({
  inputMonitoring: !1,
  accessibility: !1,
  supported: !1,
  listenerRunning: !1,
  message: K().toast.previewOnlyGlobal,
});
function Ht() {
  const o = (typeof navigator < "u" ? navigator.language : "").toLowerCase();
  return o.startsWith("en-gb")
    ? "gb"
    : o.startsWith("fr")
      ? "fr"
      : o.startsWith("de")
        ? "de"
        : o.startsWith("ja")
          ? "ja"
          : o.startsWith("ko")
            ? "ko"
            : o.startsWith("ru")
              ? "ru"
              : o.startsWith("es")
                ? "es"
                : o.startsWith("uk")
                  ? "uk"
                  : "us";
}
class jt {
  constructor() {
    (this.settings = { ...at, hideInFullscreen:false, duo:false, keyboardBreed:"devon", mouseBreed:"american" }),
      (this.keys = new Set()),
      (this.buttons = new Set()),
      (this.pulses = []),
      (this.cursor = { x: 345, y: 135 }),
      (this.seq = 0),
      (this.pulseId = 0),
      (this.onInput = null),
      (this.onSettings = null),
      (this.cleanups = []),
      (this.timers = []),
      (this.autoSwapTimer = null),
      (this.anonymousUntil = 0),
      (this.capsLock = !1);
  }
  maskedBubbles = [];
  anonymousTap(mouse = false) {
    if (this.settings.paused || this.settings.workMode === "dj") return;
    const now = Date.now();
    if (!mouse) this.anonymousUntil = now + 400;
    if (!this.settings.showKeyBubbles) return;
    // Neither the text nor its position depends on the actual key.
    const symbols = "@#$%&?!*+=~^";
    const pick = () => symbols[Math.floor(Math.random() * symbols.length)];
    this.maskedBubbles.push({
      id: ++this.pulseId, mouse, code: "Masked", mask: pick() + pick(), atMs: now,
      x: mouse ? 90 : 150 + Math.random() * 185, y: 304,
    });
    this.maskedBubbles = this.maskedBubbles.slice(-7);
  }
  flushInput() {
    this.onInput?.(this.frame());
    if(this.anonymousUntil>Date.now()){
      clearTimeout(this.privacyTimeout);
      this.privacyTimeout=setTimeout(()=>this.onInput?.(this.frame()),this.anonymousUntil-Date.now()+5);
    }
  }
  desktopInput({ action, x, y, flags, delta, held }) {
    if (action === "resetInput") {
      this.buttons.clear();
      this.keys.clear();
      this.pulses = [];
      this.anonymousUntil = 0;
      this.maskedBubbles = [];
    }
    else if (this.settings.paused || this.settings.workMode === "dj") return;
    else if (action === "move") this.cursor = {x, y};
    else if (action === "keycaps") {
      if (this.settings.privacyMode || !this.settings.showKeyBubbles) return;
      const next = new Set(held);
      for (const code of next) if (!this.keys.has(code)) this.pulse(code);
      this.keys = next;
    } else if (action === "activity") {
      if (this.settings.privacyMode) this.anonymousTap();
      else if (!this.settings.showKeyBubbles) this.pulse((this.tapLeft = !this.tapLeft) ? "KeyF" : "KeyJ");
    } else if (action === "mouse") {
      if (this.settings.privacyMode) {
        if (flags & 0x155) this.anonymousTap(true);
        return this.flushInput();
      }
      // Win32 RAWMOUSE has adjacent down / up bits per button.
      for (const [index, button] of ["MouseLeft","MouseRight","MouseMiddle","MouseBack","MouseForward"].entries()) {
        const down = 1 << (index * 2);
        if ((flags & down) && !this.settings.privacyMode) {
          this.buttons.add(button);
          this.pulse(button);
        }
        if (flags & (down << 1)) this.buttons.delete(button);
      }
      if (flags & 0xC00) this.pulse(delta > 0 ? "WheelUp" : "WheelDown");
    }
    this.flushInput();
  }
  syncAutoSwap() {
    if (
      (this.autoSwapTimer &&
        (clearInterval(this.autoSwapTimer), (this.autoSwapTimer = null)),
      !this.settings.autoSwap)
    )
      return;
    const a =
      Math.min(
        1440,
        Math.max(1, Math.trunc(this.settings.autoSwapMinutes || 30)),
      ) * 6e4;
    this.autoSwapTimer = setInterval(() => {
      const e =
        breedIds[(breedIds.indexOf(this.settings.breed) + 1) % breedIds.length];
      this.updateSettings({breed:e});
    }, a);
  }
  frame() {
    const now=Date.now();
    if(this.pulses.length>48 || (this.pulses.length && now-this.pulses[0].atMs>=1500))
      this.pulses=this.pulses.slice(-48).filter(e=>now-e.atMs<1500);
    const a = this.settings.paused || this.settings.privacyMode;
    return {
      capsLock: !a && this.capsLock,
      inputLayout: Ht(),
      seq: ++this.seq,
      keys: a ? [] : [...this.keys],
      buttons: a ? [] : [...this.buttons],
      cursor: { ...this.cursor },
      maskedBubbles: this.settings.privacyMode && !this.settings.paused && this.settings.showKeyBubbles
        ? this.maskedBubbles.filter(b => Date.now() - b.atMs < 1150) : [],
      pulses: a ? [] : [...this.pulses],
      privacy: this.settings.privacyMode,
      typingActive:
        this.settings.privacyMode &&
        !this.settings.paused &&
        Date.now() < this.anonymousUntil,
      systemPrivacy: !1,
      paused: this.settings.paused,
      permissions: Ze(),
    };
  }
  pulse(a) {
    !this.settings.paused &&
      !this.settings.privacyMode &&
      this.pulses.push({ id: ++this.pulseId, code: a, atMs: Date.now() });
  }
  async start(a, e) {
    (this.onInput = a), (this.onSettings = e);
    try {
      const i = location.hash.slice(1) || localStorage.getItem(Le);
      i && breedIds.includes(i) && (this.settings.breed = i);
      const r = (h) => localStorage.getItem("clack-clack.preview." + h);
      try {
        this.settings.breedNames = Fe({}, JSON.parse(r("breedNames") || "{}"));
      } catch {}
      const d = r("keyboardLayout");
      d && st.includes(d) && (this.settings.keyboardLayout = d);
      const p = r("language");
      p && (p === "auto" || nt.includes(p)) && (this.settings.language = p);
      const f = r("keyboardTone"),
        L = r("mouseTone");
      f &&
        Object.prototype.hasOwnProperty.call(it, f) &&
        (this.settings.keyboardTone = f),
        L &&
          Object.prototype.hasOwnProperty.call(ot, L) &&
          (this.settings.mouseTone = L);
      for (const h of ["keyboardVolume", "mouseVolume"]) {
        const k = r(h),
          S = Number(k);
        k &&
          Number.isInteger(S) &&
          S >= 0 &&
          S <= 100 &&
          (this.settings[h] = S);
      }
      for (const h of Qe) {
        const k = localStorage.getItem("clack-clack.preview." + h);
        k !== null && (this.settings[h] = k !== "false");
      }
      for (const key of ["keyboardBreed","mouseBreed"]) {
        if (breedIds.includes(r(key))) this.settings[key] = r(key);
      }
      this.soloBreed = this.settings.breed;
      if (this.settings.duo) this.settings.breed = this.settings.keyboardBreed;
      const scale = Number(r("scale"));
      if (scale>=.4 && scale<=1.4) this.settings.scale=scale;
      if (["desk","dj"].includes(r("workMode"))) this.settings.workMode=r("workMode");
      if (["transparent","green"].includes(r("streamBackground")))
        this.settings.streamBackground=r("streamBackground");
      try {
        const apps=JSON.parse(r("fullscreenTargets") || "[]");
        if(Array.isArray(apps)) this.settings.fullscreenTargets=apps.filter(app=>
          app && typeof app.id==="string" && typeof app.name==="string" && typeof app.dir==="string");
      } catch {}
      const l = Number(r("autoSwapMinutes"));
      Number.isInteger(l) &&
        l >= 1 &&
        l <= 1440 &&
        (this.settings.autoSwapMinutes = l);
    } catch {}
    this.syncAutoSwap();
    const desktop=!!window.chrome?.webview;
    const n = (i, handler) => {
      // Raw mouse messages already cover the desktop. A second DOM path
      // used to send duplicate moves and wheel pulses over the pet.
      if (desktop && (i.startsWith("pointer") || i==="wheel")) return;
      const r = event => { handler(event); this.flushInput(); };
      window.addEventListener(i, r),
        this.cleanups.push(() => window.removeEventListener(i, r));
    };
    return (
      n("keydown", (i) => {
        if (
          ((this.capsLock = i.getModifierState("CapsLock")),
          !i.target?.closest('input,button,[role="dialog"]') &&
            !this.settings.paused)
        ) {
          if (this.settings.privacyMode) {
            this.anonymousTap();
            return;
          }
          this.keys.has(i.code) || this.pulse(i.code),
            this.keys.add(i.code),
            ["Space", "ArrowDown", "ArrowUp"].includes(i.code) &&
              i.preventDefault();
        }
      }),
      n("keyup", (i) => {
        (this.capsLock = i.getModifierState("CapsLock")),
          this.keys.delete(i.code);
      }),
      n("blur", () => {
        this.keys.clear(), this.buttons.clear(), (this.pulses = []);
      }),
      n("pointermove", (i) => {
        const r = document.querySelector("canvas");
        if (!r) return;
        const d = r.getBoundingClientRect();
        this.cursor = {
          x: ((i.clientX - d.left) * He.width) / d.width,
          y: ((i.clientY - d.top) * He.height) / d.height,
        };
      }),
      n("pointerdown", (i) => {
        if (
          i.target?.closest('button,input,[role="dialog"]') ||
          this.settings.paused
        ) return;
        if (this.settings.privacyMode) return this.anonymousTap(true);
        const r = ze[i.button];
        r && (this.buttons.has(r) || this.pulse(r), this.buttons.add(r));
      }),
      n("pointerup", (i) => {
        const r = ze[i.button];
        r && this.buttons.delete(r);
      }),
      n("wheel", (i) => {
        i.target?.closest('[role="dialog"]') ||
          this.pulse(i.deltaY < 0 ? "WheelUp" : "WheelDown");
      }),
      {
        platform: H(),
        settings: this.settings,
        input: this.frame(),
        version: z,
      }
    );
  }
  async updateSettings(a) {
    const duo = a.duo ?? this.settings.duo;
    if (a.swapRoles) a = {keyboardBreed:this.settings.mouseBreed,mouseBreed:this.settings.keyboardBreed};
    if (a.breed && duo) a = {...a,keyboardBreed:a.breed};
    if (duo && (a.keyboardBreed || !this.settings.duo)) a = {...a,breed:a.keyboardBreed ?? this.settings.keyboardBreed};
    else if (!duo && this.settings.duo) a = {...a,breed:this.soloBreed};
    if (!duo && a.breed) this.soloBreed = a.breed;
    const e =
        a.autoSwap !== void 0 ||
        a.autoSwapMinutes !== void 0 ||
        a.breed !== void 0,
      n = a.breedNames
        ? Fe(this.settings.breedNames, a.breedNames)
        : this.settings.breedNames;
    (this.settings = { ...this.settings, ...a, breedNames: n }),
      this.settings.autoSwapMinutes !== void 0 &&
        (this.settings.autoSwapMinutes = Math.min(
          1440,
          Math.max(1, Math.trunc(this.settings.autoSwapMinutes || 30)),
        ));
    try {
      a.breedNames &&
        localStorage.setItem(
          "clack-clack.preview.breedNames",
          JSON.stringify(n),
        ),
        !duo && a.breed && localStorage.setItem(Le, a.breed);
      if (a.fullscreenTargets) localStorage.setItem("clack-clack.preview.fullscreenTargets",JSON.stringify(a.fullscreenTargets));
      for (const i of [
        ...Qe, "keyboardBreed", "mouseBreed", "scale", "workMode", "streamBackground",
        "autoSwapMinutes",
        "language",
        "keyboardLayout",
        "keyboardTone",
        "mouseTone",
        "keyboardVolume",
        "mouseVolume",
      ])
        a[i] !== void 0 &&
          localStorage.setItem(
            "clack-clack.preview." + i,
            String(this.settings[i]),
          );
    } catch {}
    return (
      e && this.syncAutoSwap(),
      (this.anonymousUntil = 0),
      (this.maskedBubbles = []),
      (a.duo !== undefined || this.settings.paused || this.settings.privacyMode || a.privacyMode !== undefined || a.showKeyBubbles !== undefined || a.workMode !== undefined) &&
        (this.keys.clear(), this.buttons.clear(), (this.pulses = [])),
      this.onSettings?.(this.settings),
      this.flushInput(),
      this.settings
    );
  }
  async hitRegions() {}
  async permission() {
    return Ze();
  }
  async drag() {}
  async reset() {
    this.cursor = { x: 345, y: 135 };
    this.flushInput();
  }
  async resetWindowBounds() {
    return "";
  }
  async quit() {}
  demo(a) {
    const later=(fn,ms)=>setTimeout(()=>{fn();this.flushInput();},ms);
    if (
      (this.timers.forEach(clearTimeout),
      (this.timers = []),
      this.keys.clear(),
      this.buttons.clear(),
      a === "typing")
    )
      [
        "KeyM",
        "KeyO",
        "KeyS",
        "KeyS",
        "KeyL",
        "KeyI",
        "KeyN",
        "KeyG",
        "Space",
        "KeyA",
        "KeyS",
        "KeyD",
      ].forEach((n, i) => {
        this.timers.push(
          later(() => {
            if (!this.settings.paused) {
              if (this.settings.privacyMode) {
                this.anonymousTap();
                return;
              }
              this.keys.add(n), this.pulse(n);
            }
          }, i * 165),
        ),
          this.timers.push(
            later(() => this.keys.delete(n), i * 165 + 120),
          );
      });
    else if (a === "hold")
      (this.keys = new Set(["ShiftLeft", "KeyA", "KeyL"])),
        this.keys.forEach((e) => this.pulse(e)),
        this.timers.push(later(() => this.keys.clear(), 4e3));
    else if (a === "mouse")
      for (let e = 0; e < 70; e++)
        this.timers.push(
          later(() => {
            (this.cursor = {
              x: 230 + Math.cos(e / 12) * 170,
              y: 185 + Math.sin(e / 10) * 120,
            }),
              e % 14 === 0 &&
                (this.buttons.add("MouseLeft"), this.pulse("MouseLeft")),
              e % 14 === 7 && this.buttons.delete("MouseLeft");
          }, e * 35),
        );
    else if (a === "petting")
      for (let e = 0; e < 90; e++)
        this.timers.push(
          later(() => {
            this.cursor = {
              x: 230 + Math.sin(e * 0.4) * 48,
              y: 153 + Math.cos(e * 0.3) * 10,
            };
          }, e * 33),
        );
    this.flushInput();
  }
  async checkUpdate() {
    return {
      current: z,
      available: !1,
      version: null,
      notes: null,
      size: null,
      file: null,
    };
  }
  async downloadUpdate() {
    throw new Error(K().toast.previewOnlyUpdate);
  }
  async cancelUpdate() {}
  async revealDownload() {}
  async openLink(a) {
    window.open(a, "_blank", "noopener");
  }
  async autostartEnabled() {
    if(windowsHost) return window.petDesktop("startup");
    return { enabled: !1, requiresApproval: !1 };
  }
  async diagNote() {}
  async rendererHeartbeat() {}
  async showPetMenu() {}
  async presentWin7Frame() {}
  async petHidden() {
    return !1;
  }
  async setPetHidden() {}
  async pickFullscreenApp() {
    if(windowsHost) return window.petDesktop("browse");
    return null;
  }
  async listRunningApps() {
    if(windowsHost) return window.petDesktop("apps");
    return [];
  }
  async setAutostart(enabled) {
    if(windowsHost) return window.petDesktop("setStartup",enabled);
    throw new Error(K().toast.previewOnlyAutostart);
  }
  async onUpdateProgress() {
    return () => {};
  }
  dispose() {
    this.cleanups.forEach((a) => a()),
      this.timers.forEach(clearTimeout),
      clearTimeout(this.privacyTimeout),
      this.autoSwapTimer && clearInterval(this.autoSwapTimer);
  }
}
const m = b ? new Ut() : new jt(),
  Ft = "/assets/mahjong-Bh9MpIJ0.wav",
  Vt = "/assets/mx-clear-C6CfiewP.wav",
  Gt = "/assets/mx-blue-oA6fP-ra.wav",
  Yt = "/assets/crisp-Cz-KoJKX.wav",
  zt = "/assets/g502-CUf1JhZ5.wav",
  Qt = { mahjong: Ft, "mx-clear": Vt, "mx-blue": Gt, crisp: Yt, g502: zt },
  Zt = 8e3,
  Xt = 0.25;
class ft {
  constructor() {
    (this.decoded = new Map()),
      (this.loading = new Map()),
      (this.sources = new Map()),
      (this.revisions = { default: 0, keyboard: 0, mouse: 0 });
  }
  ensureContext() {
    if (this.context) {
      const a =
        typeof this.context.outputLatency == "number" &&
        Number.isFinite(this.context.outputLatency) &&
        this.context.outputLatency > Xt;
      (this.context.state === "closed" || a) && this.resetContext();
    }
    return (
      this.context ||
        (this.context = new AudioContext({ latencyHint: "interactive" })),
      this.context
    );
  }
  stopKeepWarm() {
    if (
      (this.keepWarmTimer !== void 0 &&
        (clearTimeout(this.keepWarmTimer), (this.keepWarmTimer = void 0)),
      this.keepWarmOsc)
    ) {
      try {
        this.keepWarmOsc.stop();
      } catch {}
      try {
        this.keepWarmOsc.disconnect();
      } catch {}
      this.keepWarmOsc = void 0;
    }
    if (this.keepWarmGain) {
      try {
        this.keepWarmGain.disconnect();
      } catch {}
      this.keepWarmGain = void 0;
    }
  }
  touchKeepWarm(a) {
    if (a.state === "running") {
      if (!this.keepWarmOsc || !this.keepWarmGain)
        try {
          const e = a.createGain();
          e.gain.value = 0;
          const n = a.createOscillator();
          (n.frequency.value = 1),
            n.connect(e).connect(a.destination),
            n.start(),
            (this.keepWarmOsc = n),
            (this.keepWarmGain = e);
        } catch {
          this.stopKeepWarm();
          return;
        }
      this.keepWarmTimer !== void 0 && clearTimeout(this.keepWarmTimer),
        (this.keepWarmTimer = setTimeout(() => this.stopKeepWarm(), Zt));
    }
  }
  resetContext() {
    this.stopKeepWarm();
    for (const a of this.sources.keys())
      try {
        a.stop();
      } catch {}
    this.sources.clear(),
      this.context &&
        (this.context.close().catch(() => {}), (this.context = void 0)),
      this.decoded.clear(),
      this.loading.clear();
  }
  loadBuffer(a, e) {
    const n = this.decoded.get(e);
    if (n) return Promise.resolve(n);
    let i = this.loading.get(e);
    return (
      i ||
        ((i = fetch(Qt[e])
          .then((r) => {
            if (!r.ok) throw new Error("无法读取键鼠音效");
            return r.arrayBuffer();
          })
          .then((r) => a.decodeAudioData(r))
          .then(
            (r) => (
              this.context === a &&
                (this.decoded.set(e, r), this.loading.delete(e)),
              r
            ),
          )
          .catch((r) => {
            throw (this.loading.delete(e), r);
          })),
        this.loading.set(e, i)),
      i
    );
  }
  startBuffer(a, e, n, i) {
    this.touchKeepWarm(a);
    const r = a.createGain();
    r.gain.value = n / 100;
    const d = a.createBufferSource();
    (d.buffer = e),
      d.connect(r).connect(a.destination),
      this.sources.set(d, i),
      (d.onended = () => {
        this.sources.delete(d), d.disconnect(), r.disconnect();
      }),
      d.start(0);
  }
  preload(a) {
    const e = this.ensureContext();
    this.loadBuffer(e, a).catch(() => {});
  }
  async play(a, e, n = "default") {
    if (e <= 0) return;
    const i = this.ensureContext(),
      r = this.decoded.get(a);
    if (r && i.state === "running") {
      this.startBuffer(i, r, e, n);
      return;
    }
    const d = this.revisions[n],
      p = performance.now(),
      [f] = await Promise.all([
        this.loadBuffer(i, a),
        i.state === "running" ? void 0 : i.resume(),
      ]);
    d !== this.revisions[n] ||
      performance.now() - p > 200 ||
      this.context !== i ||
      this.startBuffer(i, f, e, n);
  }
  stop(a) {
    if (a) {
      this.revisions[a]++;
      for (const [e, n] of this.sources)
        if (n === a) {
          try {
            e.stop();
          } catch {}
          this.sources.delete(e);
        }
      return;
    }
    this.revisions.default++, this.revisions.keyboard++, this.revisions.mouse++;
    for (const e of this.sources.keys())
      try {
        e.stop();
      } catch {}
    this.sources.clear(), this.stopKeepWarm();
  }
  dispose() {
    this.stop(), this.resetContext();
  }
}
class da {
  constructor() {
    (this.player = new ft()), (this.lastPulse = 0), (this.blocked = !1);
  }
  configure(a, e) {
    for (const n of ["keyboard", "mouse"])
      (e.paused ||
        e.privacyMode ||
        a[`${n}Sound`] !== e[`${n}Sound`] ||
        a[`${n}Tone`] !== e[`${n}Tone`] ||
        a[`${n}Volume`] !== e[`${n}Volume`]) &&
        this.player.stop(n);
    !e.paused &&
      !e.privacyMode &&
      (e.keyboardSound && this.player.preload(e.keyboardTone),
      e.mouseSound && this.player.preload(e.mouseTone));
  }
  receive(a, e, n) {
    const i =
      !n ||
      a.privacy ||
      a.systemPrivacy ||
      a.paused ||
      e.paused ||
      e.privacyMode;
    i && !this.blocked && this.player.stop(), (this.blocked = !!i);
    const r = Date.now();
    for (const d of a.pulses) {
      if (
        d.id <= this.lastPulse ||
        ((this.lastPulse = d.id),
        i || r - d.atMs > 200 || d.code.startsWith("Wheel"))
      )
        continue;
      const p = d.code.startsWith("Mouse") ? "mouse" : "keyboard";
      e[`${p}Sound`] &&
        this.player
          .play(e[`${p}Tone`], e[`${p}Volume`], p)
          .catch((f) => console.warn("键鼠音效播放失败", f));
    }
  }
  dispose() {
    this.player.dispose();
  }
}
const Jt = [
  {
    match: /^网络不通，无法获取更新信息$/,
    en: () => "No network connection — could not fetch update info.",
  },
  {
    match: /^更新服务返回 (\d+)$/,
    en: (o) => `The update service returned a ${o[1]} error.`,
  },
  { match: /^读取更新信息失败$/, en: () => "Could not read the update info." },
  {
    match: /^更新信息体积异常$/,
    en: () => "The update info has an unexpected size.",
  },
  {
    match: /^更新信息编码异常$/,
    en: () => "The update info could not be decoded.",
  },
  { match: /^更新信息格式不正确$/, en: () => "The update info is malformed." },
  {
    match: /^更新信息里的版本号无效$/,
    en: () => "The update info has an invalid version number.",
  },
  {
    match: /^更新信息未通过签名校验，已停止$/,
    en: () =>
      "Update info failed signature verification; the update was stopped.",
  },
  {
    match: /^内置公钥损坏$/,
    en: () => "The built-in public key is corrupted.",
  },
  {
    match: /^内置公钥长度不对$/,
    en: () => "The built-in public key has the wrong length.",
  },
  { match: /^内置公钥无效$/, en: () => "The built-in public key is invalid." },
  {
    match: /^更新签名格式不正确$/,
    en: () => "The update signature is malformed.",
  },
  {
    match: /^更新签名长度不正确$/,
    en: () => "The update signature has the wrong length.",
  },
  { match: /^无法初始化网络$/, en: () => "Could not initialise networking." },
  { match: /^请先检查更新$/, en: () => "Check for updates first." },
  {
    match: /^当前系统没有对应的安装包$/,
    en: () => "There is no installer for this system.",
  },
  {
    match: /^下载文件名不合法$/,
    en: () => "The download file name is not valid.",
  },
  { match: /^下载请求失败$/, en: () => "The download request failed." },
  {
    match: /^下载失败，服务器返回 (\d+)$/,
    en: (o) => `The download failed — the server returned a ${o[1]} error.`,
  },
  {
    match: /^无法写入下载目录$/,
    en: () => "Could not write to the download folder.",
  },
  { match: /^已取消下载$/, en: () => "The download was cancelled." },
  { match: /^下载中断$/, en: () => "The download was interrupted." },
  {
    match: /^写入下载文件失败$/,
    en: () => "Could not write the downloaded file.",
  },
  {
    match: /^下载的文件大小不正确，已删除$/,
    en: () => "The downloaded file had the wrong size and was deleted.",
  },
  {
    match: /^文件校验失败，已删除，请重新下载$/,
    en: () =>
      "File verification failed and the file was deleted; please download again.",
  },
  {
    match: /^无法保存下载的文件$/,
    en: () => "Could not save the downloaded file.",
  },
  {
    match: /^选择安装包保存位置$/,
    en: () => "Choose where to save the installer",
  },
  { match: /^已取消选择保存位置$/, en: () => "No save location was chosen." },
  { match: /^文件不存在$/, en: () => "File not found." },
  { match: /^无法打开访达$/, en: () => "Could not open Finder." },
  { match: /^无法打开资源管理器$/, en: () => "Could not open File Explorer." },
  { match: /^当前系统暂不支持$/, en: () => "Not supported on this system." },
  { match: /^不允许打开该地址$/, en: () => "That address is not allowed." },
  { match: /^无法打开浏览器$/, en: () => "Could not open the browser." },
  {
    match: /^当前系统不支持$/,
    en: () => "Launch at login is not supported on this system.",
  },
  {
    match: /^系统没有接受这个设置$/,
    en: () => "The system did not accept the change.",
  },
  {
    match: /^无法读取开机自启状态$/,
    en: () => "Could not read the launch-at-login state.",
  },
  {
    match: /^无法确认开机自启状态$/,
    en: () => "Could not confirm the launch-at-login state.",
  },
  {
    match:
      /^当前是从磁盘映像或临时位置运行的，请先把 Clack Clack 拖进「应用程序」文件夹再开启$/,
    en: () =>
      "Clack Clack is running from a disk image or temporary location. Drag it to the Applications folder first.",
  },
  {
    match: /^请选择应用程序（\.app 包）$/,
    en: () => "Please choose an application (.app bundle).",
  },
  {
    match: /^无法读取这个应用的标识$/,
    en: () => "Could not read this app’s identifier.",
  },
  { match: /^无法读取文件名$/, en: () => "Could not read the file name." },
  {
    match: /^当前系统无法创建 Canvas 2D 画布。$/,
    en: () => "This system could not create a Canvas 2D context.",
  },
  {
    match: /^这次操作没有完成，请从菜单栏重试。$/,
    en: () => "That didn’t work — try again from the menu bar.",
  },
];
function Te(o) {
  if (_e() === "zh") return o;
  for (const a of Jt) {
    const e = o.match(a.match);
    if (e) return a.en(e);
  }
  return o;
}
const ta =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 4.5C11 2 4 7 5 13c.6 3.9 4.9 6.1 8.5 4.2C18 14.9 19.5 9.9 19.5 4.5Z" fill="currentColor" opacity=".22"/><path d="M5 20c2-5 5-8 10-11M19.5 4.5C11 2 4 7 5 13c.6 3.9 4.9 6.1 8.5 4.2C18 14.9 19.5 9.9 19.5 4.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  aa =
    '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  Xe = "https://gitee.com/chingyim/clack-clack",
  Je = "https://github.com/Chingyim/Clack-Clack";
function et(o) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${o}"/></svg>`;
}
const Ae = ["keyboard", "mouse"];
function sa(o, a) {
  const e = K(),
    n = _e(),
    i = [
      {
        id: "general",
        title: e.pages.general,
        path: "M4 6h6m4 0h6M4 12h10m4 0h2M4 18h2m4 0h10 M10 3.5v5m4 1v5m-8 1v5",
      },
      {
        id: "input",
        title: e.pages.input,
        path: "M4 6.5h16a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5Z M6.5 10h.1m3.5 0h.1m3.5 0h.1m3.5 0h.1M7 14h.1m3 0h6",
      },
      {
        id: "privacy",
        title: e.pages.privacyNav,
        path: "M12 2.8c2.8 2 5.6 3.2 8 3.6v5.3c0 4.9-3.6 8.1-8 10.2-4.4-2.1-8-5.3-8-10.2V6.4c2.4-.4 5.2-1.6 8-3.6Z M8.7 11.9l2.2 2.2 4.6-4.6",
      },
      {
        id: "about",
        title: e.pages.about,
        path: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M12 8.2v.1m0 3.2v5.5",
      },
    ],
    r = {
      pairInteractions: String(n).startsWith("zh") ? ["双猫互动","办公模式下，空闲时会互相蹭头、舔毛或一起打盹。"] : ["Cat interactions","Allow the two cats to interact while idle in desk mode."],
      handoverAnimation: e.general.handoverAnimation,
      autoSwap: e.general.autoSwap,
      keyboardSound: e.input.keyboardSound,
      mouseSound: e.input.mouseSound,
      duelVoice: e.general.duelVoice,
      mirrorMode: e.general.mirrorMode,
      showOnAllSpaces: e.general.showOnAllSpaces,
      alwaysOnTop: e.general.alwaysOnTop,
      clickThrough: e.general.clickThrough,
      reducedMotion: e.general.reducedMotion,
      paused: e.input.paused,
      showKeyBubbles: e.input.keyBubbles,
      showKeyLabels: e.input.keyLabels,
      showNumpad: e.input.numpad,
      privacyMode: e.privacy.privacyMode,
      hideInFullscreen: e.general.workMode,
    },
    d = e.general.workMode[1];
  function p(t, s) {
    const [c, u] = r[t];
    return `<div class="pref-row">
      <div><span class="pref-label" id="label-${t}">${c}</span><p id="note-${t}">${s ?? u}</p></div>
      <button class="switch" type="button" role="switch" aria-checked="false"
        aria-labelledby="label-${t}" aria-describedby="note-${t}" data-setting="${t}"><span></span></button>
    </div>`;
  }
  function f(t) {
    const s = t === "keyboard" ? it : ot,
      c = t === "keyboard" ? e.input.keyboardTone : e.input.mouseTone,
      u = t === "keyboard" ? e.input.keyboardVolume : e.input.mouseVolume,
      w = t === "keyboard" ? e.input.previewKeyboard : e.input.previewMouse;
    return `<div class="pref-group">
      ${p(`${t}Sound`)}
      <div class="pref-row">
        <label class="pref-label" for="${t}-tone">${c}</label>
        <div class="sound-options">
          <select class="breed-select" id="${t}-tone">
            ${Object.entries(s)
              .map(
                ([E]) =>
                  `<option value="${E}">${e.general.tones[E] ?? E}</option>`,
              )
              .join("")}
          </select>
          <button class="secondary-button" id="${t}-preview" type="button" aria-label="${w}">${e.input.previewTone}</button>
        </div>
      </div>
      <div class="pref-row">
        <label class="pref-label" for="${t}-volume">${u}</label>
        <div class="scale-control">
          <input id="${t}-volume" type="range" min="0" max="100" step="1">
          <output id="${t}-value" for="${t}-volume"></output>
        </div>
      </div>
    </div>`;
  }
  const L =
      n === "en"
        ? `<span lang="en">${e.general.language}</span>`
        : `<span>${e.general.language}</span> / <span lang="en">${K("en").general.language}</span>`,
    l = (t) => o.querySelector(t);
  let h = { ...at };
  const k = new ft();
  let S,
    D = 0,
    j;
  o.innerHTML = `
    <section class="settings-panel" id="settings" role="dialog" aria-label="${G} ${e.frame.title}">
      <div class="panel-titlebar" data-tauri-drag-region>
        <button class="icon-button" id="close-settings" type="button" aria-label="${e.frame.close}">${aa}</button>
      </div>
      <div class="panel-layout">
        <aside class="panel-sidebar">
          <h2>${e.frame.title}</h2>
          <nav aria-label="${e.frame.nav}">${i
            .map(
              ({ id: t, title: s, path: c }) => `
            <button type="button" data-page="${t}" aria-controls="page-${t}" ${t === "general" ? 'aria-current="page"' : ""}>
              ${et(c)}<span>${s}</span>
            </button>`,
            )
            .join("")}
          </nav>
          <footer class="panel-footer">
            <div><strong>${G}</strong><span>${z}</span></div>
            <button class="icon-button" id="quit" type="button" aria-label="${e.frame.quit} ${G}" title="${e.frame.quit} ${G}">${et("M12 3v8m-4.5-6a8 8 0 1 0 9 0")}</button>
          </footer>
        </aside>
        <div class="panel-scroll">
          <section id="page-general" aria-labelledby="title-general">
            <h1 id="title-general">${e.general.title}</h1>
            <h3>${e.general.appearance}</h3>
            <div class="pref-group">
              <div class="pref-row language-row">
                <div>
                  <label class="pref-label" id="label-language" for="language">${L}</label>
                  <p id="language-note">${e.general.languageNote}</p>
                </div>
                <select id="language" class="breed-select" aria-describedby="language-note">
                  <option value="auto">${e.general.languageAuto}</option>
                  ${nt.map((t) => `<option value="${t}">${Ct[t]}</option>`).join("")}
                </select>
              </div>
              <div class="pref-row">
                <label class="pref-label" for="breed">${e.general.breed}</label>
                <div class="cat-name-controls">
                  <select id="breed" class="breed-select">
                    ${Object.entries(e.general.breeds)
                      .map(([t, s]) => `<option value="${t}">${s}</option>`)
                      .join("")}
                  </select>
                  <button id="rename-cat" class="secondary-button" type="button" aria-expanded="false" aria-controls="cat-name-editor">${e.catNaming.rename}</button>
                </div>
              </div>
              <div id="cat-name-editor" class="cat-name-editor" hidden>
                <label class="pref-label" for="cat-name-input">${e.catNaming.label}</label>
                <p id="cat-name-original" class="pref-note"></p>
                <input id="cat-name-input" type="text" autocomplete="off" spellcheck="false" aria-describedby="cat-name-original cat-name-hint cat-name-error">
                <p id="cat-name-hint" class="pref-note">${e.catNaming.hint}</p>
                <p id="cat-name-error" class="pref-note" role="alert" hidden></p>
                <div class="cat-name-actions">
                  <button id="cat-name-save" class="secondary-button" type="button">${e.catNaming.save}</button>
                  <button id="cat-name-cancel" class="secondary-button" type="button">${e.catNaming.cancel}</button>
                  <button id="cat-name-reset" class="secondary-button" type="button">${e.catNaming.reset}</button>
                </div>
              </div>
              ${p("handoverAnimation")}
              ${p("pairInteractions")}
              <div class="pref-row">
                <div><span class="pref-label" id="label-autoSwap">${e.general.autoSwap[0]}</span><p id="note-autoSwap">${e.general.autoSwap[1]}</p></div>
                <div class="auto-swap-controls">
                  <label class="minutes-field">
                    <input id="auto-swap-minutes" type="number" inputmode="numeric" min="1" max="1440" step="1" value="30" aria-label="${e.general.autoSwapMinutesAria}">
                    <span>${e.general.minutesUnit}</span>
                  </label>
                  <button class="switch" type="button" role="switch" aria-checked="false"
                    aria-labelledby="label-autoSwap" aria-describedby="note-autoSwap" data-setting="autoSwap"><span></span></button>
                </div>
              </div>
              ${p("duelVoice")}
              <div class="pref-row scale-row">
                <label class="pref-label" for="scale">${e.general.petSize}</label>
                <div class="scale-control">
                  <input id="scale" type="range" min="40" max="140" step="5" value="100"/>
                  <output id="scale-value" for="scale">100%</output>
                </div>
              </div>
              ${p("mirrorMode")}
              ${p("reducedMotion")}
            </div>
            <h3>${e.general.behavior}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label" id="label-visible">${e.general.showPet[0]}</span>
                <p>${e.general.showPet[1]}</p></div>
                <button class="switch" id="visible-switch" type="button" role="switch" aria-checked="true"
                  aria-labelledby="label-visible"><span></span></button>
              </div>
              ${p("hideInFullscreen", d)}
              <div class="fullscreen-add">
                <button class="secondary-button" id="add-fullscreen-app" type="button">${e.general.addApp}</button>
                <button class="secondary-button" id="browse-fullscreen-app" type="button" ${R || windowsHost ? "" : "hidden"}>${e.general.browse}</button>
              </div>
              <div id="running-apps" class="running-apps-host"></div>
              <div id="fullscreen-apps" class="fullscreen-apps"></div>
            </div>
            <h3>${e.general.desktop}</h3>
            <div class="pref-group">
              ${p("alwaysOnTop")}
              ${b && navigator.platform.startsWith("Mac") ? p("showOnAllSpaces") : ""}
              ${p("clickThrough")}
              <div class="pref-row">
                <div><label class="pref-label" for="stream-background">${e.general.streamBackground[0]}</label><p id="stream-background-note">${e.general.streamBackground[1]}</p></div>
                <select class="breed-select" id="stream-background" aria-describedby="stream-background-note">${Object.entries(
                  e.general.streamBackgrounds,
                )
                  .map(([t, s]) => `<option value="${t}">${s}</option>`)
                  .join("")}</select>
              </div>
              <div class="pref-row">
                <div><span class="pref-label">${e.general.position}</span><p>${e.general.positionNote}</p></div>
                <button class="secondary-button" id="reset-position" type="button">${e.general.findPet}</button>
              </div>
            </div>
          </section>
          <section id="page-input" aria-labelledby="title-input" hidden>
            <h1 id="title-input">${e.input.title}</h1>
            <h3>${e.input.consoleSection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><label class="pref-label" for="work-mode">${e.input.workMode}</label><p>${e.input.workModeNote}</p></div>
                <select class="breed-select" id="work-mode">
                  <option value="desk">${e.input.workModes.desk}</option>
                  <option value="dj">${e.input.workModes.dj}</option>
                </select>
              </div>
            </div>
            <h3>${e.input.connection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label">${e.input.globalMonitor}</span><p id="permission-description">${e.input.badge.detecting}</p></div>
                <span class="connection-status" id="permission-badge" role="status">${e.input.badge.detecting}</span>
              </div>
              <div class="pref-row connection-help" id="connection-help" hidden>
                <p>${e.input.status.help}</p>
                <button type="button" class="secondary-button" data-open-privacy>${e.input.status.viewPermission}</button>
              </div>
              ${p("paused")}
            </div>
            <h3>${e.input.keyboardFeedback}</h3>
            <div class="pref-group"><div class="pref-row"><label class="pref-label" for="keyboard-layout">${e.input.keyboardLayout}</label>
              <select class="breed-select" id="keyboard-layout">${st.map((t) => `<option value="${t}">${e.input.layouts[t]}</option>`).join("")}</select></div>${p("showNumpad")}${p("showKeyBubbles")}${p("showKeyLabels")}</div>
            <h3>${e.input.sounds}</h3>
            ${Ae.map(f).join("")}
          </section>
          <section id="page-privacy" aria-labelledby="title-privacy" hidden>
            <h1 id="title-privacy">${e.privacy.title}</h1>
            <h3>${e.privacy.privacy}</h3>
            <div class="pref-group">${p("privacyMode")}</div>
            <p class="pref-note">${e.privacy.note}</p>
            <h3>${e.privacy.launch}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label" id="label-autostart">${e.privacy.launchAtLogin[0]}</span>
                <p id="note-autostart">${e.privacy.launchAtLogin[1]}</p></div>
                <button class="switch" id="autostart-switch" type="button" role="switch" aria-checked="false"
                  aria-labelledby="label-autostart" aria-describedby="note-autostart"><span></span></button>
              </div>
            </div>
            <h3>${e.privacy.permissions}</h3>
            ${R || windowsHost ? `<p class="pref-note">${e.privacy.windowsNote}</p>` : ""}
            <div class="pref-group" ${R || windowsHost ? "hidden" : ""}>
              <div class="pref-row permission-row">
                <div><span class="pref-label">${e.privacy.inputMonitoring}</span><p id="input-permission-note">${e.privacy.inputMonitoringNote}</p></div>
                <div class="permission-actions">
                  <button class="primary-button" id="request-input" type="button">${e.privacy.enableInput}</button>
                  <button class="secondary-button" id="open-input-settings" type="button">${e.privacy.systemSettings} ↗</button>
                </div>
              </div>
              <div class="pref-row permission-row">
                <div><span class="pref-label">${e.privacy.accessibility}</span><p>${e.privacy.accessibilityNote}</p></div>
                <button class="secondary-button" id="request-accessibility" type="button">${e.privacy.grantAccessibility}</button>
              </div>
            </div>
          </section>
          <section id="page-about" aria-labelledby="title-about" hidden>
            <h1 id="title-about">${e.about.title}</h1>
            <div class="pref-group about-brand">
              <strong>${G}</strong>
              <span>${e.about.version} ${z}</span>
              <p>${e.about.tagline}</p>
            </div>
            <h3>${e.about.updates}</h3>
            <div class="pref-group" id="update-card">
              <div id="update-body" class="update-body"></div>
            </div>
            <h3>${e.about.downloadSection}</h3>
            <div class="pref-group">
              <div class="pref-row">
                <div><span class="pref-label">${e.about.chinaNetwork}</span><p>gitee.com/chingyim/clack-clack</p></div>
                <button class="secondary-button" type="button" data-link="${Xe}">${e.about.open}</button>
              </div>
              <div class="pref-row">
                <div><span class="pref-label">${e.about.worldNetwork}</span><p>github.com/Chingyim/Clack-Clack</p></div>
                <button class="secondary-button" type="button" data-link="${Je}">${e.about.open}</button>
              </div>
            </div>
            <h3>${e.about.privacySection}</h3>
            <div class="pref-group notes">
              <p class="pref-note">${e.about.privacyNotes[0]}</p>
              <p class="pref-note">${e.about.privacyNotes[1]}</p>
              <p class="pref-note">${e.about.privacyNotes[R ? 3 : 2]}</p>
            </div>
          </section>
        </div>
      </div>
      <div class="toast" id="panel-toast" role="status" hidden></div>
    </section>`;
  const C = l("#settings"),
    M = l("#scale"),
    de = l("#work-mode");
  de.addEventListener("change", () => {
    A({ workMode: de.value });
  });
  const pe = l("#keyboard-layout");
  pe.addEventListener("change", () => {
    A({ keyboardLayout: pe.value });
  });
  const he = l("#stream-background");
  he.addEventListener("change", () => {
    A({ streamBackground: he.value });
  });
  const X = l("#breed"),
    J = l("#cat-name-editor"),
    T = l("#cat-name-input");
  let P = null,
    F = !1;
  function ee() {
    (P = null),
      (J.hidden = !0),
      l("#rename-cat").setAttribute("aria-expanded", "false");
  }
  function te(t) {
    (l("#cat-name-error").hidden = !t),
      (l("#cat-name-error").textContent = t ? e.catNaming.errors[t] : ""),
      T.setAttribute("aria-invalid", String(!!t));
  }
  l("#rename-cat").addEventListener("click", () => {
    (P = h.breed),
      (T.value = je(h, P)),
      (l("#cat-name-original").textContent = I(e.catNaming.original, {
        breed: e.general.breeds[P],
      })),
      (J.hidden = !1),
      te(null),
      l("#rename-cat").setAttribute("aria-expanded", "true"),
      T.focus(),
      T.select();
  }),
    l("#cat-name-cancel").addEventListener("click", () => {
      ee(), l("#rename-cat").focus();
    }),
    T.addEventListener("input", () => te(null));
  async function fe(t = !1) {
    if (!P || F) return;
    const s = P;
    if (!t) {
      const u = rt(T.value, s, h.breedNames ?? {});
      if (u) {
        te(u), T.focus();
        return;
      }
    }
    F = !0;
    const c = [l("#rename-cat"), ...J.querySelectorAll("button")];
    c.forEach((u) => (u.disabled = !0)), (T.disabled = !0);
    try {
      const u = await m.updateSettings({
        breedNames: { [s]: t ? "" : T.value.trim() },
      });
      ae(u), ee(), N(t ? e.catNaming.restored : e.catNaming.saved);
    } catch (u) {
      const w =
        typeof u == "string" && u.startsWith("cat-name-") ? u.slice(9) : "";
      Object.prototype.hasOwnProperty.call(e.catNaming.errors, w)
        ? te(w)
        : y(u);
    } finally {
      (F = !1),
        (T.disabled = !1),
        c.forEach((u) => (u.disabled = !1)),
        P || l("#rename-cat").focus();
    }
  }
  l("#cat-name-save").addEventListener("click", () => {
    fe();
  }),
    l("#cat-name-reset").addEventListener("click", () => {
      fe(!0);
    }),
    J.addEventListener("keydown", (t) => {
      t.isComposing ||
        (t.key === "Enter" &&
          t.target === T &&
          (t.preventDefault(), t.stopPropagation(), fe()),
        t.key === "Escape" &&
          (t.preventDefault(),
          t.stopPropagation(),
          F || (ee(), l("#rename-cat").focus())));
    });
  const B = l("#auto-swap-minutes"),
    ge = l("#language"),
    mt = [...C.querySelectorAll("[data-setting]")];
  function xe(t) {
    for (const { id: s } of i) {
      const c = s === t,
        u = l(`[data-page="${s}"]`);
      c
        ? u.setAttribute("aria-current", "page")
        : u.removeAttribute("aria-current"),
        (l(`#page-${s}`).hidden = !c);
    }
    l(".panel-scroll").scrollTop = 0;
  }
  for (const { id: t } of i)
    l(`[data-page="${t}"]`).addEventListener("click", () => xe(t));
  l("[data-open-privacy]").addEventListener("click", () => {
    xe("privacy"), l('[data-page="privacy"]').focus();
  });
  function Re(t) {
    (l("#scale-value").textContent = `${t}%`),
      M.setAttribute("aria-valuetext", `${t}%`);
    const s = (t - Number(M.min)) / (Number(M.max) - Number(M.min));
    M.style.setProperty("--filled", `${100 * s}%`);
  }
  function De(t, s) {
    const c = l(`#${t}-volume`);
    (l(`#${t}-value`).textContent = `${s}%`),
      c.setAttribute("aria-valuetext", `${s}%`),
      c.style.setProperty("--filled", `${s}%`);
  }
  function N(t) {
    const s = l("#panel-toast");
    (s.textContent = t),
      (s.hidden = !1),
      clearTimeout(j),
      (j = setTimeout(() => {
        s.hidden = !0;
      }, 4500));
  }
  function y(t) {
    console.error(t), N(typeof t == "string" ? Te(t) : e.toast.failed);
  }
  function ae(t) {
    (h = { ...t }),
      (de.value = h.workMode ?? "desk"),
      (pe.value = h.keyboardLayout),
      (he.value = h.streamBackground === "green" ? "green" : "transparent");
    for (const c of Array.from(X.options)) c.textContent = je(h, c.value);
    (X.value = h.breed),
      document.activeElement !== B &&
        (B.value = String(h.autoSwapMinutes ?? 30)),
      (ge.value = h.language);
    for (const c of Ae) {
      l(`#${c}-tone`).value = h[`${c}Tone`];
      const u = h[`${c}Volume`];
      (l(`#${c}-volume`).value = String(u)), De(c, u);
    }
    for (const c of mt) {
      const u = c.dataset.setting;
      c.setAttribute("aria-checked", String(h[u]));
    }
    const s = Math.round(h.scale * 100);
    (M.value = String(s)), Re(s), yt(), S && Oe(S);
  }
  async function A(t) {
    const s = ++D;
    try {
      const c = await m.updateSettings(t);
      s === D && ae(c);
    } catch (c) {
      y(c), ae(h);
    }
  }
  function Oe(t) {
    const s = t.permissions,
      c = s.listenerRunning,
      u =
        t.paused || h.paused
          ? e.input.status.paused
          : t.systemPrivacy
            ? e.input.status.secure
            : h.privacyMode
              ? e.privacy.privacyMode[0]
              : e.input.status.following;
    l("#permission-description").textContent = windowsHost ? u : b
      ? c
        ? u
        : R
          ? e.input.status.connecting
          : s.message || e.input.status.waiting
      : e.input.status.preview;
    const w = l("#permission-badge");
    (w.textContent = windowsHost ? e.input.badge.connected : b
      ? c
        ? e.input.badge.connected
        : s.inputMonitoring
          ? e.input.badge.connecting
          : e.input.badge.pending
      : e.input.badge.preview),
      w.classList.toggle("is-ready", windowsHost || (b && c)),
      (l("#connection-help").hidden = !b || c || s.inputMonitoring);
    const E = s.inputMonitoring || c;
    (l("#input-permission-note").textContent = b
      ? E
        ? e.privacy.inputMonitoringGranted
        : e.privacy.inputMonitoringPending
      : e.input.status.disabled),
      (l("#request-input").hidden = !b || E),
      (l("#open-input-settings").disabled = !b);
    const re = l("#request-accessibility");
    (re.disabled = !b || s.accessibility),
      (re.textContent = s.accessibility
        ? e.privacy.granted
        : e.privacy.grantAccessibility);
  }
  function bt(t) {
    (S = t), Oe(t);
  }
  for (const t of Ae) {
    const s = l(`#${t}-tone`),
      c = l(`#${t}-volume`),
      u = () => {
        k.stop(), k.play(s.value, Number(c.value)).catch(y);
      };
    s.addEventListener("change", () => {
      u(), A({ [`${t}Tone`]: s.value });
    }),
      c.addEventListener("input", () => De(t, Number(c.value))),
      c.addEventListener("change", () => {
        u(), A({ [`${t}Volume`]: Number(c.value) });
      }),
      l(`#${t}-preview`).addEventListener("click", u);
  }
  function yt() {
    const t = o.querySelector("#fullscreen-apps");
    if (!t) return;
    const s = h.fullscreenTargets ?? [];
    if (s.length === 0) {
      t.innerHTML = `<p class="pref-note fullscreen-empty">${e.general.appsEmpty}</p>`;
      return;
    }
    t.innerHTML = `<div class="pill-row">${s
      .map(
        (c, u) => `
      <span class="app-pill" title="${x(c.id)}">
        <span class="app-pill-name">${x(c.name)}</span>
        <button class="app-pill-remove" type="button" data-fullscreen-remove="${u}"
          aria-label="${e.general.removeApp} ${x(c.name)}">×</button>
      </span>`,
      )
      .join("")}</div>`;
  }
  o.querySelector("#fullscreen-apps")?.addEventListener("click", (t) => {
    const s = t.target.closest("[data-fullscreen-remove]");
    if (!s) return;
    const c = Number(s.dataset.fullscreenRemove),
      u = (h.fullscreenTargets ?? []).filter((w, E) => E !== c);
    A({ fullscreenTargets: u });
  });
  const O = o.querySelector("#running-apps");
  function vt() {
    O && (O.innerHTML = "");
  }
  async function kt() {
    if (O)
      try {
        const t = (await m.listRunningApps()).filter(
          (s) => !(h.fullscreenTargets ?? []).some((c) => c.id === s.id),
        );
        if (t.length === 0) {
          O.innerHTML = `<p class="pref-note fullscreen-empty">${e.general.pickerEmpty}</p>`;
          return;
        }
        O.innerHTML = `<div class="running-apps">
        ${t
          .map(
            (
              s,
            ) => `<button type="button" class="running-app" data-running-app="${x(s.id)}"
            data-running-name="${x(s.appName)}" data-running-dir="${x(s.dir ?? "")}" title="${x(s.title)}">
          <span class="running-app-name">${x(s.appName)}</span>
          <span class="running-app-title">${x(s.title)}</span>
        </button>`,
          )
          .join("")}
      </div>`;
      } catch (t) {
        y(t);
      }
  }
  O?.addEventListener("click", (t) => {
    const s = t.target.closest("[data-running-app]");
    if (!s) return;
    const c = s.dataset.runningApp,
      u = (s.dataset.runningName ?? c).trim(),
      w = s.dataset.runningDir || void 0,
      E = [...(h.fullscreenTargets ?? []), { id: c, name: u, dir: w }];
    vt(), A({ fullscreenTargets: E });
  }),
    o.querySelector("#add-fullscreen-app")?.addEventListener("click", () => {
      if (R || windowsHost) {
        kt();
        return;
      }
      m.pickFullscreenApp()
        .then((t) => {
          t && N(I(e.toast.added, { name: t.name }));
        })
        .catch(y);
    }),
    o.querySelector("#browse-fullscreen-app")?.addEventListener("click", () => {
      m.pickFullscreenApp()
        .then((t) => {
          if (windowsHost && t) {
            const apps = h.fullscreenTargets ?? [];
            if (apps.some(item => item.id === t.id)) return;
            vt();
            A({fullscreenTargets:[...apps,t]});
          }
          t && N(I(e.toast.added, { name: t.name }));
        })
        .catch(y);
    });
  const se = l("#visible-switch");
  function V(t) {
    se.setAttribute("aria-checked", String(t)), (se.disabled = !b);
  }
  async function qe() {
    if (!b) {
      V(!0);
      return;
    }
    try {
      V(!(await m.petHidden()));
    } catch (t) {
      V(!0), y(t);
    }
  }
  se.addEventListener("click", async () => {
    if (!b) return;
    const t = se.getAttribute("aria-checked") !== "true";
    V(t);
    try {
      await m.setPetHidden(!t);
    } catch (s) {
      V(!t), y(s);
    }
    qe();
  }),
    qe();
  const ne = l("#autostart-switch"),
    me = l("#note-autostart");
  let ie = !1;
  function _(t) {
    ne.setAttribute("aria-checked", String(t.enabled)),
      (ne.disabled = !supportsStartup || ie),
      supportsStartup
        ? t.requiresApproval
          ? (me.textContent = e.toast.autostartPending)
          : (me.textContent = e.privacy.launchAtLogin[1])
        : (me.textContent = e.toast.autostartUnsupported);
  }
  async function wt() {
    if (!supportsStartup) {
      _({ enabled: !1, requiresApproval: !1 });
      return;
    }
    try {
      _(await m.autostartEnabled());
    } catch (t) {
      _({ enabled: !1, requiresApproval: !1 }), y(t);
    }
  }
  ne.addEventListener("click", async () => {
    if (!supportsStartup || ie) return;
    const t = ne.getAttribute("aria-checked") !== "true";
    (ie = !0), _({ enabled: !t, requiresApproval: !1 });
    try {
      const s = await m.setAutostart(t);
      _(s),
        s.requiresApproval
          ? N(e.toast.autostartPending)
          : s.enabled && N(e.toast.autostartOn);
    } catch (s) {
      _({ enabled: !t, requiresApproval: !1 }), y(s);
    } finally {
      ie = !1;
      try {
        _(await m.autostartEnabled());
      } catch {
        _({ enabled: !1, requiresApproval: !1 });
      }
    }
  }),
    wt();
  let v = { kind: "idle" },
    oe = null;
  function x(t) {
    return t.replace(
      /[&<>"']/g,
      (s) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[s],
    );
  }
  function $t(t) {
    return t
      ? t >= 1024 * 1024
        ? `${(t / 1024 / 1024).toFixed(1)} MB`
        : `${Math.round(t / 1024)} KB`
      : "";
  }
  function Ie() {
    return `<p class="update-links">${e.about.webDownload}
      <button type="button" class="link-button" data-link="${Xe}/releases">${e.about.gitee}</button>
      <button type="button" class="link-button" data-link="${Je}/releases">${e.about.github}</button></p>`;
  }
  function q() {
    const t = l("#update-body"),
      s = v;
    s.kind === "idle"
      ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${e.about.currentVersion} ${x(z)}</span>
        <p>${b ? e.about.checkNote : e.about.checkDisabled}</p></div>
        <button class="secondary-button" type="button" data-update="check" ${b ? "" : "disabled"}>${e.about.check}</button>
      </div>`)
      : s.kind === "checking"
        ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${e.about.checking}</span><p>${e.about.checkingNote}</p></div>
        <button class="secondary-button" type="button" disabled>${e.about.checkingButton}</button>
      </div>`)
        : s.kind === "current"
          ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${e.about.currentVersion} ${x(s.version)}</span><p>${e.about.upToDate}</p></div>
        <button class="secondary-button" type="button" data-update="check">${e.about.checkAgain}</button>
      </div>`)
          : s.kind === "available"
            ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${I(e.about.available, { version: x(s.version) })}${s.size ? ` (${$t(s.size)})` : ""}</span>
        ${s.notes ? `<p class="update-notes">${x(s.notes)}</p>` : ""}</div>
        <button class="primary-button" type="button" data-update="download">${e.about.download}</button>
      </div>${Ie()}`)
            : s.kind === "downloading"
              ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${I(e.about.downloading, { version: x(s.version), percent: s.percent })}</span>
        <div class="update-progress" role="progressbar" aria-valuenow="${s.percent}" aria-valuemin="0" aria-valuemax="100">
          <span style="width:${s.percent}%"></span></div></div>
        <button class="secondary-button" type="button" data-update="cancel">${e.about.cancel}</button>
      </div>`)
              : s.kind === "done"
                ? (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${I(e.about.downloaded, { version: x(s.version) })}</span>
        <p>${s.zipped ? e.about.installZipNote : e.about.installNote}</p>
        ${R || s.zipped ? "" : `<p>${e.about.gatekeeperNote}</p>`}</div>
        <button class="secondary-button" type="button" data-update="reveal">${e.about.reveal}</button>
      </div>`)
                : (t.innerHTML = `<div class="update-row">
        <div><span class="pref-label">${e.about.failed}</span><p>${x(s.message)}</p></div>
        <button class="secondary-button" type="button" data-update="check">${e.about.retry}</button>
      </div>${Ie()}`);
  }
  async function St() {
    (v = { kind: "checking" }), q();
    try {
      const t = await m.checkUpdate();
      t.available && t.version && t.file
        ? ((oe = { file: t.file }),
          (v = {
            kind: "available",
            version: t.version,
            notes: t.notes,
            size: t.size,
            file: t.file,
          }))
        : t.available && t.version
          ? (v = { kind: "failed", message: `v${t.version}` })
          : (v = { kind: "current", version: t.current });
    } catch (t) {
      v = {
        kind: "failed",
        message: typeof t == "string" ? Te(t) : e.toast.updateOffline,
      };
    }
    q();
  }
  async function Mt() {
    if (!oe) return;
    const t = v.kind === "available" ? v.version : "";
    (v = { kind: "downloading", version: t, percent: 0 }), q();
    try {
      const s = await m.downloadUpdate(oe.file);
      v = {
        kind: "done",
        version: t,
        path: s,
        zipped: oe?.file.toLowerCase().endsWith(".zip") ?? !1,
      };
    } catch (s) {
      v = {
        kind: "failed",
        message: typeof s == "string" ? Te(s) : e.toast.updateFailed,
      };
    }
    q();
  }
  l("#update-body").addEventListener("click", (t) => {
    const s = t.target,
      c = s.closest("[data-link]");
    if (c) {
      m.openLink(c.dataset.link).catch(y);
      return;
    }
    const u = s.closest("[data-update]")?.dataset.update;
    u === "check"
      ? St()
      : u === "download"
        ? Mt()
        : u === "cancel"
          ? m.cancelUpdate()
          : u === "reveal" &&
            v.kind === "done" &&
            m.revealDownload(v.path).catch(y);
  }),
    m.onUpdateProgress(({ downloaded: t, total: s }) => {
      if (v.kind !== "downloading") return;
      const c = s > 0 ? Math.min(100, Math.round((t / s) * 100)) : 0;
      c !== v.percent && ((v = { ...v, percent: c }), q());
    }),
    C.querySelectorAll("[data-link]").forEach((t) => {
      t.closest("#update-body") ||
        t.addEventListener("click", () => {
          m.openLink(t.dataset.link).catch(y);
        });
    }),
    q();
  function We() {
    k.dispose(), a();
  }
  l("#close-settings").addEventListener("click", We),
    o.addEventListener("keydown", (t) => {
      if (
        (t.key === "Escape" && (t.preventDefault(), We()),
        t.key === "Tab" && !b)
      ) {
        const s = [
            ...C.querySelectorAll(
              "button:enabled, input:enabled, select:enabled",
            ),
          ].filter((w) => w.getClientRects().length > 0),
          c = s[0],
          u = s[s.length - 1];
        t.shiftKey && document.activeElement === c
          ? (t.preventDefault(), u?.focus())
          : !t.shiftKey &&
            document.activeElement === u &&
            (t.preventDefault(), c?.focus());
      }
    }),
    C.addEventListener("click", (t) => {
      const c = t.target.closest("[data-setting]")?.dataset.setting;
      c && A({ [c]: !h[c] });
    });
  let be;
  function Ue() {
    clearTimeout(be);
    const t = Number(M.value) / 100;
    t !== h.scale && A({ scale: t });
  }
  M.addEventListener("input", () => {
    Re(Number(M.value)), clearTimeout(be), (be = setTimeout(Ue, 120));
  }),
    M.addEventListener("change", Ue),
    ge.addEventListener("change", () => {
      const t = ge.value;
      m.updateSettings({ language: t })
        .then(() => window.location.reload())
        .catch(y);
    }),
    X.addEventListener("change", () => {
      F || ee(), A({ breed: X.value });
    });
  let ye;
  function ve(t) {
    clearTimeout(ye);
    const s = Math.trunc(Number(B.value));
    if (!Number.isFinite(s) || s < 1) {
      t && (B.value = String(h.autoSwapMinutes ?? 30));
      return;
    }
    const c = Math.min(1440, Math.max(1, s));
    t && (B.value = String(c)),
      c !== h.autoSwapMinutes && A({ autoSwapMinutes: c });
  }
  return (
    B.addEventListener("input", () => {
      clearTimeout(ye), (ye = setTimeout(() => ve(!1), 400));
    }),
    B.addEventListener("change", () => ve(!0)),
    B.addEventListener("blur", () => ve(!0)),
    l("#request-input").addEventListener("click", () => {
      m.permission("inputMonitoring")
        .then(() => N(e.toast.requestInput))
        .catch(y);
    }),
    l("#open-input-settings").addEventListener("click", () => {
      m.permission("inputMonitoring", !0).catch(y);
    }),
    l("#request-accessibility").addEventListener("click", () => {
      m.permission("accessibility")
        .then(() => N(e.toast.requestAccessibility))
        .catch(y);
    }),
    l("#reset-position").addEventListener("click", () => {
      m.reset()
        .then(() => N(e.toast.positionReset))
        .catch(y);
    }),
    l("#quit").addEventListener("click", () => {
      b ? m.quit().catch(y) : N(e.toast.previewQuit);
    }),
    { setSettings: ae, setStatus: bt, report: y }
  );
}
const pa = Object.freeze(
  Object.defineProperty(
    { __proto__: null, leafIcon: ta, mountSettingsPanel: sa },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
export {
  ia as C,
  b as I,
  Pt as K,
  Bt as N,
  $ as a,
  oa as b,
  Wt as c,
  H as d,
  ca as e,
  ra as f,
  Y as g,
  Ke as h,
  _t as i,
  la as j,
  ua as k,
  ta as l,
  m,
  da as n,
  Te as o,
  sa as p,
  R as q,
  Q as r,
  je as s,
  pa as t,
};
