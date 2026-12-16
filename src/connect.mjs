// Glass button for LINKS in config.mjs
import { esc, tinted } from './lib.mjs';

export function connect({ color: c, icon, label }) {
  return { w: 313, h: 62, html: `
    <div class="abs" style="inset:3px;border-radius:13px;border:2px solid ${c}99;background:linear-gradient(#34435c,#141d2b 55%,#1d2a40);box-shadow:0 0 3px ${c},inset 0 0 18px ${c}55,inset 0 1px 0 #ffffff88"></div>
    <div class="abs" style="inset:8px;border-radius:9px;border:1.5px solid ${c}44;background:linear-gradient(#ffffff1c,transparent 48%)"></div>
    <div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;gap:12px;font:500 20px Sans;color:#f2f6fa;text-shadow:0 0 10px ${c}88"><img src="${tinted(icon, '#ffffff')}" width="25" style="filter:drop-shadow(0 0 6px ${c})">${esc(label)}</div>` };
}
