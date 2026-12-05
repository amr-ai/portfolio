import { Fragment, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, X } from 'lucide-react';
import mascot from '../assets/images/amr-mascot.png';
import { PROFILE_DATA, PROJECTS } from '../data/portfolioData';
import {
  CHAT_HISTORY_LIMIT,
  CHAT_QUESTION_LIMIT,
  PORTFOLIO_CHAT_PATH,
  type PortfolioChatMessage,
} from '../data/portfolioChat';
import './PortfolioGuide.css';

const questions = [
  'What does Amr build?',
  'Which projects use RAG?',
  'How can I contact Amr?',
];

const portfolioLinks = new Set([
  ...Object.values(PROFILE_DATA.socials),
  ...PROJECTS.flatMap(({ githubUrl, liveUrl }) => liveUrl ? [githubUrl, liveUrl] : [githubUrl]),
]);

function answerContent(text: string) {
  return text.split(/(https:\/\/[^\s<>()]+|[\w.+-]+@[\w.-]+\.[a-z]{2,})/gi).map((part, index) => {
    const target = part.replace(/[.,!?;:،]+$/, '');
    const href = portfolioLinks.has(target)
      ? target
      : target === PROFILE_DATA.email ? `mailto:${target}` : null;
    if (!href) return part;
    return (
      <Fragment key={index}>
        <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">
          {target}
        </a>
        {part.slice(target.length)}
      </Fragment>
    );
  });
}

export function PortfolioGuide({ hidden }: { hidden: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<PortfolioChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const activeRequest = useRef<AbortController | null>(null);
  const id = useId();

  useEffect(() => () => activeRequest.current?.abort(), []);

  useEffect(() => {
    if (open && !hidden) input.current?.focus({ preventScroll: true });
  }, [open, hidden]);

  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [open, hidden, messages, pending, error]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  };

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || text.length > CHAT_QUESTION_LIMIT || activeRequest.current) return;

    const controller = new AbortController();
    activeRequest.current = controller;
    setError('');
    setDraft('');
    setPending(text);
    input.current?.focus({ preventScroll: true });
    const userMessage: PortfolioChatMessage = { role: 'user', text };
    try {
      const response = await fetch(PORTFOLIO_CHAT_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(24_000)]),
        body: JSON.stringify({ messages: [...messages, userMessage].slice(-CHAT_HISTORY_LIMIT) }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || typeof data?.reply !== 'string' || !data.reply.trim()) {
        throw new Error(typeof data?.error === 'string' ? data.error : 'The guide could not reply. Try again.');
      }
      setMessages((history) => [...history, userMessage, { role: 'assistant', text: data.reply }]);
    } catch (failure) {
      if (!controller.signal.aborted) {
        setDraft((current) => current || text);
        setError(failure instanceof Error && failure.name === 'TimeoutError'
          ? 'The reply took too long. Try again.'
          : failure instanceof Error ? failure.message : 'The guide could not reply. Try again.');
      }
    } finally {
      activeRequest.current = null;
      setPending('');
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void ask(draft);
  };

  if (hidden) return null;

  return (
    <aside
      className="portfolio-guide"
      data-open={open}
      aria-label="Portfolio guide"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.stopPropagation();
          close();
        }
      }}
    >
      <button
        ref={launcher}
        type="button"
        className="portfolio-guide-launcher"
        aria-label={open ? 'Close portfolio guide' : 'Talk to Amr’s portfolio guide'}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        onClick={() => open ? close() : setOpen(true)}
      >
        <span className="portfolio-guide-pose">
          <img className="portfolio-guide-mascot" src={mascot} alt="" draggable={false} />
        </span>
        <span className="portfolio-guide-thought" aria-hidden="true">Want to ask about Amr?</span>
      </button>

      {open && (
        <section
          id={`${id}-panel`}
          className="portfolio-guide-panel"
          role="dialog"
          aria-labelledby={`${id}-title`}
          data-lenis-prevent
        >
          <header className="portfolio-guide-header">
            <div>
              <h2 id={`${id}-title`}>Amr’s portfolio guide</h2>
              <p>AI replies by Gemini</p>
            </div>
            <button type="button" className="portfolio-guide-close" onClick={close} aria-label="Close conversation">
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="portfolio-guide-thread" ref={thread} role="log" aria-label="Conversation" aria-live="polite">
            <p className="portfolio-guide-message" data-role="assistant" dir="auto">
              Hey! Ask me about Amr’s projects, skills, or experience.
            </p>
            {!messages.length && !pending && !error && (
              <div className="portfolio-guide-questions" aria-label="Suggested questions">
                {questions.map((question) => (
                  <button key={question} type="button" onClick={() => void ask(question)}>{question}</button>
                ))}
              </div>
            )}
            {messages.map(({ role, text }, index) => (
              <p className="portfolio-guide-message" data-role={role} key={index} dir="auto">
                {role === 'assistant' ? answerContent(text) : text}
              </p>
            ))}
            {pending && (
              <>
                <p className="portfolio-guide-message" data-role="user" dir="auto">{pending}</p>
                <p className="portfolio-guide-message portfolio-guide-thinking" data-role="assistant">Thinking…</p>
              </>
            )}
          </div>

          {error && <p className="portfolio-guide-error" role="alert">{error}</p>}
          <form className="portfolio-guide-form" onSubmit={submit}>
            <label className="sr-only" htmlFor={`${id}-question`}>Your question</label>
            <textarea
              ref={input}
              id={`${id}-question`}
              rows={1}
              dir="auto"
              maxLength={CHAT_QUESTION_LIMIT}
              value={draft}
              placeholder="Ask about Amr…"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                event.stopPropagation();
                if (event.key === 'Escape') close();
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  void ask(draft);
                }
              }}
            />
            <button type="submit" disabled={!draft.trim() || Boolean(pending)} aria-label="Send message">
              <ArrowUp size={19} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </aside>
  );
}
