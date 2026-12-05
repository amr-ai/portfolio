export const PORTFOLIO_CHAT_PATH = '/api/portfolio-chat';
export const CHAT_HISTORY_LIMIT = 9;
export const CHAT_QUESTION_LIMIT = 700;
export const CHAT_REPLY_LIMIT = 2400;

export interface PortfolioChatMessage {
  role: 'user' | 'assistant';
  text: string;
}
