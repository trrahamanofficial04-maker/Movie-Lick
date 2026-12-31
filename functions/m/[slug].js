export async function onRequestGet({ params }) {
  const slug = String(params.slug || "").trim();
  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
  if (!safeSlug) return new Response("Movie not found", { status: 404 });
  const base = "https://vcjpwanvlodfhjnrfpdn.supabase.co";
  const key = "sb_publishable_l7u_noZMdRT3rkBJEMzyzw_SwCSww1V";
  const query = new URLSearchParams({
    select: "title,description,thumbnail_url,slug,is_published",
    slug: "eq." + safeSlug,
    is_published: "eq.true",
    limit: "1"
  });
  const response = await fetch(base + "/rest/v1/movie_videos?" + query.toString(), {
    headers: { apikey: key }
  });
  if (!response.ok) return new Response("Movie not found", { status: 404 });
  const rows = await response.json();
  const movie = rows && rows[0];
  if (!movie) return new Response("Movie not found", { status: 404 });
  const esc = (v) => String(v || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const title = esc(movie.title) + " | Movie Lick";
  const description = esc((movie.description || "Watch this exclusive video on Movie Lick.").slice(0, 190));
  const image = esc(movie.thumbnail_url || "");
  const destination = "https://movie-lick.pages.dev/?movie=" + encodeURIComponent(movie.slug);
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><meta property="og:type" content="website"><meta property="og:site_name" content="Movie Lick"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${image}"><meta property="og:url" content="https://movie-lick.pages.dev/m/${encodeURIComponent(movie.slug)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${image}"><meta http-equiv="refresh" content="0;url=${destination}"><script>location.replace(${JSON.stringify(destination)})</script></head><body><a href="${destination}">Open ${esc(movie.title)}</a></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" } });
}
