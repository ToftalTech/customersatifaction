const crypto = require('crypto');

function parseCookies(header) {
  const out = {};
  (header || '').split(';').forEach((part) => {
    const i = part.indexOf('=');
    if (i > -1) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

function makeToken(secret) {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12h
  const h = crypto.createHmac('sha256', secret).update(String(exp)).digest('hex');
  return `${exp}.${h}`;
}

function verifyToken(token, secret) {
  try {
    const [expStr, h] = (token || '').split('.');
    if (!expStr || !h) return false;
    const exp = Number(expStr);
    if (!exp || exp < Date.now()) return false;
    const expected = crypto.createHmac('sha256', secret).update(expStr).digest('hex');
    const a = Buffer.from(h);
    const b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

function isAuthed(req) {
  if (!process.env.ADMIN_SECRET) return false;
  const cookies = parseCookies(req.headers.cookie);
  return verifyToken(cookies.admin_session, process.env.ADMIN_SECRET);
}

module.exports = { makeToken, isAuthed };
