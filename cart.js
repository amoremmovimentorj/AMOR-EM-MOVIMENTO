/* Carrinho Amor em Movimento (landing + loja). Produtos, preços e frete: ver produtos.js.
   Itens ficam no LocalStorage (aem_carrinho_v2) com tamanho/cor/personalização de cada linha. */
(function(){
var WHATS=window.AEM_WHATS||'5521995851494',PRECOS=window.AEM_PRODUTOS||[],FRETES=window.AEM_FRETES||[],ADD=window.AEM_ADICIONAIS||[];
var KEY='aem_carrinho_v2',L=[],view='cart',saved={n:'',w:'',e:'',d:'',m:'',r:''};
try{L=JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){}
if(!L.length)try{var old=JSON.parse(localStorage.getItem('aem_carrinho')||'{}');for(var k in old)if(old[k]>0)L.push({id:k,q:old[k],o:{},m:''})}catch(e){}
L=L.filter(function(l){return find(l.id)&&l.q>0});
if(!L.some(function(l){return !isAd(l.id)}))L=[];
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function find(id){var i;for(i=0;i<PRECOS.length;i++)if(PRECOS[i].id===id)return PRECOS[i];for(i=0;i<ADD.length;i++)if(ADD[i].id===id)return ADD[i]}
function isAd(id){for(var i=0;i<ADD.length;i++)if(ADD[i].id===id)return true;return false}
function qAd(id){var q=0;L.forEach(function(l){if(l.id===id)q+=l.q});return q}
function limpa(){if(!L.some(function(l){return !isAd(l.id)})&&L.length){L=[];save()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function sig(l){return l.id+'|'+JSON.stringify(l.o||{})+'|'+(l.m||'')}
function tot(){var t=0,c=0;L.forEach(function(l){t+=l.q*find(l.id).p;c+=l.q});return{t:t,c:c}}
function det(l){var a=[];for(var k in l.o)a.push(k+': '+l.o[k]);if(l.m)a.push('Cartão: "'+l.m+'"');return a}
function add(id,q,o,m){if(!find(id))return;var def={};(find(id).opcoes||[]).forEach(function(x){def[x.rotulo]=x.valores[0]});o=o&&Object.keys(o).length?o:def;var n={id:id,q:Math.max(1,q||1),o:o||{},m:(m||'').trim()},s=sig(n),i;
 for(i=0;i<L.length;i++)if(sig(L[i])===s){L[i].q+=n.q;save();return}L.push(n);save()}
var css='#aem-fab{position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;gap:8px;align-items:center;min-height:52px;padding:0 20px;background:#d4af37;color:#0e0c0b;font:600 16px Inter,system-ui,sans-serif;border:0;border-radius:28px;cursor:pointer;box-shadow:0 6px 24px #000a}'+
'#aem-ov{position:fixed;inset:0;background:#000b;z-index:9999;display:none}#aem-ov.on{display:block}'+
'#aem-p{position:absolute;right:0;top:0;bottom:0;width:min(460px,100%);background:#15110e;color:#f3ece3;font:16px/1.5 Inter,system-ui,sans-serif;border-left:1px solid #d4af37;display:flex;flex-direction:column}'+
'#aem-p h2{margin:0;font:700 24px "Playfair Display",Georgia,serif;color:#d4af37}#aem-p h3{margin:18px 0 6px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#d4af37}'+
'.aem-h{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #2a221d}.aem-b{flex:1;overflow:auto;padding:4px 20px 20px}.aem-f{padding:14px 20px;border-top:1px solid #2a221d;background:#0e0c0b}'+
'.aem-r{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #2a221d}.aem-r span{flex:1;min-width:0}.aem-r small{color:#d4af37;display:block}.aem-r em{display:block;font-style:normal;font-size:13px;color:#b9afa4;overflow-wrap:anywhere}'+
'.aem-x{background:0;border:0;color:#b9afa4;font:13px Inter,system-ui,sans-serif;text-decoration:underline;cursor:pointer;padding:6px 0;min-height:32px}'+
'.aem-q{display:flex;align-items:center;gap:8px}.aem-q button{width:36px;height:36px;border-radius:50%;border:1px solid #d4af37;background:0;color:#d4af37;font-size:20px;cursor:pointer}'+
'#aem-p input,#aem-p textarea,#aem-p select{width:100%;box-sizing:border-box;margin:4px 0 8px;padding:10px;background:#0e0c0b;color:#f3ece3;border:1px solid #2a221d;border-radius:4px;font:inherit}'+
'#aem-p summary{cursor:pointer;color:#d4af37;padding:8px 0;min-height:32px}'+
'#aem-send{width:100%;min-height:52px;background:#d4af37;color:#0e0c0b;font:600 17px Inter,system-ui,sans-serif;border:0;border-radius:4px;cursor:pointer}#aem-send:disabled{opacity:.4;cursor:default}';
function build(){
 var st=document.createElement('style');st.textContent=css;
 var root=document.createElement('div');root.id='aem-root';
 root.innerHTML='<button id="aem-fab" type="button"></button><div id="aem-ov"><div id="aem-p" role="dialog" aria-modal="true" aria-label="Carrinho"><div class="aem-h"><h2 id="aem-title">Seu pedido</h2><button type="button" data-aem-close style="background:0;border:0;color:#f3ece3;font-size:28px;cursor:pointer" aria-label="Fechar">&times;</button></div><div class="aem-b" id="aem-list"></div><div class="aem-f"><div id="aem-sub" style="font-size:14px;color:#b9afa4;margin-bottom:4px"></div><div style="display:flex;justify-content:space-between;font-size:20px;font-weight:600;margin-bottom:8px"><span id="aem-tl">Total</span><span id="aem-tot" style="color:#d4af37"></span></div><button id="aem-send" type="button">Enviar pedido pelo WhatsApp</button><div id="aem-note" style="font-size:13px;color:#b9afa4;margin-top:6px"></div></div></div></div>';
 document.head.appendChild(st);document.body.appendChild(root);
 document.getElementById('aem-fab').onclick=open;
 root.addEventListener('click',function(e){var t=e.target,g=function(a){return t.getAttribute&&t.getAttribute(a)};
  if(t.id==='aem-ov'||t.hasAttribute('data-aem-close'))close();
  var i=g('data-i'),s=g('data-step');
  if(i!==null&&L[i]){if(s)L[i].q=Math.max(0,L[i].q+(+s));if(g('data-rm')!==null||!L[i].q)L.splice(i,1);save();render()}
  var ad=g('data-ad');if(ad&&find(ad)&&s){var k,ix=-1;for(k=0;k<L.length;k++)if(L[k].id===ad)ix=k;
   if(ix<0){if(+s>0)L.push({id:ad,q:1,o:{},m:''})}else{L[ix].q+=(+s);if(L[ix].q<=0)L.splice(ix,1)}save();render()}
  var v=g('data-view');if(v){view=v;render()}});
 document.getElementById('aem-send').onclick=send;
 root.addEventListener('change',function(e){if(e.target.id==='aem-r')render()});root.addEventListener('input',upd);render();
}
function fields(){var o={};['n','w','e','d','m','r'].forEach(function(k){var el=document.getElementById('aem-'+k);o[k]=el?el.value:saved[k]});return o}
function row(l,i){var x=find(l.id),d=det(l);return '<div class="aem-r"><span>'+esc(x.n)+'<small>'+brl(x.p)+(l.q>1?' cada · '+brl(l.q*x.p)+' no total':'')+'</small>'+(d.length?'<em>'+esc(d.join(' · '))+'</em>':'')+'<button type="button" class="aem-x" data-rm data-i="'+i+'">Remover</button></span><div class="aem-q"><button type="button" data-step="-1" data-i="'+i+'" aria-label="Tirar">&minus;</button><b style="min-width:18px;text-align:center">'+l.q+'</b><button type="button" data-step="1" data-i="'+i+'" aria-label="Adicionar">+</button></div></div>'}
function adRow(x){var q=qAd(x.id);return '<div class="aem-r"><span>'+esc(x.n)+'<small>'+brl(x.p)+'</small></span><div class="aem-q"><button type="button" data-step="-1" data-ad="'+x.id+'" aria-label="Tirar '+esc(x.n)+'">&minus;</button><b style="min-width:18px;text-align:center">'+q+'</b><button type="button" data-step="1" data-ad="'+x.id+'" aria-label="Adicionar '+esc(x.n)+'">+</button></div></div>'}
function miss(f){var m=[];if(!f.n.trim())m.push('nome');if(f.w.replace(/\D/g,'').length<10)m.push('WhatsApp com DDD');if(!f.e.trim())m.push('endereço');if(!f.d.trim())m.push('data de entrega');return m}
function upd(){var co=view==='checkout'&&tot().c;if(!co)return;var m=miss(fields()),sb=document.getElementById('aem-send');sb.disabled=!frete()||m.length>0;document.getElementById('aem-note').textContent=m.length?'Falta preencher: '+m.join(', ')+'.':'Frete por região; outras regiões são combinadas no WhatsApp. Bebida alcoólica só para maiores de 18 anos.'}
function frete(){var v=(document.getElementById('aem-r')||{}).value||saved.r||'';if(v==='outra')return{n:'outra região',p:0};for(var i=0;i<FRETES.length;i++)if(FRETES[i].id===v)return FRETES[i];return null}
function render(){
 limpa();saved=fields();var h='',T=tot();
 document.getElementById('aem-title').textContent=view==='checkout'?'Finalizar pedido':'Seu pedido';
 if(!T.c){view='cart';
  h+='<p style="color:#b9afa4;margin:24px 0">Seu carrinho está vazio. Escolha uma cesta e toque em "Adicionar ao carrinho".</p><button type="button" data-aem-close style="width:100%;min-height:48px;background:transparent;color:#d4af37;border:1px solid #d4af37;border-radius:4px;font:600 16px Inter,system-ui,sans-serif;cursor:pointer">Ver as cestas</button>';
 }else if(view==='checkout'){
  h+='<button type="button" data-view="cart" style="margin-top:12px;background:0;border:0;color:#d4af37;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;padding:0">&larr; Voltar aos itens</button>';
  h+='<h3>Seus dados</h3><input id="aem-n" placeholder="Seu nome" autocomplete="name"><input id="aem-w" type="tel" inputmode="tel" placeholder="Seu WhatsApp com DDD" autocomplete="tel"><h3>Entrega</h3><select id="aem-r" aria-label="Região da entrega"><option value="">Região da entrega (para o frete)</option>'+FRETES.map(function(z){return '<option value="'+z.id+'">'+z.n+' - frete '+brl(z.p)+'</option>'}).join('')+'<option value="outra">Outra região (frete a combinar)</option></select><input id="aem-e" placeholder="Endereço e bairro" autocomplete="street-address"><input id="aem-d" placeholder="Data desejada (e horário, se quiser)"><details><summary>Mensagem personalizada para o presente (opcional)</summary><textarea id="aem-m" rows="3" maxlength="200" placeholder="Mensagem do cartão"></textarea></details>';
 }else{h+='<h3>Itens escolhidos</h3>'+L.map(function(l,i){return isAd(l.id)?'':row(l,i)}).join('');
  if(ADD.length)h+='<h3>Deixe ainda mais especial</h3>'+ADD.map(adRow).join('')}
 document.getElementById('aem-list').innerHTML=h;
 ['n','w','e','d','m','r'].forEach(function(k){var el=document.getElementById('aem-'+k);if(el)el.value=saved[k]});
 var co=view==='checkout'&&T.c,F=co?frete():null;
 document.getElementById('aem-tl').textContent=co?'Total':'Subtotal';
 document.getElementById('aem-tot').textContent=brl(T.t+(F?F.p:0));
 document.getElementById('aem-sub').textContent=co?('Itens '+brl(T.t)+' · Frete: '+(F?(F.p?brl(F.p)+' ('+F.n+')':'a combinar no WhatsApp'):'escolha a região da entrega')):'';
 var sb=document.getElementById('aem-send');sb.textContent=co?'Enviar pedido pelo WhatsApp':'Finalizar pedido';sb.disabled=co?!F:!T.c;
 document.getElementById('aem-note').textContent=co?'Frete por região; outras regiões são combinadas no WhatsApp. Bebida alcoólica só para maiores de 18 anos.':'O frete é calculado ao finalizar o pedido. Bebida alcoólica só para maiores de 18 anos.';
 upd();
 document.getElementById('aem-fab').textContent=T.c?'Carrinho ('+T.c+') - '+brl(T.t):'Carrinho';
}
function send(){
 if(view!=='checkout'){if(tot().c){view='checkout';render()}return}
 var T=tot(),F=frete();if(!T.c||!F)return;var f=fields();if(miss(f).length)return;var M=['Olá! Quero fazer um pedido na Amor em Movimento.','','Pedido:'];
 var ex=[];L.forEach(function(l){var x=find(l.id),d=det(l),ln='- '+l.q+'x '+x.n+' ('+brl(l.q*x.p)+')'+(d.length?' ['+d.join('; ')+']':'');if(isAd(l.id))ex.push(ln);else M.push(ln)});
 if(ex.length){M.push('','Adicionais:');ex.forEach(function(s){M.push(s)})}
 M.push('','Itens: '+brl(T.t),'Frete ('+F.n+'): '+(F.p?brl(F.p):'a combinar'),'Total: '+brl(T.t+F.p)+(F.p?'':' (mais o frete a combinar)'),'','Cliente: '+f.n,'WhatsApp do cliente: '+f.w,'Endereço de entrega: '+f.e,'Data desejada: '+f.d);
 if(f.m)M.push('Mensagem personalizada: '+f.m);
 M.push('','Pagamento: Pix ou dinheiro.');
 window.open('https://wa.me/'+WHATS+'?text='+encodeURIComponent(M.join('\n')),'_blank');
}
var ret=null;
function open(){view=view==='checkout'&&!tot().c?'cart':view;render();ret=document.activeElement;document.getElementById('aem-ov').classList.add('on');var cb=document.querySelector('[data-aem-close]');if(cb)cb.focus()}
function close(){var o=document.getElementById('aem-ov');if(!o.classList.contains('on'))return;o.classList.remove('on');if(ret&&ret.focus)ret.focus();ret=null}
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('[data-add],[data-open]');if(!t)return;
 var a=t.getAttribute('data-add');if(a&&find(a))add(a,1);
 view='cart';render();open();
});
function sync(){
 var fl=document.querySelectorAll('[data-frete-lista]'),k,tx=FRETES.map(function(z){return z.n+' R$ '+z.p}).join(' · ');
 for(k=0;k<fl.length;k++)fl[k].textContent=tx;
 var a=document.querySelectorAll('[data-price]'),i,x;
 for(i=0;i<a.length;i++){x=find(a[i].getAttribute('data-price'));if(x)a[i].textContent=(x.p%1?brl(x.p):'R$ '+x.p)}
 a=document.querySelectorAll('[data-pedir]');
 for(i=0;i<a.length;i++){x=find(a[i].getAttribute('data-pedir'));if(x)a[i].href='https://wa.me/'+WHATS+'?text='+encodeURIComponent('Olá! Quero pedir a '+(x.s||x.n)+' ('+brl(x.p)+').')}
}
function init(){if(!document.getElementById('aem-root'))build();sync()}
window.AEMCart={add:function(id,q,o,m,co){add(id,q,o,m);view=co?'checkout':'cart';render();open()},open:open};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',function(){setTimeout(init,300)});
})();
