# Amr Mohamed Khalafalla Portfolio

English-language portfolio for Amr Mohamed Khalafalla, an AI engineer working on generative AI, agentic systems, and machine learning. It presents selected projects, technical skills, training, education, and certifications.

## Local development

Use Node.js 22.12 or newer. Node.js 24 is recommended.

```sh
bun install --frozen-lockfile
npm run dev
```

If Bun is unavailable, use `npx --yes bun@1.4.5 install --frozen-lockfile`. Open `http://localhost:3000`. The app starts without an environment file.

### Portfolio guide

Set `GEMINI_API_KEY` in an ignored `.env.local` file and restart Vite to enable the guide. The key stays on the server. The default model is Gemini 3.1 Flash-Lite. Set `GEMINI_MODEL` to use another supported Gemini model.

On Vercel, set the same variables in the project environment. The app uses the function in `api/portfolio-chat.ts`. When hosting the static build elsewhere, serve an equivalent handler at `/api/portfolio-chat`.

```sh
npm run lint
npm run build
npm run preview
```

## Portfolio content

Profile information, projects, skills, training, language proficiency, and certifications are in `src/data/portfolioData.ts`. Add project screenshots to the related project image fields. Certificate images and verification links can be added to each certification. The event gallery and endorsements appear when their data arrays contain entries.

The Resume modal previews, downloads, and opens the supplied PDF at `public/assets/resume/Amr_Khalafalla.pdf`. Replace that file when you have an updated CV.

The interactive site design and original template are by [Jervin Paul C. Romualdo](https://github.com/yashiro-nyx).
