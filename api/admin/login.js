const { makeToken } = require('./_auth');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Méthode non autorisée' });
    return;
  }
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SECRET) {
    res.status(500).json({ error: 'Variables ADMIN_PASSWORD / ADMIN_SECRET manquantes sur le serveur' });
    return;
  }

  const { password } = req.body || {};
  if (password !== process.env.ADMIN_PASSWORD) {
    res.status(401).json({ error: 'Mot de passe incorrect' });
    return;
  }

  const token = makeToken(process.env.ADMIN_SECRET);
  res.setHeader(
    'Set-Cookie',
    `admin_session=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200`
  );
  res.status(200).json({ ok: true });
};
