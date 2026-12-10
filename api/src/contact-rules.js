const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { from: 254, subject: 60, message: 500 };

function validate(body) {
    if (!body || typeof body !== 'object') return { error: 'Invalid request.' };

    const from = typeof body.from === 'string' ? body.from.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!EMAIL_PATTERN.test(from) || from.length > LIMITS.from) return { error: 'A valid email address is required.' };
    if (!subject || subject.length > LIMITS.subject) return { error: `Subject must be 1-${LIMITS.subject} characters.` };
    if (!message || message.length > LIMITS.message) return { error: `Message must be 1-${LIMITS.message} characters.` };

    return { from, subject, message };
}

// shortcut: per-instance memory, so the cap is per Functions instance and resets on cold start; move to a shared store or Front Door if abuse gets past it
const RATE = { max: 5, windowMs: 60 * 60 * 1000 };
const sends = new Map();

function overLimit(ip, now = Date.now()) {
    if (sends.size > 10000) sends.clear(); // keeps memory bounded under a flood of distinct IPs
    const recent = (sends.get(ip) || []).filter((t) => now - t < RATE.windowMs);
    if (recent.length >= RATE.max) {
        sends.set(ip, recent);
        return true;
    }
    recent.push(now);
    sends.set(ip, recent);
    return false;
}

module.exports = { validate, overLimit, RATE };
