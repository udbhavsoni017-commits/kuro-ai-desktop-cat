import IdleAnimation from "./IdleAnimation";
import WalkAnimation from "./WalkAnimation";

interface SpriteProps {
  onMouseDown: () => void;
}

export default function Sprite({ onMouseDown }: SpriteProps) {
  return (
    <div onMouseDown={onMouseDown}>
      <WalkAnimation />
    </div>
  );
}