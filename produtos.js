/* PRODUTOS, PREÇOS E FRETE DO SITE INTEIRO: edite só aqui (landing, loja e carrinho leem daqui).
   Campos: id (único) · n (nome) · s (nome curto p/ WhatsApp) · p (preço) · cat (categoria) · img · desc
   msg:true  -> mostra o campo "Mensagem do cartão" (personalização)
   opcoes    -> tamanho, cor etc. Exemplo: opcoes:[{id:'cor',rotulo:'Cor do laço',valores:['Vermelho','Dourado']}]
   Deixe opcoes:[] quando o produto não tiver variação. */
window.AEM_WHATS='5521995851494';
window.AEM_FRETES=[{id:'norte',n:'Zona Norte',p:15},{id:'sul',n:'Zona Sul',p:30},{id:'oeste',n:'Zona Oeste',p:40}];
window.AEM_WHATS2='5521976762916'; /* WhatsApp alternativo (21) 97676-2916 */
/* Categorias da loja. Só aparecem na loja as que tiverem produto; para abrir uma nova, cadastre o produto com cat igual ao nome daqui. */
window.AEM_CATEGORIAS=['Buquês de flores','Cestas românticas','Cestas de chocolate','Pelúcias','Kits para presente','Cestas de café da manhã'];
window.AEM_PRODUTOS=[
 {id:'romantica',cat:'Cestas românticas',s:'Cesta Romântica',n:'Cesta Romântica',p:150,img:'./assets/ddd0891e4e16e3671dabf1406d498613.jpg',desc:'Cesta de vime com chocolates e balão "Te amo". Um presente cheio de carinho para surpreender quem você ama. Os itens podem variar.',msg:true,opcoes:[]},
 {id:'premium',cat:'Cestas românticas',s:'Cesta Premium',n:'Cesta Premium',p:220,img:'./assets/4fd2639479fbf8feb7cc8d4dd08e7b72.jpg',desc:'Nossa cesta mais completa, na versão preta e dourada ou vermelha, com pão de mel, cookies, Look, Bis e Ferrero Rocher. Os itens podem variar.',msg:true,opcoes:[{id:'cor',rotulo:'Cor',valores:['Preta e dourada','Vermelha']}]},
 {id:'cafe',cat:'Cestas de café da manhã',s:'Cesta de Café da Manhã',n:'Cesta Café da Manhã',p:250,img:'./assets/cafe-da-manha.jpg',desc:'Pequeno buquê de flores, frutas frescas, Ferrero Rocher, Bis, Serenata de Amor, cookies Bauducco, pão de mel, biscoito Look e mini bolo de chocolate com cobertura.',msg:true,opcoes:[]},
 {id:'pai',cat:'Kits para presente',s:'Cesta do Pai',n:'Cesta do Pai',p:100,img:'./assets/cesta-do-pai.jpg',desc:'Cerveja gelada e petiscos numa cestinha verde, para presentear o pai do jeito que ele gosta. Os itens podem variar. Bebida alcoólica só para maiores de 18 anos.',msg:true,opcoes:[]},
 {id:'desculpa',cat:'Cestas românticas',s:'Cesta Desculpa, Amor',n:'Cesta Desculpa, Amor (buquê de rosas e Ferrero Rocher)',p:120,img:'./assets/desculpa-amor.jpg',desc:'Buquê de rosas vermelhas e uma caixa de Ferrero Rocher, para abrir a conversa com muito carinho. Imagem ilustrativa.',msg:true,opcoes:[]}
];

/* ADICIONAIS do carrinho (aparecem em "Deixe ainda mais especial", só quando há uma cesta no carrinho).
   Campos: id (único) · n (nome) · p (preço). Para mudar preço ou incluir item novo, edite só aqui. */
window.AEM_ADICIONAIS=[
 {id:'ad-balao',n:'Balão',p:15},
 {id:'ad-cartao',n:'Cartão especial',p:15},
 {id:'ad-pelucia',n:'Pelúcia',p:30},
 {id:'ad-vinho',n:'Vinho (conforme estoque)',p:50},
 {id:'ad-nutella',n:'Nutella extra',p:25},
 {id:'ad-barra',n:'Barra de chocolate',p:10}
];
