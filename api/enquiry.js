// Home of Glory enquiry endpoint: validates, issues a reference, and
// forwards by email when RESEND_API_KEY is configured. Without it, the
// client completes the enquiry over WhatsApp, so nothing is lost.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ ok: true, service: 'Home of Glory (HOGA) enquiry API' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  const clean = (v, n) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, n);
  const name = clean(body.name, 120), phone = clean(body.phone, 40),
        email = clean(body.email, 160), interest = clean(body.interest, 80),
        message = clean(body.message, 2000);
  if (!name || !phone || !interest || !body.consent)
    return res.status(400).json({ error: 'Name, phone, interest and consent are required.' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (phone.replace(/\D/g, '').length < 7)
    return res.status(400).json({ error: 'Please enter a valid phone number.' });
  const reference = 'HOGA-' + new Date().getFullYear() + '-' +
    Math.random().toString(36).slice(2, 8).toUpperCase();
  let emailed = false;
  if (process.env.RESEND_API_KEY) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM || 'Home of Glory Website <onboarding@resend.dev>',
          to: ['homeofgloryalone@gmail.com'],
          reply_to: email || undefined,
          subject: `Website enquiry ${reference}: ${interest} — ${name}`,
          text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email || '-'}\nInterest: ${interest}\n\n${message}\n\nReference: ${reference}`
        })
      });
      emailed = r.ok;
    } catch { emailed = false; }
  }
  return res.status(200).json({ ok: true, reference, emailed,
    next: 'WhatsApp handover to +254 718 464 449' });
};
