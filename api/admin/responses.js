const { sql } = require('@vercel/postgres');
const { isAuthed } = require('./_auth');

module.exports = async (req, res) => {
  if (!isAuthed(req)) {
    res.status(401).json({ error: 'Non authentifié' });
    return;
  }
  try {
    const { rows } = await sql`
      SELECT
        created_at  AS "Date",
        company     AS "Entreprise",
        name        AS "Nom",
        role        AS "Poste",
        email       AS "Email",
        phone       AS "Téléphone",
        support     AS "Contrat support",
        q1          AS "Q1 Cadrage compris",
        q2          AS "Q2 Bénéfice au quotidien",
        q3          AS "Q3 Livraison",
        q4          AS "Q4 Satisfaction support",
        q5          AS "Q5 Facilité signalement",
        q6          AS "Q6 Délais réponse",
        q7          AS "Q7 Recommandation (NPS)",
        q8          AS "Q8 Simplicité globale",
        q9          AS "Q9 Axes amélioration",
        q10         AS "Avis texte libre",
        consent     AS "Consentement témoignage"
      FROM responses
      ORDER BY created_at DESC
    `;
    res.status(200).json({ rows });
  } catch (err) {
    console.error('responses error', err);
    res.status(500).json({ error: 'Erreur serveur (la table "responses" existe-t-elle ? voir sql/schema.sql)' });
  }
};
