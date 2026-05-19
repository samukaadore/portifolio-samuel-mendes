import ImageWithFallback from "@/components/ImageWithFallback";

type BentoCardBackgroundProps = {
  src: string;
  alt: string;
  sizes?: string;
  opacity?: "light" | "medium" | "heavy";
};

const opacityClass = {
  light: "opacity-25",
  medium: "opacity-35",
  heavy: "opacity-40",
} as const;

export default function BentoCardBackground({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 33vw",
  opacity = "medium",
}: BentoCardBackgroundProps) {
  return (
    <>
      <div className="absolute inset-0">
        <ImageWithFallback
          src={src}
          alt={alt}
          sizes={sizes}
          imageClassName={`${opacityClass[opacity]} transition-transform duration-700 group-hover:scale-105`}
          fallbackClassName="bg-gradient-to-br from-primary/20 to-secondary/10"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-surface/20" />
    </>
  );
}
