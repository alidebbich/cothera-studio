// @vitest-environment node
import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const gmailSendMail = vi.fn();
  const gmailClose = vi.fn();
  return {
    createContactMessage: vi.fn(),
    recordSubmission: vi.fn(),
    sendEmail: vi.fn(),
    sameOrigin: vi.fn(),
    gmailSendMail,
    gmailClose,
    createTransport: vi.fn(() => ({ sendMail: gmailSendMail, close: gmailClose })),
  };
});

vi.mock('server-only', () => ({}));
vi.mock('@/lib/db', () => ({
  prisma: { contactMessage: { create: mocks.createContactMessage } },
}));
vi.mock('nodemailer', () => ({ createTransport: mocks.createTransport }));
vi.mock('@/lib/email/send', () => ({ sendEmail: mocks.sendEmail }));
vi.mock('@/lib/email/submissions', () => ({ recordSubmission: mocks.recordSubmission }));
vi.mock('@/lib/same-origin', () => ({ sameOrigin: mocks.sameOrigin }));

beforeEach(() => {
  vi.stubEnv('GMAIL_SMTP_USER', '');
  vi.stubEnv('GMAIL_APP_PASSWORD', '');
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  vi.resetModules();
});

function request(): Request {
  return new Request('https://cothera.example/api/contact', {
    method: 'POST',
    headers: {
      origin: 'https://cothera.example',
      'content-type': 'application/json',
      'x-real-ip': randomUUID(),
    },
    body: JSON.stringify({
      name: 'Test visitor',
      email: 'visitor@example.com',
      projectType: 'website',
      budgetRange: '+216 24 111 222',
      message: 'I would like to discuss a new website project.',
    }),
  });
}

async function postContact() {
  const { POST } = await import('@/app/api/contact/route');
  return POST(request());
}

describe('POST /api/contact', () => {
  it('sends through configured Gmail SMTP before Resend and sets reply-to', async () => {
    vi.stubEnv('GMAIL_SMTP_USER', 'cotherastudio@gmail.com');
    vi.stubEnv('GMAIL_APP_PASSWORD', ' test app password ');
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-gmail' });
    mocks.gmailSendMail.mockResolvedValue({ messageId: 'gmail-message' });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const response = await postContact();

    expect(response.status).toBe(201);
    expect(mocks.createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: 'cotherastudio@gmail.com',
          pass: 'testapppassword',
        },
      }),
    );
    expect(mocks.gmailSendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: { name: 'Cothéra Studio', address: 'cotherastudio@gmail.com' },
        to: 'cotherastudio@gmail.com',
        replyTo: 'visitor@example.com',
      }),
    );
    const emailHtml = String(mocks.gmailSendMail.mock.calls[0]?.[0].html);
    expect(emailHtml).toContain('COTHÉRA');
    expect(emailHtml).toContain('background-color:#090d12');
    expect(emailHtml).toContain('background-color:#c8985e');
    expect(emailHtml).toContain('Test visitor</td>');
    expect(emailHtml).toContain('Site web</td>');
    expect(emailHtml).toContain('+216 24 111 222</td>');
    expect(emailHtml).toContain('>Message</div>');
    expect(emailHtml).toContain('Répondre au client');
    const emailText = String(mocks.gmailSendMail.mock.calls[0]?.[0].text);
    expect(emailText).toContain('COTHÉRA STUDIO · TUNISIE');
    expect(emailText).toContain('Type de projet : Site web');
    expect(emailText).toContain('Message :\nI would like to discuss a new website project.');
    expect(mocks.gmailClose).toHaveBeenCalledOnce();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not fall back to Resend when configured Gmail SMTP delivery fails', async () => {
    vi.stubEnv('GMAIL_SMTP_USER', 'cotherastudio@gmail.com');
    vi.stubEnv('GMAIL_APP_PASSWORD', 'test-app-password');
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-gmail-failure' });
    mocks.gmailSendMail.mockRejectedValue(new Error('SMTP authentication failed'));
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const response = await postContact();

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'email_delivery_failed' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects partial Gmail SMTP configuration instead of using another provider', async () => {
    vi.stubEnv('GMAIL_SMTP_USER', 'cotherastudio@gmail.com');
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-gmail-misconfigured' });
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const response = await postContact();

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: 'email_delivery_not_configured' });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(mocks.gmailSendMail).not.toHaveBeenCalled();
  });

  it('still sends the inquiry when database persistence is unavailable', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockRejectedValue(new Error('database unavailable'));
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 202 }));
    vi.stubGlobal('fetch', fetchMock);

    const response = await postContact();

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
    const resendRequest = fetchMock.mock.calls[0]?.[1];
    expect(JSON.parse(String(resendRequest?.body))).toMatchObject({
      to: ['cotherastudio@gmail.com'],
      reply_to: 'visitor@example.com',
    });
  });

  it('returns a configuration error instead of claiming an email was sent', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-1' });

    const response = await postContact();

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: 'email_delivery_not_configured' });
    expect(mocks.createContactMessage).not.toHaveBeenCalled();
  });

  it('returns a delivery error when the configured provider rejects the message', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-resend-key');
    vi.stubEnv('POLSIA_API_KEY', '');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', '');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-2' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

    const response = await postContact();

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'email_delivery_failed' });
  });

  it('treats a suppressed Polsia proxy message as a delivery failure', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('POLSIA_API_KEY', 'test-polsia-key');
    vi.stubEnv('POLSIA_EMAIL_PROXY_URL', 'https://mail-proxy.example/send');
    vi.stubEnv('CONTACT_RECIPIENT_EMAIL', '');
    mocks.sameOrigin.mockReturnValue(true);
    mocks.createContactMessage.mockResolvedValue({ id: 'saved-3' });
    mocks.recordSubmission.mockResolvedValue(undefined);
    mocks.sendEmail.mockResolvedValue({ id: '' });

    const response = await postContact();

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: 'email_delivery_failed' });
  });
});
