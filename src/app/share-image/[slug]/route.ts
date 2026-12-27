import sharp from "sharp";
import { getPost, site } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Build a universally supported social preview from the article’s own cover.
// Only known article records are accepted; this is not an arbitrary image proxy.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post?.image) return new Response("Not found", { status: 404 });

  const source = new URL(post.image, site.url);
  if (source.protocol !== "https:" || ![new URL(site.url).hostname, "i.ytimg.com"].includes(source.hostname)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    const response = await fetch(source, { cache: "no-store", signal: AbortSignal.timeout(9000) });
    if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) throw new Error("Cover unavailable");
    const input = Buffer.from(await response.arrayBuffer());
    const image = sharp(input).rotate();
    const metadata = await image.metadata();
    const ratio = (metadata.width ?? 1200) / (metadata.height ?? 630);
    let output: Buffer;

    if (source.hostname === "i.ytimg.com" || ratio >= 1.55) {
      // Video thumbnails have a designed 16:9 composition; crop only the
      // narrow edges (or the black letterboxing of older YouTube thumbnails).
      output = await sharp(input).rotate().resize(1200, 630, { fit: "cover", position: "centre" })
        .jpeg({ quality: 88, mozjpeg: true }).toBuffer();
    } else {
      // Keep square and portrait photographs/artwork in frame. A subdued
      // extension of the same photo fills the surrounding landscape space.
      const background = await sharp(input).rotate().resize(1200, 630, { fit: "cover" })
        .blur(24).modulate({ brightness: 0.62, saturation: 0.85 }).toBuffer();
      const foreground = await sharp(input).rotate().resize(1200, 630, { fit: "inside" })
        .toBuffer();
      output = await sharp(background).composite([{ input: foreground, gravity: "centre" }])
        .jpeg({ quality: 88, mozjpeg: true }).toBuffer();
    }

    return new Response(new Uint8Array(output), {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    });
  } catch {
    // Prefer the original article cover to a generic logo if processing fails.
    return new Response(null, { status: 302, headers: { Location: source.href, "Cache-Control": "no-store" } });
  }
}
