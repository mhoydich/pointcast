export const $ = id => document.getElementById(id);
export function node(tag, text, cls) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (cls) element.className = cls;
  return element;
}
export function button(text, run, cls) {
  const el = node("button", text, cls);
  el.type = "button";
  el.onclick = run;
  return el;
}
export function link(text, href, cls) {
  const el = node("a", text, cls);
  el.href = href;
  if (href.startsWith("https:")) {
    el.rel = "noopener noreferrer";
    el.target = "_blank";
  }
  return el;
}
export function note(message = "", error = false) {
  const status = $("status");
  clearTimeout(note.timeout);
  status.hidden = !message;
  status.textContent = message;
  status.toggleAttribute("data-error", error);
  if (message && !error) note.timeout = setTimeout(() => note(), 4500);
}

export function dialog(title, text, action, value) {
  const modal = $("modal");
  $("modal-title").textContent = title;
  $("modal-text").textContent = text;
  $("accept").textContent = action;
  $("manual-copy").hidden = !value;
  $("manual-copy").value = value || "";
  $("cancel").hidden = Boolean(value);
  $("cancel").onclick = () => modal.close("cancel");
  $("accept").onclick = () => modal.close("accept");
  modal.returnValue = "";
  modal.showModal();
  if (value) $("manual-copy").select();
  return new Promise(resolve => {
    modal.onclose = () => resolve(modal.returnValue === "accept");
  });
}

export async function copy(url) {
  try { await navigator.clipboard.writeText(url); note("Link copied. Anyone with this link can open it."); }
  catch { await dialog("Copy this address", "Select the whole link and copy it.", "Done", url); }
}

export function localDate(ms) {
  const date = new Date(ms);
  return new Date(ms - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
export function dateText(ms) {
  return new Date(ms).toLocaleString(undefined, { weekday:"short", month:"short", day:"numeric",
    year:"numeric", hour:"numeric", minute:"2-digit", timeZoneName:"short" });
}
