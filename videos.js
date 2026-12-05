/* Vídeos de entregas reais (hero e seção Clientes): tocam sozinhos, mudos e em loop, só quando aparecem na tela.
   Tocar no vídeo (ou no botão) liga/desliga o som. */
(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function all(){return document.querySelectorAll('video[data-loop]')}
function lbl(){[].forEach.call(all(),function(v){var b=v.parentNode.querySelector('[data-som]');if(b)b.textContent=v.muted?'Ligar som':'Desligar som'})}
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(en){var v=en.target;
 if(en.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.3}):null;
function init(){[].forEach.call(all(),function(v){if(v.getAttribute('data-ok'))return;v.setAttribute('data-ok','1');
 v.muted=true;if(reduce){v.controls=true;v.removeAttribute('autoplay');return}
 if(io)io.observe(v);else v.play()});lbl()}
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('[data-som],video[data-loop]');if(!t)return;
 var v=t.tagName==='VIDEO'?t:t.parentNode.querySelector('video');if(!v)return;
 var on=v.muted;[].forEach.call(all(),function(x){x.muted=true});if(on){v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){})}lbl();
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',function(){setTimeout(init,300)});
})();
