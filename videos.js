/* Vídeos de entregas reais: a capa aparece primeiro e o vídeo só baixa quando a pessoa toca (site continua rápido). */
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-video]');if(!b)return;
 [].forEach.call(document.querySelectorAll('video[data-aem]'),function(x){x.pause()});
 var v=document.createElement('video');
 v.src=b.getAttribute('data-video');v.controls=true;v.autoplay=true;v.preload='auto';v.setAttribute('playsinline','');v.setAttribute('data-aem','1');
 v.setAttribute('aria-label',b.getAttribute('aria-label')||'Vídeo de entrega');
 v.style.cssText='width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:12px;border:1px solid #d4af37;display:block;background:#000';
 b.parentNode.replaceChild(v,b);var p=v.play();if(p&&p.catch)p.catch(function(){});
});
