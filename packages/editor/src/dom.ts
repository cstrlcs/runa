import { serializeField } from "@/utils.ts";

export interface FieldsController {
  dispose(): void;
}

export function activateFields(root: ParentNode = document): FieldsController {
  const controller = new AbortController();
  const { signal } = controller;

  for (const element of root.querySelectorAll<HTMLElement>("[data-cms]")) {
    element.dataset["cmsLabel"] ??= element.dataset["cms"];

    if ("cmsArray" in element.dataset) {
      activateArrayField(element, signal);
    } else {
      activateTextField(element, signal);
    }
  }

  return { dispose: () => controller.abort() };
}

function activateArrayField(element: HTMLElement, signal: AbortSignal): void {
  element.dataset["cmsOriginal"] ??= JSON.stringify(serializeField(element));

  for (const item of element.querySelectorAll<HTMLElement>("[data-cms-item]")) {
    activateItem(item, signal);
  }

  const addBtn = createButton("+ Add item", "cmsAdd");
  addBtn.addEventListener("click", () => appendNewItem(element, signal), { signal });
  element.after(addBtn);
}

function activateTextField(element: HTMLElement, signal: AbortSignal): void {
  element.contentEditable = "true";
  element.dataset["cmsOriginal"] ??= element.innerHTML;
  element.addEventListener(
    "click",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
    },
    { signal },
  );
}

function activateItem(item: HTMLElement, signal: AbortSignal): void {
  item.contentEditable = "true";
  const btn = createButton("x", "cmsDelete");
  btn.addEventListener("click", () => item.closest("li")?.toggleAttribute("data-cms-deleted"), {
    signal,
  });
  item.after(btn);
}

function appendNewItem(container: HTMLElement, signal: AbortSignal): void {
  const item = document.createElement("span");
  item.dataset["cmsItem"] = "";

  const li = document.createElement("li");
  li.dataset["cmsNew"] = "";
  li.append(item);
  container.append(li);

  activateItem(item, signal);
  item.focus();
}

function createButton(text: string, datasetKey: string): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.dataset[datasetKey] = "";
  btn.textContent = text;
  return btn;
}
