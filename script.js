{
/* =====================================================
   À PERSONNALISER : tout le site se met à jour d'ici
   ===================================================== */
const CONFIG = {
  nom: "",        // nom de l'entreprise
  tel: "",        // ex. "+243 900 000 000" (appel et WhatsApp)
  email: "",
  adresse: "",
  chiffres: [     // laisser "" tant que l'information n'est pas confirmée
    ["award", "Années d'expérience", ""],
    ["users", "Clients accompagnés", ""],
    ["wrench", "Machines réparées", ""],
    ["clock", "Horaires d'urgence", ""]
  ],
  avis: []        // de vrais avis seulement : { texte: "...", auteur: "...", role: "..." }
};
const VIDE = { nom: "Nom de l'entreprise", tel: "Numéro à compléter", email: "Email à compléter", adresse: "Adresse à compléter" };
const SERVICES = [
  ["groupe", "zap", "Groupes électrogènes", "Vidange, injection, alternateur."],
  ["moteur", "cog", "Moteurs", "Diesel et essence, de la révision à la remise en état."],
  ["engin", "truck", "Engins de chantier", "Moteur, hydraulique, transmission."],
  ["usine", "factory", "Machines industrielles", "Presses, convoyeurs, machines-outils."],
  ["pompe", "gauge", "Pompes et compresseurs", "Étanchéité, pression et débit."],
  ["elec", "plug", "Moteurs électriques", "Bobinage, démarreurs, armoires."]
];

const $ = id => document.getElementById(id);
const all = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const ico = n => `<i><svg aria-hidden="true"><use href="#i-${n}"/></svg></i>`;
const tel = CONFIG.tel.replace(/[^\d+]/g, "");

/* Coordonnées */
all("[data-c]").forEach(e => e.textContent = CONFIG[e.dataset.c] || VIDE[e.dataset.c]);
if (tel) all("[data-tel]").forEach(e => e.href = "tel:" + tel);
if (CONFIG.nom) document.title = CONFIG.nom + " | Maintenance moteurs et machines";
$("an").textContent = new Date().getFullYear();

/* Services */
$("sv").innerHTML = SERVICES.map(([id, i, t, d]) => `<a href="#contact" data-m="${t}"><div>${ico(i)}<h3>${t}</h3><p>${d}</p><span>Demander <svg aria-hidden="true"><use href="#i-arrow-right"/></svg></span></div><img src="images/${id}.jpg" alt="" loading="lazy"></a>`).join("");
$("fs").innerHTML = SERVICES.map(s => `<li><a href="#services">${s[2]}</a></li>`).join("");
$("mac").innerHTML = [...SERVICES.map(s => s[2]), "Contrat d'entretien", "Autre machine"].map(t => `<option>${t}</option>`).join("");

/* Chiffres et avis */
$("ch").innerHTML = CONFIG.chiffres.map(([i, l, v]) => `<div>${ico(i)}<dd>${v ? esc(v) : '<span class="vide">À compléter</span>'}</dd><dt>${esc(l)}</dt></div>`).join("");
$("av").innerHTML = (CONFIG.avis.length ? CONFIG.avis : [1, 2, 3].map(() => null)).map(a => `<article><p>${a ? "« " + esc(a.texte) + " »" : '<span class="vide">Avis à compléter</span><br>Emplacement réservé au témoignage d\'un vrai client.'}</p><footer>${ico("user")}<span><b>${a ? esc(a.auteur) : "Nom du client"}</b><small>${a ? esc(a.role) : "Activité ou ville"}</small></span></footer></article>`).join("");
{
  const av = $("av"), pas = d => av.scrollBy({ left: d * (av.firstElementChild.offsetWidth + 24), behavior: "smooth" });
  $("pv").addEventListener("click", () => pas(-1)); $("nx").addEventListener("click", () => pas(1));
  const taille = new ResizeObserver(() => { $("pv").hidden = $("nx").hidden = av.scrollWidth <= av.clientWidth + 2; }); taille.observe(av);
}

/* Menu */
const menu = o => { $("nav").classList.toggle("ouv", o); $("menu").setAttribute("aria-expanded", o); $("menu").setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu"); };
$("menu").addEventListener("click", () => menu(!$("nav").classList.contains("ouv")));
$("nav").addEventListener("click", () => menu(false));
addEventListener("keydown", e => e.key === "Escape" && menu(false));
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) all("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50%" });
all("main section").forEach(s => s.id !== "cta" && vue.observe(s));

/* Demande de devis */
const champs = ["nom", "num", "mac", "msg"];
const garder = () => { try { sessionStorage.setItem("devis", JSON.stringify([...champs.map(i => $(i).value), $("urg").checked])); } catch {} };
try { const d = JSON.parse(sessionStorage.getItem("devis")); if (d) { champs.forEach((c, i) => { if (d[i]) $(c).value = d[i]; }); $("urg").checked = d[4]; } } catch {}
all("[data-m]").forEach(a => a.addEventListener("click", () => { $("mac").value = a.dataset.m; garder(); }));
$("f").addEventListener("input", () => { garder(); $("res").hidden = true; });
$("f").addEventListener("submit", e => {
  e.preventDefault();
  const t = `Bonjour, je souhaite un devis.\nNom : ${$("nom").value}\nTéléphone : ${$("num").value}\nÉquipement : ${$("mac").value}\nProblème : ${$("msg").value}${$("urg").checked ? "\nUrgent : machine à l'arrêt" : ""}`;
  $("txt").textContent = t; $("cp").textContent = "Copier le message"; $("res").hidden = false; $("res").focus();
  if (tel) { $("wa").hidden = false; $("wa").href = "https://wa.me/" + tel.replace("+", "") + "?text=" + encodeURIComponent(t); }
});
$("cp").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("txt").textContent); $("cp").textContent = "Message copié"; } catch { getSelection().selectAllChildren($("txt")); $("cp").textContent = "Texte sélectionné, copiez-le"; } });
}
