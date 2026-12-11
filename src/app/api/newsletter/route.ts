/**
 * Newsletter signup. Set NEWSLETTER_WEBHOOK_URL to forward signups to your
 * email tool (Klaviyo / Mailchimp / Zapier / Make webhook, etc.).
 */
export async function POST(request: Request) {
  const { email } = (await request.json().catch(() => ({}))) as { email?: unknown };
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "website-footer", subscribedAt: new Date().toISOString() }),
    }).catch(() => null);
    if (!res?.ok) return Response.json({ error: "Signup failed." }, { status: 502 });
  } else {
    console.warn("NEWSLETTER_WEBHOOK_URL not set — signup not stored:", email);
  }
  return Response.json({ ok: true });
}
