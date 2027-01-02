// « Gardez-nous sous la main » : proposer aux invités de mettre leur page sur l'écran d'accueil de leur téléphone
(()=>{
const U=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(U)||/Macintosh/.test(U)&&navigator.maxTouchPoints>1,and=/Android/.test(U);
if(!(ios||and)||navigator.standalone||matchMedia('(display-mode: standalone)').matches)return;
const K='am-ecran',lu=()=>{try{return+localStorage.getItem(K)||0}catch{return 0}},met=n=>{try{localStorage.setItem(K,n)}catch{}};
if(lu()>=2)return; // « Plus tard » deux fois, ou « C'est fait » : on n'insiste pas
const appli=/FBAN|FBAV|Instagram|Snapchat|Messenger|Line\//.test(U),sam=/SamsungBrowser/.test(U);
const PARTAGE='<svg viewBox="0 0 24 24" aria-label="Partager" role="img"><path d="M12 15V3.5M8 7l4-4 4 4M8 10.5H6v10h12v-10h-2"/></svg>';
const pas=()=>appli?[`Ouvre${v} d'abord ce lien dans ${ios?'Safari':'Chrome'}.`]:ios?[`Touche${v} ${PARTAGE}, le bouton de partage (parfois rangé derrière ···).`,`Choisis${seul?"":"sez"} « Sur l'écran d'accueil ».`,`Touche${v} « Ajouter ».`]:sam?[`Touche${v} le menu ☰ en bas.`,`Choisis${seul?"":"sez"} « Ajouter la page à », puis « Écran d'accueil ».`]:[`Touche${v} le menu ⋮ en haut à droite.`,`Choisis${seul?"":"sez"} « Ajouter à l'écran d'accueil ».`,`Confirme${v} avec « Ajouter ».`];
let v='z',seul=false;
function poser(){
 seul=document.body.dataset.seul=='1';v=seul?'':'z';
 const st=document.createElement('style');st.textContent=`#ecr{position:fixed;z-index:60;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));width:min(340px,calc(100vw - 24px));box-sizing:border-box;padding:18px 18px 14px;background:#f3f1e9;color:#262b1c;border:1px solid #a88d5c;border-radius:18px;font:400 15px/1.45 Jost,sans-serif;text-align:left;opacity:0;transform:translateY(12px);transition:opacity .35s,transform .35s}
#ecr.la{opacity:1;transform:none}#ecr .t{display:flex;gap:14px;align-items:center}#ecr img{width:46px;height:46px;border-radius:11px;flex:none}#ecr h2{margin:0;font:400 20px/1.2 "Playfair Display",serif;color:inherit;letter-spacing:0;text-transform:none;text-align:left}
#ecr p{margin:10px 0 0;color:#555a41}#ecr ol{margin:12px 0 0;padding-left:20px}#ecr li{margin-top:6px}#ecr li svg{width:18px;height:18px;vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#ecr .a{display:flex;gap:10px;align-items:center;justify-content:flex-end;margin-top:14px}#ecr button{font:400 15px Jost,sans-serif;text-transform:none;letter-spacing:0;white-space:nowrap;width:auto;margin:0;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #5d6146;background:#5d6146;color:#f3f1e9;cursor:pointer}#ecr button.l{background:none;border-color:transparent;color:#555a41;text-decoration:underline;text-underline-offset:3px}
@media(prefers-reduced-motion:reduce){#ecr{transition:none;transform:none}}`;
 const d=document.createElement('aside');d.id='ecr';d.setAttribute('aria-label',"Ajouter à l'écran d'accueil");
 d.innerHTML=`<div class="t"><img src="/icone-180.png" alt=""><h2>${seul?'Garde':'Gardez'}-nous sous la main</h2></div><p>${seul?'Ajoute cette page à ton':'Ajoutez cette page à votre'} écran d'accueil : les nouvelles du mariage y arrivent au fil des mois, puis pendant le week-end, et même après.</p><ol hidden>${pas().map(x=>`<li>${x}</li>`).join('')}</ol><div class="a"><button type="button" class="l">Plus tard</button><button type="button">Comment faire</button></div>`;
 const[non,oui]=d.querySelectorAll('button'),fin=n=>{met(n);d.remove()};
 non.onclick=()=>fin(lu()+1);
 oui.onclick=()=>{const o=d.querySelector('ol');if(!o.hidden)return fin(2);o.hidden=false;d.querySelector('p').hidden=true;oui.textContent="C'est fait";non.textContent='Fermer'};
 document.head.append(st);document.body.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('la')));
}
// on attend que la page de l'invité soit là, puis quelques secondes
const t=setInterval(()=>{if(document.body.dataset.seul!=null){clearInterval(t);setTimeout(poser,3500)}},400); // posé par la page quand celle de l'invité est là
})();
