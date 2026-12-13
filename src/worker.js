const ROBOTS_TXT = `User-agent: *
Allow: /
Disallow: /sketch
Disallow: /api/

Sitemap: https://milkyartstudio.com/sitemap.xml
`;

const LASTMOD = '2026-12-13';

const STUDENT_IMAGES = [
  'student-01.webp','student-02.webp','student-03.webp','student-04.webp','student-05.webp',
  'student-06.webp','student-07.webp','student-08.webp','student-09.webp','student-10.webp',
  'student-11.webp','student-12.webp','student-13.webp','student-14.webp','student-15.webp',
  'student-17.webp','student-18.webp',
];

const TEACHER_IMAGES = [
  { file: 'bonfire-dance.webp',       caption: 'Soul on Fire — original oil painting by Brooklyn art teacher Milky' },
  { file: 'the-violinist.webp',       caption: 'Free Spirit — original oil painting by Brooklyn art teacher Milky' },
  { file: 'rainbow-purim.webp',       caption: 'Identity — original oil painting by Brooklyn art teacher Milky' },
  { file: 'red-haired-portrait.webp', caption: 'Red Boy — oil portrait by Brooklyn art teacher Milky' },
  { file: 'sepia-self-portrait.webp', caption: 'Old Soul — sepia oil portrait by Brooklyn art teacher Milky' },
  { file: 'winter-figures.webp',      caption: 'Brave — oil painting by Brooklyn art teacher Milky' },
  { file: 'birds-of-mind.webp',       caption: 'Being — oil painting by Brooklyn art teacher Milky' },
  { file: 'purim-girl.webp',          caption: 'Na Nach Child — oil painting by Brooklyn art teacher Milky' },
  { file: 'yellow-boat.webp',         caption: 'Still Water — acrylic painting by Brooklyn art teacher Milky' },
];

const galleryImages = [
  ...STUDENT_IMAGES.map(f => `    <image:image><image:loc>https://milkyartstudio.com/gallery/students/${f}</image:loc><image:caption>Student artwork from .Milky Studio Co art lessons in Brooklyn, NY</image:caption></image:image>`),
  ...TEACHER_IMAGES.map(t => `    <image:image><image:loc>https://milkyartstudio.com/gallery/teacher/${t.file}</image:loc><image:caption>${t.caption}</image:caption></image:image>`),
].join('\n');

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>https://milkyartstudio.com/</loc><lastmod>${LASTMOD}</lastmod><priority>1.0</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://milkyartstudio.com/tracks</loc><lastmod>${LASTMOD}</lastmod><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://milkyartstudio.com/booking</loc><lastmod>${LASTMOD}</lastmod><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://milkyartstudio.com/store</loc><lastmod>${LASTMOD}</lastmod><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://milkyartstudio.com/about</loc><lastmod>${LASTMOD}</lastmod><priority>0.8</priority><changefreq>monthly</changefreq></url>
  <url>
    <loc>https://milkyartstudio.com/gallery</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>0.9</priority>
    <changefreq>weekly</changefreq>
${galleryImages}
  </url>
</urlset>
`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 301 redirect old domain -> new primary domain (preserves SEO)
    if (url.hostname === 'sketchstudios.art' || url.hostname === 'www.sketchstudios.art') {
      const target = 'https://milkyartstudio.com' + url.pathname + url.search;
      return Response.redirect(target, 301);
    }

    // Serve robots.txt and sitemap.xml
    if (url.pathname === '/robots.txt') {
      return new Response(ROBOTS_TXT, { headers: { 'Content-Type': 'text/plain' } });
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(SITEMAP_XML, { headers: { 'Content-Type': 'application/xml' } });
    }

    if (url.pathname === '/api/sketches') {
      const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      };

      if (request.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
      }

      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

      if (request.method === 'GET') {
        let sketches = [];
        try {
          const stored = await env.SKETCH_KV.get('sketches', { type: 'json' });
          if (stored) sketches = stored;
        } catch (e) {
          console.error("Error reading KV:", e);
        }

        const filtered = sketches.filter(s => new Date(s.date) > weekAgo);

        if (filtered.length !== sketches.length) {
          ctx.waitUntil(env.SKETCH_KV.put('sketches', JSON.stringify(filtered)));
        }

        return new Response(JSON.stringify(filtered), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (request.method === 'POST') {
        try {
          const newSketch = await request.json();
          let sketches = await env.SKETCH_KV.get('sketches', { type: 'json' }) || [];
          
          sketches.unshift(newSketch);
          
          if (sketches.length > 50) sketches.length = 50;

          const filtered = sketches.filter(s => new Date(s.date) > weekAgo);

          await env.SKETCH_KV.put('sketches', JSON.stringify(filtered));

          return new Response(JSON.stringify({ success: true }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        } catch (e) {
          return new Response(JSON.stringify({ error: e.message }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
      }
    }

    // Serve static assets
    return env.ASSETS.fetch(request);
  }
};
