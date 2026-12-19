// Shadow-root CSS for the chat widget. Colours read the site tokens from
// global.css (inherited custom properties cross the shadow boundary), so light
// and dark themes follow the page. Bold fills use a fixed indigo with white
// text in both themes (the dark theme's accent is light). Logical properties
// only, so Arabic mirrors to the bottom-left.
export const CHAT_CSS = `
:host{all:initial;--solid:oklch(0.5 0.155 278);--solid-h:oklch(0.44 0.17 278);--bg:var(--color-surface,#fff);--bg2:var(--color-surface-2,#f1f1f5);--fg:var(--color-foreground,#23222b);--mu:var(--color-muted,#6a6977);--bd:var(--color-border,#e4e4ea);font:14px/1.45 "Inter Variable","Noto Sans Arabic Variable",system-ui,sans-serif;color:var(--fg)}
*{box-sizing:border-box}
[hidden]{display:none!important}
button,textarea,input{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--solid);outline-offset:2px}
.launcher{position:fixed;inset-block-end:20px;inset-inline-end:20px;z-index:2147483000;width:56px;height:56px;border-radius:50%;border:0;background:var(--solid);color:#fff;display:grid;place-items:center;box-shadow:0 8px 24px -8px oklch(0.27 0.075 278/.55);transition:transform .15s,background .15s}
.launcher:hover{background:var(--solid-h);transform:translateY(-1px)}
.badge{position:absolute;inset-block-start:-2px;inset-inline-end:-2px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--color-danger,#d33);color:#fff;font-size:12px;font-weight:600;line-height:20px;text-align:center}
.greet{position:fixed;inset-block-end:88px;inset-inline-end:20px;z-index:2147483000;max-width:min(300px,calc(100vw - 40px));display:flex;align-items:flex-start;gap:4px;background:var(--bg);border:1px solid var(--bd);border-radius:14px;box-shadow:0 12px 32px -12px oklch(0.24 0.02 278/.35);padding:4px;animation:up .25s ease-out}
.greet-body{flex:1;border:0;background:none;text-align:start;padding:10px 4px 10px 10px;line-height:1.4}
.greet-x,.x{border:0;background:none;color:var(--mu);padding:6px;border-radius:8px;display:grid;place-items:center}
.greet-x:hover,.x:hover{background:var(--bg2);color:var(--fg)}
.panel{position:fixed;inset-block-end:88px;inset-inline-end:20px;z-index:2147483001;width:380px;height:min(600px,calc(100vh - 110px));display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--bd);border-radius:16px;box-shadow:0 24px 60px -20px oklch(0.24 0.02 278/.4);overflow:hidden;animation:up .2s ease-out}
@keyframes up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
:host(.rm) .panel,:host(.rm) .greet{animation:none}:host(.rm) .launcher{transition:none}
@media (prefers-reduced-motion:reduce){.panel,.greet{animation:none}.launcher{transition:none}}
.head{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;border-bottom:1px solid var(--bd)}
.avs{display:flex}
.avs .av{margin-inline-start:-8px;border:2px solid var(--bg)}.avs .av:first-child{margin-inline-start:0}
.av{flex:none;width:32px;height:32px;border-radius:50%;background:var(--solid);color:#fff;font-size:12px;font-weight:600;display:grid;place-items:center;overflow:hidden}
.av img{width:100%;height:100%;object-fit:cover}
.who{flex:1;min-width:0;display:flex;flex-direction:column}
.who strong{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.on{font-size:12px;color:var(--mu);display:flex;align-items:center;gap:6px}
.dot{width:8px;height:8px;border-radius:50%;background:var(--color-success,#1a9a5a)}
.person{flex:none;border:1px solid var(--bd);background:var(--bg);border-radius:999px;padding:6px 10px;font-size:12.5px;font-weight:500;white-space:nowrap}
.person:hover{border-color:var(--solid);color:var(--solid)}
.scroll{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.list{display:flex;flex-direction:column;gap:10px}
.row{display:flex;gap:8px;max-width:88%}
.row .av{width:28px;height:28px;font-size:11px}
.me{align-self:flex-end}
.them{align-self:flex-start}
.nm{display:block;font-size:11.5px;color:var(--mu);margin-block-end:2px}
.b{margin:0;padding:9px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere}
.me .b{background:var(--solid);color:#fff;border-end-end-radius:4px}
.them .b{background:var(--bg2);border-end-start-radius:4px}
.ai .av{background:var(--color-foreground-soft,#444);font-size:10px}
.sys{margin:0;align-self:center;text-align:center;font-size:12.5px;color:var(--mu);max-width:90%}
.err{color:var(--color-danger,#c22)}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{border:1px solid var(--bd);background:var(--bg);border-radius:999px;padding:6px 11px;font-size:13px}
.chip:hover{border-color:var(--solid);color:var(--solid)}
.typing{font-size:12.5px;color:var(--mu)}
.compose{display:flex;align-items:flex-end;gap:8px;padding:10px 12px 6px;border-top:1px solid var(--bd)}
textarea{flex:1;resize:none;max-height:120px;min-height:40px;border:1px solid var(--bd);border-radius:12px;padding:9px 12px;background:var(--bg);field-sizing:content}
textarea:focus,input:focus{outline:none;border-color:var(--solid)}
.send{flex:none;width:40px;height:40px;border-radius:12px;border:0;background:var(--solid);color:#fff;display:grid;place-items:center}
.send:hover{background:var(--solid-h)}
.send svg:dir(rtl){transform:scaleX(-1)}
.tg{margin:0;padding:2px 12px 10px;font-size:12px;color:var(--mu);text-align:center}
.tg a{color:var(--solid);font-weight:500}
:host-context(.dark) .tg a,:host-context(.dark) .person:hover,:host-context(.dark) .chip:hover{color:var(--color-accent)}
.contact{align-self:stretch;background:var(--bg2);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.contact label{font-size:13px;font-weight:500}
.crow{display:flex;gap:6px}
.crow input{flex:1;min-width:0;border:1px solid var(--bd);border-radius:10px;padding:8px 10px;background:var(--bg)}
.crow2{display:flex;justify-content:space-between;align-items:center;gap:8px}
.cerr{margin:0;font-size:12px;color:var(--color-danger,#c22)}
.solid{border:0;border-radius:10px;background:var(--solid);color:#fff;padding:8px 12px;font-weight:500}
.ghost{border:0;background:none;color:var(--mu);font-size:12.5px;padding:2px 4px;margin-inline-start:auto}
@media (max-width:767px){
.panel{inset:0;width:auto;height:auto;border-radius:0;border:0}
:host(.open) .launcher{display:none}
.avs .av:nth-child(n+3){display:none}
.person{padding:6px 9px}
.launcher{inset-block-end:16px;inset-inline-end:16px}
.greet{inset-block-end:82px;inset-inline-end:16px}
}
`;
