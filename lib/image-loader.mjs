// next/image loader: local images are resized once at build (scripts/resize-photos.mjs) into
// public/w/, since Vercel's own resizer is metered. Cloudinary URLs are resized by Cloudinary.
// Any other src goes out unchanged.

/** Folders in public/ whose raster images are resized. Only the logos go through next/image. */
export const DIRS = ["logo"];
/** Source extensions; every copy is written as .webp. */
export const EXTS = ["png", "jpg", "jpeg", "webp", "avif"];
/** Widths made for each image; also next.config's deviceSizes. */
export const WIDTHS = [384, 768, 1280, 1920];

const LOCAL = new RegExp(`^/((?:${DIRS.join("|")})/[^/]+)\\.(?:${EXTS.join("|")})$`, "i");
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

export default function loader({ src, width }) {
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS.at(-1);
  const m = LOCAL.exec(src);
  if (m) return `/w/${m[1]}-${w}.webp`;
  const c = CLOUDINARY.exec(src);
  if (c) return `${c[1]}w_${width},q_auto,f_auto/${c[2]}`;
  return src;
}
