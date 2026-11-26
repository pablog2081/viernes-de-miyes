/* Viernes de Miyes — capa para el celular:
   detecta el teléfono, pone gráficos livianos, botones táctiles, pausa, pantalla completa en horizontal,
   aviso para girar el celular y la app instalable (PWA). */
// sin relatos ni música: solo motores y efectos
noVoz=true;noMus=true;try{BGM.pause();}catch(e){}
const MOVIL=document.documentElement.classList.contains("movil");
if(MOVIL){document.body.classList.add("movil");
  if(!S.graf){S.graf="media";save();}}

document.addEventListener("DOMContentLoaded",()=>{
  if(MOVIL){
    // aviso de girar el teléfono
    document.body.append(el(`<div id="giraCel"><i>📱</i><b>Girá el celular</b><span>La carrera se corre con el teléfono acostado: el pulgar izquierdo dobla y el derecho acelera.</span></div>`));
    // al largar: pantalla completa, horizontal, botón de pausa y pantalla siempre prendida
    const _tyUI=tyUI;
    tyUI=function(on){_tyUI(on);
      if(on){const top=$("#tyRace .tytop");if(top&&!$("#tyPausaBtn")){const b=el(`<button id="tyPausaBtn" aria-label="Pausa">❚❚</button>`);b.onclick=()=>tyPausa(true);top.prepend(b);}
        const g=$("#tyGas");if(g)g.innerHTML="ACELERAR<small>mantené apretado</small>";
        movilPantalla(true);}
      else movilPantalla(false);};
    // en el teclado del celular no hay Esc: si la app pasa a segundo plano, pausa
    document.addEventListener("visibilitychange",()=>{if(document.hidden&&typeof TYR!=="undefined"&&TYR&&!TYR.done&&!TYR.pausa)tyPausa(true);});
  }
  // tarjeta para instalar la app en la pantalla de inicio
  if(typeof vInicio==="function"){const _vIni=vInicio;vInicio=function(m){_vIni(m);movilTarjetaInstalar(m);};if(S.apodo&&!TYR_activo())render();}
});
function TYR_activo(){return typeof TYR!=="undefined"&&!!TYR;}

let _wake=null;
async function movilPantalla(on){
  try{if(on){
      const d=document.documentElement;
      if(!document.fullscreenElement&&d.requestFullscreen&&!movilInstalada())await d.requestFullscreen({navigationUI:"hide"}).catch(()=>{});
      if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock("landscape").catch(()=>{});
      if(navigator.wakeLock&&!_wake)_wake=await navigator.wakeLock.request("screen").catch(()=>null);}
    else{
      if(screen.orientation&&screen.orientation.unlock)try{screen.orientation.unlock();}catch(e){}
      if(document.fullscreenElement&&!movilInstalada())document.exitFullscreen().catch(()=>{});
      if(_wake){_wake.release().catch(()=>{});_wake=null;}}}catch(e){}}
function movilInstalada(){return matchMedia("(display-mode: fullscreen)").matches||matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}

/* ---------- app instalable ---------- */
let _instEv=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();_instEv=e;const c=$("#instalar");if(c)c.classList.add("si");});
window.addEventListener("appinstalled",()=>{_instEv=null;const c=$("#instalar");if(c)c.remove();toast("¡Listo! Viernes de Miyes quedó en tu pantalla de inicio");});
function movilTarjetaInstalar(m){if(!MOVIL||movilInstalada())return;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const c=el(`<div id="instalar"><div><b>📲 Instalá Viernes de Miyes</b><span>${ios?"Tocá Compartir ⬆️ y después “Agregar a inicio”":"Queda como app en tu celular, a pantalla completa"}</span></div>${ios?"":`<button class="btn oro">Instalar</button>`}</div>`);
  if(ios||_instEv)c.classList.add("si");
  const b=c.querySelector("button");if(b)b.onclick=async()=>{if(!_instEv){toast("Abrí el menú ⋮ del navegador y elegí “Instalar app”");return;}_instEv.prompt();const r=await _instEv.userChoice.catch(()=>null);_instEv=null;if(r&&r.outcome==="accepted")c.remove();};
  const ini=m.querySelector(".inicio")||m;ini.prepend(c);}
if("serviceWorker" in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
