import { save } from "@/api.ts";
import CSS from "@/cms.css";

export function injectStyles() {
  if (document.querySelector("#cms-styles")) {
    return;
  }

  const style = document.createElement("style");

  style.id = "cms-styles";
  style.textContent = CSS;
  document.head.append(style);
}

export function injectToolbar() {
  if (document.querySelector("#cms-toolbar")) {
    return;
  }

  const toolbar = document.createElement("nav");

  toolbar.id = "cms-toolbar";

  toolbar.innerHTML = `
    <button type="button" id="cms-save">Save</button>
    <button type="button" id="cms-cancel">Cancel</button>
  `;

  document.body.prepend(toolbar);

  document
    .querySelector("#cms-cancel")!
    .addEventListener("click", () => location.reload());

  document
    .querySelector("#cms-save")!
    .addEventListener("click", save);
}
