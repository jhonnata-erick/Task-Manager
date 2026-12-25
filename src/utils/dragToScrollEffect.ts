export function dragToScroll() {
  const container: HTMLDivElement = document.querySelector(".scroll-on-drag")!;
  let isDown = false;
  const handleClickUp = () => {
    if (!isDown) return;
    isDown = false;
  };
  const handleClickDown = (event: MouseEvent) => {
    if (event.target === container) {
      event.preventDefault();
    }
    isDown = true;
  };
  const handleMouseMove = (event: MouseEvent) => {
    if (!isDown || event.target !== container) return;
    const walkLeft =
      event.movementX < 0 ? Math.abs(event.movementX) : -event.movementX;
    container.scrollBy({ left: walkLeft });
  };
  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mousedown", handleClickDown);
  container.addEventListener("mouseup", handleClickUp);
  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mousedown", handleClickDown);
    container.removeEventListener("mouseup", handleClickUp);
  };
}
