export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/m/")) return env.ASSETS.fetch(request);
    const slug = decodeURIComponent(url.pathname.slice(3)).replace(/[^a-zA-Z0-9_-]/g, "");
    if (!slug) return new Response("Movie not found", { status: 404 });
    const api = new URL("https://vcjpwanvlodfhjnrfpdn.supabase.co/rest/v1/movie_videos");
    api.search = new URLSearchParams({ select: "title,description,thumbnail_url,slug,is_published", slug: "eq." + slug, is_published: "eq.true", limit: "1" }).toString();
    const result = await fetch(api, { headers: { apikey: "sb_publishable_l7u_noZMdRT3rkBJEMzyzw_SwCSww1V" } });
    if (!result.ok) return new Response("Movie not found", { status: 404 });
    const rows = await result.json();
    const movie = rows && rows[0];
    if (!movie) return new Response("Movie not found", { status: 404 });
    const esc = v => String(v || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const title = esc(movie.title) + " | Movie Lick";
    const description = esc((movie.description || "Watch this exclusive video on Movie Lick.").slice(0, 190));
    const image = esc(movie.thumbnail_url || "");
    const destination = "https://movie-lick.pages.dev/?movie=" + encodeURIComponent(movie.slug);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><meta property="og:type" content="website"><meta property="og:site_name" content="Movie Lick"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${image}"><meta property="og:url" content="https://movie-lick.pages.dev/m/${encodeURIComponent(movie.slug)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${image}"><meta http-equiv="refresh" content="0;url=${destination}"><script>location.replace(${JSON.stringify(destination)})</script></head><body><a href="${destination}">Open ${esc(movie.title)}</a></body></html>`;
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" } });
  }
};