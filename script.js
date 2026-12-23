let h=0;const $=i=>document.getElementById(i);
function show(t){$('h').textContent=h+' h';$('m').textContent=t}
$('give').onclick=()=>{if(h<200){h++;show('Heure créditée, après validation des deux personnes.')}else show('Plafond annuel de 200 heures atteint.')};
$('get').onclick=()=>{if(h){h--;show('Un bénévole certifié vient vous aider.')}else show('Compte vide : créditez d’abord une heure.')};
$('f').onsubmit=e=>{e.preventDefault();$('ok').textContent='Démonstration réussie. Aucune donnée n’a été envoyée.'};
