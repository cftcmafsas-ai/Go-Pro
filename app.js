(function(){
 "use strict";
 function setup(){
  var access=document.getElementById("acces");
  if(access){
   access.innerHTML='<h2>Votre espace GoPro</h2><p class="sub">GoPro fait partie de Univers. Votre connexion centrale est utilisée automatiquement.</p><div class="box bp-access-card"><p>Ouvrez directement les outils GoPro depuis le Centre de pilotage Univers. Aucune connexion supplémentaire n’est nécessaire.</p></div>';
  }
  var hero=document.getElementById("accueil");
  if(hero)hero.querySelectorAll('a[href="#acces"]').forEach(function(a){a.href="#app";a.textContent="Accéder à mon espace GoPro";});
  var app=document.getElementById("app");
  if(app){
   var heading=app.querySelector("h2");if(heading)heading.textContent="GoPro · votre espace professionnel";
   var note=app.querySelector(".box > p.sub");
   if(note)note.textContent="Votre session Univers est déjà utilisée pour ouvrir cet espace.";
  }
  var toggle=document.getElementById("account-toggle");
  var modal=document.getElementById("account-modal");
  var card=modal&&modal.querySelector(".modal-card");
  if(toggle){toggle.setAttribute("aria-label","Informations sur mon espace GoPro");toggle.setAttribute("aria-controls","account-modal");}
  if(card){
   var close=card.querySelector("[data-close-account]");
   var title=document.createElement("h2");title.id="bp-espace-title";title.textContent="Mon espace GoPro";
   var intro=document.createElement("p");intro.textContent="GoPro est intégré à Univers et utilise automatiquement votre session centrale.";
   var help=document.createElement("p");help.textContent="Ouvrez les outils directement depuis le Centre de pilotage. Aucun compte GoPro séparé n’est nécessaire.";
   card.replaceChildren();if(close)card.append(close);card.append(title,intro,help);
   card.setAttribute("aria-labelledby",title.id);
   if(toggle)toggle.addEventListener("click",function(){if(modal.classList.contains("open"))title.focus();});
   modal.querySelectorAll("[data-close-account]").forEach(function(b){b.addEventListener("click",function(){toggle&&toggle.focus();});});
  }
  var style=document.createElement("style");style.id="gopro-gestion-portal";
  style.textContent=".bp-access-card{text-align:center}.modal-card #bp-espace-title{padding-right:32px}.modal-card p{line-height:1.6}";
  document.head.appendChild(style);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
})();