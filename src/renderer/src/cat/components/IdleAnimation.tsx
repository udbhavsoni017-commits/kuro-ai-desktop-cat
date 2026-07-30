import { useEffect, useState } from "react";

import frame1 from "../assets/walk/walk_01.png";
import frame2 from "../assets/walk/walk_02.png";
import frame3 from "../assets/walk/walk_03.png";
import frame4 from "../assets/walk/walk_04.png";
import frame5 from "../assets/walk/walk_05.png";
import frame6 from "../assets/walk/walk_06.png";
import frame7 from "../assets/walk/walk_07.png";
import frame8 from "../assets/walk/walk_08.png";

const frames = [
  frame1,
  frame2,
  frame3,
  frame4,
  frame5,
  frame6,
  frame7,
  frame8,
];

export default function WalkAnimation() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % frames.length);
    }, 80);

    return () => clearInterval(interval);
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