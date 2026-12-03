import Image, { getImageProps, type ImageProps } from "next/image";
import COPIES from "@/content/imageCopies.json";

/**
 * A case study image. Takes next/image's props, but serves the AVIF copies made by
 * scripts/make-image-copies.mjs (public/images/copies) instead of going through Vercel's image optimizer:
 * a phone gets a small copy, a laptop a medium one, and wherever more than 1920px is needed the original
 * file. Browsers without AVIF get the original. An image with no copies falls back to next/image.
 *
 * `unoptimized` keeps its meaning for layout: such an image is listed at its true widths. The others keep
 * the width labels next/image gives them, so a picture sized by its own width stays the size it was.
 *
 * The <picture> takes no part in the layout (display: contents); globals.css passes the media reveal on
 * to the <img> inside it.
 */
type Entry = { w: number; bytes: number; copies: number[] };

const copy = (src: string, w: number) => `${src.replace("/images/work/", "/images/copies/").replace(/\.\w+$/, "")}-${w}.avif`;

/* The case pages give their column's share of a wide screen from 768px up, but until 1024px the column is
   the full width: tablets need about a third more, or they would pick too small a copy. */
const forTablets = (sizes?: string) =>
  sizes?.replace(/\(min-width: 768px\) ([\d.]+)vw/, (_, n) => `(min-width: 1024px) ${n}vw, (min-width: 768px) ${Math.min(92, Math.round(+n * 1.36))}vw`);

export function CaseImage({ unoptimized, alt, ...props }: ImageProps) {
  const src = props.src as string;
  const e = (COPIES as Record<string, Entry>)[src];
  if (!e) return <Image unoptimized={unoptimized} {...props} alt={alt} />;
  if (!e.copies.length) return <Image {...props} alt={alt} unoptimized />;

  const { props: img } = getImageProps({
    ...props,
    sizes: forTablets(props.sizes),
    alt,
    loader: ({ width }) => {
      const w = width <= 1920 ? e.copies.find((c) => c >= width) ?? (e.copies.at(-1) === e.w ? e.w : undefined) : undefined;
      return w ? copy(src, w) : src;
    },
  });
  const trueWidths = [...e.copies.filter((c) => c < e.w).map((c) => `${copy(src, c)} ${c}w`), `${src} ${e.w}w`].join(", ");
  const { srcSet, sizes, ...rest } = img;
  return (
    <picture className="contents">
      {/* hidden: an empty <source> is a box of its own, and would take a place in a grid or flex row.
          The widest entry may be the original WebP or PNG: every browser that reads AVIF reads those too */}
      <source className="hidden" type="image/avif" srcSet={unoptimized ? trueWidths : srcSet} sizes={sizes} />
      {/* next/image's own props, with the original as the fallback */}
      <img {...rest} src={src} alt={alt} />
    </picture>
  );
}
