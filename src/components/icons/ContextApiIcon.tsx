import { Share2 } from "lucide-react";

type ContextApiIconProps = {
  size?: number;
  color?: string;
};

export default function ContextApiIcon({
  size = 36,
  color = "#61DAFB",
}: ContextApiIconProps) {
  return <Share2 size={size} color={color} strokeWidth={1.75} aria-hidden />;
}
