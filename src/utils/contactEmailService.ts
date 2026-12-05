import { PROFILE_DATA } from '../data/portfolioData';

export interface InquiryPayload {
  refId: string;
  submittedAt: string;
  name: string;
  email: string;
  organization: string;
  service: string;
  timeline: string;
  message: string;
}

export type InquiryDeliveryResult =
  | { status: 'accepted' }
  | { status: 'activation-required' | 'unconfirmed'; message: string };

const UNCONFIRMED_MESSAGE = 'The form service did not confirm your submission. Your draft is still here.';

export function generateInquiryRefId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${PROFILE_DATA.monogram}-${String(new Date().getFullYear()).slice(-2)}-${randomDigits}`;
}

export function formatCairoTimestamp(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo',
      timeZoneName: 'short',
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function inquirySubject(payload: InquiryPayload) {
  return `[${PROFILE_DATA.fullName}'s Portfolio] ${payload.service} (${payload.refId})`;
}

export function buildInquiryMailto(payload: InquiryPayload): string {
  const body = [
    `Name: ${payload.name}`,
    `Reply email: ${payload.email}`,
    ...(payload.organization ? [`Organization: ${payload.organization}`] : []),
    `Project scope: ${payload.service}`,
    `Timeline: ${payload.timeline}`,
    '',
    payload.message,
  ].join('\r\n');
  return `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(inquirySubject(payload))}&body=${encodeURIComponent(body)}`;
}

export async function sendPortfolioInquiry(payload: InquiryPayload): Promise<InquiryDeliveryResult> {
  const endpoint = `https://formsubmit.co/ajax/${PROFILE_DATA.email}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: AbortSignal.timeout(18_000),
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: inquirySubject(payload),
        _replyto: payload.email,
        _template: 'box',
        _captcha: 'false',
        _url: new URL('/#contact', window.location.origin).href,
        reference_id: payload.refId,
        submitted_at: payload.submittedAt,
        name: payload.name,
        email: payload.email,
        organization: payload.organization || 'Independent / Not specified',
        project_scope: payload.service,
        target_timeline: payload.timeline,
        message: payload.message,
      }),
    });

    const data = await response.json().catch(() => null);
    const providerMessage = typeof data?.message === 'string' ? data.message : '';
    if (/activat(?:e|ion)|confirm(?:ation)? (?:link|email)|confirm your (?:email|form)/i.test(providerMessage)) {
      return {
        status: 'activation-required',
        message: 'Email forwarding needs activation. You can send this draft directly to Amr.',
      };
    }
    if (response.ok && (data?.success === true || data?.success === 'true')) {
      return { status: 'accepted' };
    }
  } catch {
    // A network error or timeout leaves delivery unconfirmed.
  }

  return { status: 'unconfirmed', message: UNCONFIRMED_MESSAGE };
}
