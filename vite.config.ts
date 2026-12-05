import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { Readable } from 'node:stream';
import { defineConfig, loadEnv, type Connect } from 'vite';
import { createPortfolioChat } from './server/portfolioChat.ts';
import { PORTFOLIO_CHAT_PATH } from './src/data/portfolioChat.ts';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'GEMINI_');
  const chat = createPortfolioChat({ apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL });

  const mountPortfolioChat = ({ middlewares }: { middlewares: Connect.Server }) => {
    middlewares.use(async (req, res, next) => {
      if (req.url?.split('?')[0] !== PORTFOLIO_CHAT_PATH) {
        next();
        return;
      }
      const method = req.method ?? 'GET';
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
      }
      const abort = new AbortController();
      res.once('close', () => {
        if (!res.writableFinished) abort.abort();
      });
      const init: RequestInit & { duplex?: 'half' } = { method, headers, signal: abort.signal };
      if (method === 'POST') {
        // Node and DOM typings describe the same web stream with different BYOB types.
        init.body = Readable.toWeb(req) as unknown as ReadableStream<Uint8Array>;
        init.duplex = 'half';
      }
      try {
        const request = new Request(`http://localhost${PORTFOLIO_CHAT_PATH}`, init);
        const response = await chat(request, req.socket.remoteAddress ?? 'local');
        res.writeHead(response.status, Object.fromEntries(response.headers));
        res.end(await response.text());
      } catch (error) {
        next(error);
      }
    });
  };

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-chat',
        configureServer: mountPortfolioChat,
        configurePreviewServer: mountPortfolioChat,
      },
    ],
    resolve: {
      alias: {
        '@': import.meta.dirname,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
