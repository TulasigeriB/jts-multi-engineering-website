import { useState } from "react";
import { Camera, ImageOff } from "lucide-react";
import type { ImageAsset } from "../../assets/images";
import { showPhotoSlots } from "../../data/site";

interface PhotoProps {
  image: ImageAsset;
  caption?: string;
  /** "cover" crops to the frame; "contain" shows the whole picture on white (catalogue images). */
  fit?: "cover" | "contain";
  className?: string;
  frameClassName?: string;
  eager?: boolean;
}

/** A real photograph with an honest label when it is the machine maker's catalogue image. */
export function Photo({ image, caption, fit = "cover", className = "", frameClassName = "aspect-[4/3]", eager }: PhotoProps) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-[4px] border border-line ${fit === "contain" ? "bg-white" : "bg-mist"} ${frameClassName}`}>
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-sm text-muted">
            <ImageOff size={22} aria-hidden />
            Image unavailable
          </div>
        ) : (
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full ${fit === "contain" ? "object-contain p-3" : "object-cover"}`}
          />
        )}
        {image.kind === "manufacturer" && (
          <span className="absolute left-2 top-2 rounded-[3px] bg-white/95 px-2 py-0.5 text-[11px] font-medium text-muted shadow-sm">Manufacturer image</span>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

/** Placeholder for a photograph JTS still needs to supply. Hidden when showPhotoSlots is false. */
export function PhotoSlot({ label, className = "", frameClassName = "aspect-[4/3]" }: { label: string; className?: string; frameClassName?: string }) {
  if (!showPhotoSlots) return null;
  return (
    <figure className={className}>
      <div className={`flex flex-col items-center justify-center gap-2 rounded-[4px] border-2 border-dashed border-[#cbd0d6] bg-mist p-6 text-center ${frameClassName}`}>
        <Camera size={24} aria-hidden className="text-muted" />
        <span className="text-sm font-semibold text-ink">Photo to be added</span>
        <span className="max-w-[30ch] text-sm text-muted">{label}</span>
      </div>
    </figure>
  );
}
