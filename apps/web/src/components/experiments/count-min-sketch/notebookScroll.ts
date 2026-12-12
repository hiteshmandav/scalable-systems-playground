export function revealInNotebook(
  element: HTMLElement,
  align: "start" | "nearest" = "nearest",
) {
  const sheet = element.closest("main");
  if (!sheet) return;

  const target = element.getBoundingClientRect();
  const viewport = sheet.getBoundingClientRect();
  const gap = 12;

  if (
    align === "start" ||
    target.top < viewport.top + gap ||
    target.height > sheet.clientHeight
  ) {
    sheet.scrollTop += target.top - viewport.top - gap;
  } else if (target.bottom > viewport.bottom - gap) {
    sheet.scrollTop += target.bottom - viewport.bottom + gap;
  }
}
