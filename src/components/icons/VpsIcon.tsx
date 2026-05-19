import { Server } from "lucide-react";

type VpsIconProps = {
  size?: number;
  color?: string;
};

export default function VpsIcon({ size = 36, color = "#89ceff" }: VpsIconProps) {
  return <Server size={size} color={color} strokeWidth={1.75} aria-hidden />;
}
