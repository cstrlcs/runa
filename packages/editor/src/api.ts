import { serializeField } from "@/utils.ts";

export async function save() {
  const fields: Record<string, unknown> = {};

  for (const el of document.querySelectorAll<HTMLElement>("[data-cms]")) {
    const serialized = serializeField(el);
    const current = "cmsArray" in el.dataset ? JSON.stringify(serialized) : el.innerHTML;

    if (current !== el.dataset["cmsOriginal"]) {
      fields[el.dataset["cms"]!] = serialized;
    }
  }

  if (Object.keys(fields).length === 0) {
    return;
  }

  await fetch("http://localhost:3001/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
}
