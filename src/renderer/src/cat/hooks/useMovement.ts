import { useEffect, useState } from "react";

export default function useMovement() {
  const [position, setPosition] = useState({ x: 300, y: 300 });

  useEffect(() => {
    let target = { x: 700, y: 400 };

    const timer = setInterval(() => {
      setPosition((prev) => {
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Pick a new random destination
        if (distance < 5) {
          target = {
            x: Math.floor(Math.random() * 1000),
            y: Math.floor(Math.random() * 600),
          };
          return prev;
        }

        const speed = 3;

        const next = {
          x: prev.x + (dx / distance) * speed,
          y: prev.y + (dy / distance) * speed,
        };

        // IMPORTANT: Electron expects integers
        window.api.moveWindow(
          Math.round(next.x),
          Math.round(next.y)
        );

        return next;
      });
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return position;
}