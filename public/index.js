// Moteur simplifié : on simule Llama-3 via prompt template
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const dossier = `
RÉSUMÉ EXÉCUTIF
Projet : ${data.nom}
Budget demandé : ${data.budget} €
Objectif : Améliorer les conditions de travail des jeunes entrepreneurs.

BUSINESS MODEL
Revenus : ventes de produits + services
Coûts : matériaux, marketing
Bénéfice attendu : 25 % du CA dès l'année 1

PLAN FINANCIER 3 ANS
Année 1 : ${Math.round(data.budget * 0.25)} € bénéfice
Année 2 : ${Math.round(data.budget * 0.40)} € bénéfice
Année 3 : ${Math.round(data.budget * 0.60)} € bénéfice
  `.trim();
  document.getElementById('output').textContent = dossier;
});