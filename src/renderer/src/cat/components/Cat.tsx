import { useState } from "react";
import Sprite from "./Sprite";
import useMovement from "../hooks/useMovement";

export default function Cat() {
  const [dragging, setDragging] = useState(false);

  // Start automatic movement
  useMovement();

  function handleMouseDown() {
    setDragging(true);
  }

  function handleMouseUp() {
    setDragging(false);
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (!dragging) return;

    window.api.moveWindow(
      Math.round(e.screenX - 120),
      Math.round(e.screenY - 120)
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "transparent",
      }}
    >
      <Sprite onMouseDown={handleMouseDown} />
    </div>
  );
}