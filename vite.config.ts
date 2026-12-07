import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

const SITE_URL = 'https://radar.rayomedia.com.au';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(): string {
  const eventsPath = path.resolve(__dirname, 'src/data/events.json');
  const raw = fs.readFileSync(eventsPath, 'utf-8');
  const events = (JSON.parse(raw) as Array<{ id: string; startDate: string; featured?: boolean }>)
    .slice()
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const lastmod = new Date().toISOString().slice(0, 10);

  const urls = [
    {
      loc: `${SITE_URL}/`,
      lastmod,
      changefreq: 'daily',
      priority: '1.0',
    },
    ...events.map((event) => ({
      loc: `${SITE_URL}/?event=${encodeURIComponent(event.id)}`,
      lastmod,
      changefreq: 'weekly',
      priority: event.featured ? '0.9' : '0.8',
    })),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) =>
      [
        '  <url>',
        `    <loc>${escapeXml(u.loc)}</loc>`,
        `    <lastmod>${u.lastmod}</lastmod>`,
        `    <changefreq>${u.changefreq}</changefreq>`,
        `    <priority>${u.priority}</priority>`,
        '  </url>',
      ].join('\n')
    ),
    '</urlset>',
    '',
  ].join('\n');
}

function dynamicSitemapPlugin(): Plugin {
  return {
    name: 'dynamic-sitemap-generator',
    buildStart() {
      const publicDir = path.resolve(__dirname, 'public');
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }
      const xml = buildSitemapXml();
      fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf-8');
    },
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        const xml = buildSitemapXml();
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.end(xml);
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), dynamicSitemapPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
        react: path.resolve(__dirname, 'node_modules/react'),
        'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'motion/react', 'lucide-react', 'html-to-image'],
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      emptyOutDir: true,
      sourcemap: false,
      minify: 'esbuild',
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
