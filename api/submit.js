const { sql } = require('@vercel/postgres');

function str(v) {
  return v === undefined || v === null ? null : String(v).slice(0, 4000);
}
function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Méthode non autorisée' });
    return;
  }

  try {
    const data = req.body || {};
    const ident = data.ident || {};

    if (!(ident.company || '').trim() || !(ident.name || '').trim() || !(ident.email || '').trim()) {
      res.status(400).json({ error: 'Champs obligatoires manquants (entreprise, nom, e-mail)' });
      return;
    }

    await sql`
      INSERT INTO responses (
        client_id, company, name, role, email, phone,
        support, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, consent
      ) VALUES (
        ${str(data.client)}, ${str(ident.company)}, ${str(ident.name)}, ${str(ident.role)},
        ${str(ident.email)}, ${str(ident.phone)}, ${str(data.support)},
        ${num(data.q1)}, ${num(data.q2)}, ${str(data.q3)}, ${num(data.q4)}, ${num(data.q5)},
        ${str(data.q6)}, ${num(data.q7)}, ${num(data.q8)}, ${str(data.q9)}, ${str(data.q10)},
        ${!!data.consent}
      )
    `;

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('submit error', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
