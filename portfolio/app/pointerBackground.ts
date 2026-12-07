export function lightBackground(event: React.PointerEvent<HTMLElement>) {
  const surface = event.currentTarget;
  if (event.pointerType !== "mouse") {
    delete surface.dataset.lit;
    return;
  }
  const rect = surface.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  surface.style.setProperty("--light-x", x * 100 + "%");
  surface.style.setProperty("--light-y", y * 100 + "%");
  surface.style.setProperty("--wave-offset", (x - 0.5) * 48 + "px " + (y - 0.5) * 36 + "px");
  surface.dataset.lit = "true";
}
export function dimBackground(event: React.PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.lit;
}
