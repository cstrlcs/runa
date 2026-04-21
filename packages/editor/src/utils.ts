export function serializeField(el: HTMLElement): unknown {
  if ("cmsArray" in el.dataset) {
    return [...el.querySelectorAll("[data-cms-item]")]
      .filter((item) => !item.closest("[data-cms-deleted]"))
      .map((item) => item.textContent ?? "");
  }

  return el.innerHTML;
}
