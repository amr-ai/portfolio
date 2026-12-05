import { createPortfolioChat } from '../server/portfolioChat.ts';

const chat = createPortfolioChat({
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL,
});

export default {
  fetch(request: Request) {
    const visitor = request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'hosted';
    return chat(request, visitor);
  },
};
