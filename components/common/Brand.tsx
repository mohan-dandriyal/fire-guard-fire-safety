import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

type BrandProps = ComponentPropsWithoutRef<"a"> & {
  src: string;
  alt: string;
  sizes?: string;
  imageClassName?: string;
};

export default function Brand({
  src,
  alt,
  sizes = "(min-width: 768px) 200px, 144px",
  imageClassName = "w-36 md:w-50",
  className,
  ...linkProps
}: BrandProps) {
  return (
    <a {...linkProps} className={`inline-flex min-h-10 items-center ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        width={2172}
        height={724}
        sizes={sizes}
        className={`h-auto min-h-12 object-contain ${imageClassName}`}
      />
    </a>
  );
}
