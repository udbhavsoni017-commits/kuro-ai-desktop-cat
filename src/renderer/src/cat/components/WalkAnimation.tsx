import { useEffect, useState } from "react";

import w1 from "../assets/walk/walk_01.png";
import w2 from "../assets/walk/walk_02.png";
import w3 from "../assets/walk/walk_03.png";
import w4 from "../assets/walk/walk_04.png";
import w5 from "../assets/walk/walk_05.png";
import w6 from "../assets/walk/walk_06.png";
import w7 from "../assets/walk/walk_07.png";
import w8 from "../assets/walk/walk_08.png";

const frames = [w1, w2, w3, w4, w5, w6, w7, w8];

export default function WalkAnimation() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((f) => (f + 1) % frames.length);
    }, 180);

    return () => clearInterval(timer);
  }, []);

  return (
    <img
      src={frames[frame]}
      draggable={false}
      alt="Kuro"
      style={{
        width: 220,
        userSelect: "none",
      }}
    />
  );
}