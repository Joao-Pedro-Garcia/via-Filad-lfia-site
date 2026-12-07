/* =========================================================================
   VIA FILADÉLFIA — CONFIGURAÇÃO E CARDÁPIO
   -------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o site.

   Fonte dos dados: cardápio digital atual (livemenu) e perfil oficial do
   Instagram (@viafiladelfiaoficial). Nada foi inventado.
   Itens marcados com "CONFERIR" têm alguma inconsistência no cardápio de
   origem e foram mantidos exatamente como estavam.
   ========================================================================= */

window.VF_CONFIG = {
  nome: "Via Filadélfia",
  subtitulo: "Restaurante & Pizzaria",

  // WhatsApp que recebe os pedidos — apenas dígitos: 55 + DDD + número.
  // Número exatamente como está cadastrado no WhatsApp Business (+55 63 9204-7225)
  whatsapp: "556392047225",
  whatsappExibicao: "(63) 99204-7225",
  telefone: "(63) 3421-2010",
  instagram: "https://instagram.com/viafiladelfiaoficial",
  instagramUsuario: "@viafiladelfiaoficial",
  endereco: "Av. Filadélfia, 3287 — Lot. Dona Nelcia, Araguaína/TO · CEP 77813-450",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Filad%C3%A9lfia%2C+3287%2C+Aragua%C3%ADna+TO",
  horarios: [
    // CONFERIR: o Instagram diz "a partir das 18h"; o WhatsApp Business mostra 17:00–23:59.
    { dias: "Todos os dias", horas: "a partir das 18h" },
  ],

  // Mostra marcações "[a preencher]" em campos vazios (para revisão).
  mostrarPendencias: false,
};

/* -------------------------------------------------------------------------
   GRUPOS (abas do cardápio)
   ------------------------------------------------------------------------- */
window.VF_GRUPOS = [
  { id: "restaurante", nome: "Restaurante", frase: "Da cozinha para a sua mesa", imagem: "assets/img/prato-frigideira-sm.webp" },
  { id: "pizzaria",    nome: "Pizzas",      frase: "Salgadas, doces, bordas e acréscimos", imagem: "assets/img/pizza-forno-sm.webp" },
  { id: "sobremesas",  nome: "Sobremesas",  frase: "O final doce", imagem: "" },
  { id: "bebidas",     nome: "Bebidas",     frase: "Para acompanhar", imagem: "" },
];

/* -------------------------------------------------------------------------
   Atalhos de preço
   ------------------------------------------------------------------------- */
const PMG = (p, m, g) => [{ nome: "Pequeno", preco: p }, { nome: "Médio", preco: m }, { nome: "Grande", preco: g }];
const IND = (a, b, gramas) => [
  { nome: gramas ? `Individual (${gramas[0]})` : "Individual", preco: a },
  { nome: gramas ? `2 pessoas (${gramas[1]})` : "2 pessoas", preco: b },
];
const DOSE = (d, l) => [{ nome: "Dose", preco: d }, { nome: "Litro", preco: l }];

/* Opções das pizzas (bordas têm preço por tamanho) */
const BORDAS = {
  id: "borda", nome: "Borda recheada", max: 1, nenhum: "Sem borda recheada",
  itens: [
    { nome: "Catupiry",               precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
    { nome: "Quatro queijos",         precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
    { nome: "Cheddar",                precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
    { nome: "Mussarela",              precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
    { nome: "Calabresa moída",        precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
    { nome: "Chocolate",              precos: { Pequeno: 10.90, "Médio": 14.90, Grande: 19.90 } },
    { nome: "Calabresa com catupiry", precos: { Pequeno: 9.90,  "Médio": 14.90, Grande: 19.90 } },
  ],
};
const ACRESCIMOS = {
  id: "acrescimos", nome: "Acréscimos",
  itens: [
    { nome: "Alho-poró", preco: 10.00 }, { nome: "Tomate", preco: 5.00 }, { nome: "Palmito", preco: 10.00 },
    { nome: "Catupiry", preco: 8.00 }, { nome: "Calabresa", preco: 10.00 }, { nome: "Bacon", preco: 11.00 },
    { nome: "Cheddar", preco: 8.00 }, { nome: "Ovos", preco: 3.00 }, { nome: "Batata palha", preco: 10.00 },
    { nome: "Cream cheese", preco: 10.00 },
  ],
};
const pizza = (nome, p, m, g, extra = {}) => ({ nome, tamanhos: PMG(p, m, g), opcoes: [BORDAS, ACRESCIMOS], ...extra });
const pizzaDoce = (nome, p, m, g, extra = {}) => ({ nome, tamanhos: PMG(p, m, g), opcoes: [BORDAS], ...extra });

/* -------------------------------------------------------------------------
   CARDÁPIO
   Campos de categoria: id, grupo, nome, nota, imagem, itens[]
   Campos de item:
     nome, desc, info, preco | tamanhos[{nome, preco}],
     opcoes[{ nome, max, nenhum, itens[{nome, preco | precos{tamanho: valor}}] }],
     imagem (foto real), soInfo (só exibe, sem botão de pedido),
     pendente (sem preço confirmado → botão "Consultar")
   ------------------------------------------------------------------------- */
window.VF_CARDAPIO = [
  /* ============================ RESTAURANTE ============================ */
  { id: "petiscos", grupo: "restaurante", nome: "Petiscos", imagem: "assets/img/prato-linguica-sm.webp", itens: [
    { nome: "Torresmo", preco: 19.90 },
    { nome: "Batata frita", preco: 26.90 },
    { nome: "Batata frita especial", desc: "Com bacon e mussarela.", preco: 34.90 },
    { nome: "Bolinho de queijo", desc: "Com molho tártaro.", info: "10 unidades", preco: 32.90 },
    { nome: "Bolinho de macaxeira com carne de sol", info: "10 unidades", preco: 38.90 },
    { nome: "Queijo coalho assado com geleia de pimenta", preco: 45.00 },
    { nome: "Kibe frito", desc: "Com molho tártaro.", preco: 39.90 },
    { nome: "Kibe cru com pão sírio", info: "300g", preco: 45.90 },
    { nome: "Gourjon de peixe ao molho tártaro", info: "300g", preco: 58.90 },
    { nome: "Camarão alho e óleo", info: "300g", preco: 89.90 },
    { nome: "Camarão à milanesa", desc: "Com molho tártaro.", info: "300g", preco: 89.90 },
    { nome: "Frango à passarinho ao alho e óleo", info: "500g", preco: 38.90 },
    { nome: "Filé mignon na chapa a palito com queijo", info: "350g", preco: 73.90 },
    { nome: "Porção de palmito", preco: 25.90 },
    { nome: "Filé ao molho de gorgonzola com torrada", info: "300g", preco: 69.90 },
    { nome: "Carpaccio", desc: "Finas fatias de carne cobertas com molho de alcaparras, mostarda dijon, parmesão e rúcula. Acompanha torradas.", preco: 69.90 },
    { nome: "Tábua Filadélfia", desc: "Mix de linguiça apimentada, pão de alho e queijo provolone assado.", preco: 62.90, imagem: "assets/img/prato-linguica.webp", destaque: true }, // foto: CONFERIR correspondência
    { nome: "Tábua de frios", desc: "Queijos, presunto, palmito, salame, ovos de codorna, tomate-cereja e azeitona.", preco: 69.90 },
    { nome: "Burrata de mussarela de búfala", desc: "Tomate, manjericão e rúcula ao molho pesto. Acompanha torradas italianas.", preco: 59.90 },
    { nome: "Picanha na chapa a palito", desc: "Com mandioca e tomate.", info: "350g", preco: 79.90 },
    { nome: "Picanha manteiga de garrafa", desc: "500g de picanha, 200g de batata frita com queijo e bacon, 200g de mandioca cozida, manteiga de garrafa, barbecue, cebolinha e pimenta-biquinho.", preco: 149.90 },
    { nome: "Picanha pão de alho", desc: "Picanha, batata rústica, pão de alho e queijo.", preco: 149.90 },
  ]},

  { id: "pasteizinhos", grupo: "restaurante", nome: "Pasteizinhos", itens: [
    { nome: "Pastel de carne com azeitona", info: "10 unidades", preco: 36.90 },
    { nome: "Pastel de carne de sol com catupiry", desc: "Carne de sol, catupiry e cebola roxa.", info: "10 unidades", preco: 39.90 },
    { nome: "Pastel de camarão com catupiry", desc: "Camarão, catupiry e ervas.", info: "10 unidades", preco: 45.90 },
    { nome: "Pastel napolitano", desc: "Queijo, tomate e orégano.", info: "10 unidades", preco: 35.90 },
    { nome: "Geleia de pimenta", preco: 10.00 },
  ]},

  { id: "saladas", grupo: "restaurante", nome: "Saladas", itens: [
    { nome: "Salada Caesar", desc: "Alface americana com frango grelhado em lascas, parmesão, molho de maionese, mostarda, alho, iogurte natural, limão e pimenta, com croutons.", preco: 49.90 },
    { nome: "Salada de filé de frango", desc: "Mix de folhas verdes, frango grelhado, cenoura, palmito, brócolis, tomate-cereja e batata.", preco: 49.90 },
    { nome: "Salada de salmão com ervas", desc: "Mix de folhas verdes, salmão grelhado, molho de ervas, brócolis, cenoura, palmito, parmesão e tomate-cereja.", preco: 89.90 },
    { nome: "Salada de folhas", desc: "Alface, tomate-cereja, cebola e rúcula.", preco: 28.90 },
    { nome: "Salada Caprese", desc: "Alface americana, rúcula, mussarela de búfala, tomate, manjericão e azeitonas pretas. Servida na casquinha de pizza.", preco: 49.90 },
  ]},

  { id: "files", grupo: "restaurante", nome: "Filé", itens: [
    { nome: "Filé à Piamontese", desc: "Medalhões de filé alto grelhados envolvidos com bacon, flambados com conhaque, molho madeira tradicional e champignons. Acompanha arroz piamontese e batata ao murro.", tamanhos: IND(77.90, 139.90, ["200g", "300g"]) },
    { nome: "Picanha Biro Biro", desc: "500g de picanha com corte alto. Acompanha arroz biro biro e banana à milanesa.", preco: 159.90 },
    { nome: "Medalhão ao molho de mostarda dijon", desc: "Medalhões de filé mignon grelhados, flambados com conhaque e molho de mostarda. Acompanha arroz branco e batata frita.", tamanhos: IND(77.90, 139.90, ["200g", "300g"]) },
    { nome: "Strogonoff de filé", desc: "Acompanha arroz e batata palha.", tamanhos: IND(59.90, 99.90, ["200g", "300g"]) },
    { nome: "Filé à parmegiana", desc: "Filé mignon à milanesa ao molho sugo, gratinado com queijo mussarela. Acompanha arroz branco e batata frita ou purê.", preco: 139.90 },
    { nome: "Filé à cavalo", desc: "Filé grelhado coberto com ovo frito. Acompanha arroz branco e batata frita.", tamanhos: IND(59.90, 110.90, ["200g", "300g"]) },
    { nome: "Filé Steak Diana", desc: "Filé mignon na manteiga com cebola, presunto e ervilha, flambado com rum e molho madeira. Acompanha arroz no próprio molho e batata palha.", tamanhos: IND(71.90, 139.90, ["200g", "300g"]) },
    { nome: "Medalhão ao molho madeira", desc: "Medalhões de filé mignon com bacon ao molho madeira e champignon. Acompanha arroz e purê de batata. Pode ser pedido sem bacon.", preco: 139.90 },
    { nome: "Filé do Chef", desc: "Filé grelhado com guarnição à francesa, creme de aspargo e palmito. Acompanha arroz à grega.", tamanhos: IND(83.90, 139.90, ["200g", "300g"]) },
    { nome: "Filé ao poivre vert", desc: "Filé grelhado coberto com molho de pimenta verde. Acompanha risoto de parmesão.", preco: 139.90 },
  ]},

  { id: "aves", grupo: "restaurante", nome: "Aves", itens: [
    { nome: "Strogonoff de frango", desc: "Acompanha arroz e batata palha.", tamanhos: IND(59.90, 99.90) },
    { nome: "Supremo de frango à cubana", desc: "Filé de frango empanado, banana à milanesa, arroz à grega e batata palha.", tamanhos: IND(59.90, 99.90) },
    { nome: "Frango primavera", desc: "Filé de frango grelhado com ervas finas. Acompanha legumes grelhados ao vapor e arroz de alho.", tamanhos: IND(59.90, 99.90) },
    { nome: "Filé de frango à parmegiana", desc: "Filé de frango à milanesa envolto em molho caseiro de tomate fresco e gratinado com mussarela e parmesão. Servido com espaguete no próprio molho.", tamanhos: IND(69.90, 129.90) },
  ]},

  { id: "panelinhas", grupo: "restaurante", nome: "Panelinhas VIP", nota: "Servem 2 pessoas", imagem: "assets/img/prato-panela-sm.webp", itens: [
    { nome: "Panelinha Filadélfia", desc: "Arroz, carne de sol, linguiça de porco, cebola, alho, pimentão verde, tomate, mussarela, requeijão cremoso, azeitona, cebolinha verde e banana. Acompanha vinagrete.", info: "Serve 2 pessoas", preco: 110.00, destaque: true },
    { nome: "Panelinha baião de dois", desc: "Feijão de corda, arroz, charque, bacon, tomate, manteiga de garrafa, queijo coalho e cebolinha verde.", info: "Serve 2 pessoas", preco: 99.90 },
    { nome: "Panelinha de camarão", desc: "Arroz cremoso, camarões salteados, molho de tomate, cubos de mussarela, requeijão cremoso, cebolinha verde e pimenta-biquinho. Acompanha batata palha.", info: "Serve 2 pessoas", preco: 139.00 },
    { nome: "Panelinha nordestina no tacho", desc: "Arroz cremoso, carne de sol desfiada, manteiga do sertão, cebola roxa, queijo coalho, ervas finas e banana frita. Acompanha vinagrete.", preco: 119.90 },
    { nome: "Panelinha frango com pequi", desc: "Arroz, peito de frango, pequi, requeijão cremoso, guariroba, açafrão, cebolinha verde e pimenta-biquinho. Acompanha vinagrete.", info: "Serve 2 pessoas", preco: 89.90 },
    { nome: "Panelinha vegetariana", desc: "Arroz, milho, ervilha, cenoura, cabotiá, queijo mussarela, cebolinha verde e pimenta-biquinho. Acompanha vinagrete.", info: "Serve 2 pessoas", preco: 89.90 },
  ]},

  { id: "risotos", grupo: "restaurante", nome: "Risotos", nota: "Servem 1 pessoa", imagem: "assets/img/prato-risoto-sm.webp", itens: [
    { nome: "Risoto de filé mignon", desc: "200g de filé mignon, cebola, arroz arbóreo, vinho branco, molho rôti, parmesão e manteiga sem sal.", preco: 69.90 },
    { nome: "Risoto de camarão", desc: "200g de camarão, arroz arbóreo, vinho branco, tomate, cebola, parmesão e manteiga sem sal.", preco: 89.90 },
    { nome: "Risoto de filé com funghi", desc: "200g de filé, arroz arbóreo, vinho branco seco, parmesão, cebola, manteiga e funghi desidratado.", preco: 79.90, imagem: "assets/img/prato-risoto.webp" }, // foto: CONFERIR correspondência
  ]},

  { id: "frutos-do-mar", grupo: "restaurante", nome: "Frutos do Mar", itens: [
    { nome: "Bobó de camarão", desc: "Camarões refogados no azeite de dendê, com tomate, cebola e pimentões, misturados ao purê de macaxeira, coentro e leite de coco. Acompanha arroz branco.", preco: 139.90 },
    { nome: "Camarão internacional", desc: "Servido com arroz cremoso, ervilhas e presunto, envolvido com molho branco e gratinado com mussarela. Acompanha batata palha.", info: "300g", tamanhos: IND(119.90, 199.90) },
    { nome: "Camarão à delícia", desc: "Camarões com molho à base de creme de leite e bananas fritas, gratinados com mussarela. Acompanha arroz branco e batata gratinada.", tamanhos: IND(99.90, 159.90) },
    { nome: "Chiclete de camarão", desc: "Camarão refogado no azeite, alho, tomate, cebola, pimentão verde, leite de coco e creme de leite, gratinado com mussarela. Acompanha arroz branco e batata palha.", tamanhos: IND(87.90, 149.90) },
  ]},

  { id: "peixes", grupo: "restaurante", nome: "Peixes", itens: [
    { nome: "Peixe na telha", desc: "Acompanha arroz branco e pirão.", info: "400g", tamanhos: IND(109.90, 139.90) },
    { nome: "Peixe na telha com 10 camarões", desc: "Acompanha arroz branco e pirão.", info: "Individual", preco: 139.90 },
    { nome: "Robalo à belle meunière com 10 camarões", desc: "Molho de alcaparras, champignon, limão, manteiga, camarões, brócolis, palmito, cenoura, tomate-cereja, batata sauté e arroz branco.", info: "400g · Individual", preco: 139.90 },
    { nome: "Moqueca de peixe e camarão", desc: "Filé de peixe e camarão refogados no azeite, verduras, leite de coco, toque de dendê e coentro. Acompanha arroz branco, pirão de peixe e farofa.", info: "400g · Individual", preco: 139.90 },
    { nome: "Peixe à moda valdostana", desc: "Filé à milanesa coberto com queijo e presunto picado, na manteiga, flambado com vinho. Acompanha arroz à grega e purê de batata.", info: "400g", tamanhos: IND(77.90, 129.90) },
    { nome: "Salmão à portuguesa", desc: "Salmão em postas com batatas, pimentões, tomate-cereja e azeitona preta, regado ao azeite e levado ao forno. Acompanha arroz à grega e salada verde.", info: "300g", tamanhos: IND(89.90, 139.90) },
    { nome: "Salmão à siciliana", desc: "300g de salmão grelhado, sauté de tomate-cereja e aspargo fresco, com risoto de limão.", tamanhos: IND(89.90, 139.90) },
  ]},

  { id: "carnes-chapa", grupo: "restaurante", nome: "Carnes na Chapa", itens: [
    { nome: "Filé mignon com queijo", desc: "500g de filé mignon grelhado na chapa com queijo, feijão tropeiro, vinagrete e mandioca. Acompanha arroz branco.", preco: 139.90 },
    { nome: "Picanha Filadélfia com pão de alho", desc: "500g de picanha grelhada na chapa com feijão tropeiro, vinagrete e mandioca. Acompanha arroz branco.", preco: 149.90 },
    { nome: "Picanha nordestina", desc: "Filé mignon, picanha, frango e linguiça com feijão tropeiro, vinagrete e mandioca. Acompanha arroz branco.", info: "800g · Serve de 3 a 4 pessoas", preco: 199.90 },
    { nome: "Acréscimo de mussarela", preco: 9.90 },
  ]},

  { id: "espetinhos", grupo: "restaurante", nome: "Espetinhos", nota: "Servem 1 pessoa", itens: [
    { nome: "Espetinho de picanha", desc: "200g de picanha grelhada, feijão tropeiro, vinagrete e mandioca.", preco: 48.90 },
    { nome: "Espetinho de filé mignon", desc: "200g de filé mignon coberto com queijo, feijão tropeiro, vinagrete e mandioca.", preco: 42.90 },
    { nome: "Espetinho de frango", desc: "200g de filé de frango, feijão tropeiro, vinagrete e mandioca.", preco: 29.90 },
    { nome: "Espetinho de frango com bacon", desc: "200g de frango com bacon grelhado, feijão tropeiro, vinagrete e mandioca.", preco: 36.90 },
  ]},

  { id: "lasanha", grupo: "restaurante", nome: "Massas · Lasanha", itens: [
    { nome: "Lasanha bolonhesa", info: "Serve 2 pessoas", preco: 99.90 },
  ]},

  { id: "espaguete", grupo: "restaurante", nome: "Espaguete", itens: [
    { nome: "Espaguete alho e óleo", preco: 38.90 },
    { nome: "Espaguete à carbonara", desc: "Molho feito com gema de ovo, queijo parmesão, creme de leite fresco, pimenta-do-reino e bacon, finalizado com farofa crocante.", preco: 59.00 },
    { nome: "Penne à Mamm", desc: "Isca de filé (200g), manjericão, manteiga, creme de leite, gorgonzola e molho vermelho.", preco: 65.90 },
    { nome: "Filé com fettuccine", desc: "Entrada: saladinha de tomate-cereja, rúcula, alface e vinagre balsâmico. Filé grelhado (100g), queijo, tomate-cereja, azeite e manjericão.", preco: 67.90 },
    { nome: "Acréscimo de mussarela", preco: 9.90 },
  ]},

  { id: "caldos", grupo: "restaurante", nome: "Caldos", itens: [
    { nome: "Caldo de feijão", desc: "Acompanha torradas, queijo, torresmo, cebolinha e pimenta-de-cheiro.", preco: 34.90 },
    { nome: "Caldo de frango com milho", desc: "Acompanha torradas, queijo, torresmo, cebolinha e pimenta-de-cheiro.", preco: 34.90 },
  ]},

  { id: "infantil", grupo: "restaurante", nome: "Infantil", itens: [
    { nome: "Tom", desc: "100g de filé grelhado, arroz e batata sorriso.", preco: 37.90 },
    { nome: "Jerry", desc: "100g de peito de frango grelhado, arroz e batata frita.", preco: 35.90 },
  ]},

  { id: "guarnicoes", grupo: "restaurante", nome: "Guarnições", itens: [
    { nome: "Arroz à piamontese", preco: 18.90 },
    { nome: "Arroz branco", preco: 15.90 },
    { nome: "Arroz ao alho", preco: 16.90 },
    { nome: "Arroz à grega", preco: 17.90 },
    { nome: "Arroz biro biro", preco: 19.90 },
    { nome: "Feijão tropeiro", preco: 13.90 },
    { nome: "Mandioca", preco: 13.90 },
    { nome: "Vinagrete", preco: 8.90 },
    { nome: "Purê de batata", preco: 10.90 },
    { nome: "Pão sírio", preco: 6.90 },
    { nome: "Pão", preco: 3.50 },
    { nome: "Pão de alho", preco: 9.90 },
    { nome: "Troca de arroz branco por arroz à piamontese", preco: 8.90 },
  ]},

  { id: "hamburguer", grupo: "restaurante", nome: "Hambúrguer", itens: [
    { nome: "Cheeseburguer com fritas", desc: "150g de hambúrguer de filé mignon coberto com queijo, tomate fresco, alface, ovos e bacon. Acompanha batata frita e molho de maionese.", preco: 49.00 },
  ]},

  /* ============================== PIZZARIA ============================== */
  { id: "pizzas-salgadas", grupo: "pizzaria", nome: "Pizzas Salgadas", nota: "Tamanhos pequeno, médio e grande · bordas recheadas e acréscimos opcionais", imagem: "assets/img/pizza-burrata-sm.webp", itens: [
    pizza("À moda", 49.90, 71.90, 90.90),
    pizza("À moda da casa", 48.90, 69.90, 88.90),
    pizza("Alho e óleo", 48.90, 69.90, 88.90),
    pizza("Amorenio", 52.90, 67.90, 92.90),
    pizza("Atum", 48.90, 68.90, 88.90),
    pizza("Bacon", 49.90, 71.90, 89.90),
    pizza("Baiana", 49.90, 72.90, 91.90),
    pizza("Brócolis", 48.90, 69.90, 88.90),
    pizza("Burrata com parma", 69.90, 99.90, 139.90, { imagem: "assets/img/pizza-burrata.webp", destaque: true }), // foto: CONFERIR correspondência
    pizza("Burrata", 52.90, 72.90, 99.90),
    pizza("Buffalo", 52.90, 77.90, 94.90),
    pizza("Calabresa especial", 49.90, 75.90, 91.90),
    pizza("Calabresa com cebola", 48.90, 69.90, 89.90),
    pizza("Calabresa sem cebola", 48.90, 69.90, 89.90),
    pizza("Camarão", 59.90, 89.90, 89.90), // CONFERIR: médio e grande com o mesmo preço no cardápio de origem
    pizza("Cangaceiro nobre", 54.90, 82.90, 122.90),
    pizza("Carne de sol com catupiry", 54.90, 82.90, 122.90),
    pizza("Carne de sol com cream cheese", 54.90, 82.90, 122.90),
    pizza("Colombiana", 49.90, 72.90, 89.90),
    pizza("Cheddar bacon", 48.90, 74.90, 91.90),
    pizza("Donna", 49.90, 71.90, 89.90),
    pizza("Escarola ou rúcula", 48.90, 69.90, 88.90),
    pizza("Filadélfia", 51.90, 79.90, 91.90),
    pizza("Francesa", 48.90, 69.90, 91.90),
    pizza("Frango ao catupiry", 49.90, 71.90, 89.90),
    pizza("Frango ao creme", 49.90, 71.90, 89.90),
    pizza("Frango com bacon", 49.90, 72.90, 91.90),
    pizza("Frango com alho-poró e cream cheese", 49.90, 71.90, 89.90),
    pizza("Genial", 54.90, 81.90, 119.90),
    pizza("Bacon com cream cheese", 49.90, 75.90, 92.90),
    pizza("Camarão empanado", 59.90, 89.90, 130.90),
    pizza("Romesca", 49.90, 74.90, 92.90),
    pizza("Lombinho canadense", 54.90, 75.90, 90.90),
    pizza("Marguerita", 48.90, 59.90, 88.90, { imagem: "assets/img/pizza-tomate.webp" }), // foto: CONFERIR correspondência
    pizza("Mexicana", 48.90, 69.90, 88.90),
    pizza("Mista do chef", 50.90, 75.90, 91.90),
    pizza("Mussarela", 48.90, 69.90, 88.90),
    pizza("Pepperoni", 50.90, 76.90, 93.90),
    pizza("Peruana", 52.90, 78.90, 92.90),
    pizza("Picanha", 54.90, 81.90, 119.90),
    pizza("Portuguesa", 49.90, 71.90, 89.90),
    pizza("Quatro queijos com parmesão", 52.90, 78.90, 89.90),
    pizza("Quatro queijos com catupiry", 52.90, 71.90, 94.90),
    pizza("Rúcula", 48.90, 69.90, 89.90),
    pizza("Siciliana", 50.90, 75.90, 90.90),
    pizza("Strogonoff de filé mignon", 54.90, 81.90, 119.90),
    pizza("Strogonoff de frango", 52.90, 79.90, 109.90),
    pizza("Vegetariana", 48.90, 69.90, 88.90),
  ]},

  { id: "pizzas-doces", grupo: "pizzaria", nome: "Pizzas Doces", imagem: "assets/img/pizza-chocolate-sm.webp", itens: [
    pizzaDoce("Banana", 48.90, 64.90, 84.90),
    pizzaDoce("Banana especial", 48.90, 62.90, 82.90, { info: "Somente inteira" }),
    pizzaDoce("Chocolate com sorvete", 52.90, 69.90, 89.90),
    pizzaDoce("Choconana", 52.90, 67.90, 87.90),
    pizzaDoce("Califórnia", 48.90, 69.90, 89.90),
    pizzaDoce("Nutella com morango", 54.90, 76.90, 94.90, { info: "Somente inteira", imagem: "assets/img/pizza-chocolate.webp" }), // foto: CONFERIR correspondência
    pizzaDoce("Romeu e Julieta", 52.90, 69.90, 89.90),
  ]},

  { id: "bordas", grupo: "pizzaria", nome: "Bordas Recheadas", nota: "Escolha a borda ao adicionar sua pizza", itens:
    BORDAS.itens.map((b) => ({ nome: b.nome, soInfo: true, tamanhos: PMG(b.precos.Pequeno, b.precos["Médio"], b.precos.Grande) })) },

  { id: "acrescimos", grupo: "pizzaria", nome: "Acréscimos", nota: "Escolha os acréscimos ao adicionar sua pizza salgada", itens:
    ACRESCIMOS.itens.map((a) => ({ nome: a.nome, soInfo: true, preco: a.preco })) },

  /* ============================= SOBREMESAS ============================= */
  { id: "sobremesas", grupo: "sobremesas", nome: "Sobremesas", itens: [
    { nome: "Banana flambada com sorvete de creme", preco: 26.90 },
    { nome: "Morango flambado com sorvete de creme", preco: 28.90 },
    { nome: "Petit gâteau", desc: "Com calda de chocolate quente e sorvete de creme.", preco: 28.90 },
    { nome: "Duas bolas de sorvete", desc: "Com calda de chocolate ou morango.", preco: 14.90 },
    { nome: "Café expresso", preco: 7.90 },
  ]},

  /* =============================== BEBIDAS =============================== */
  { id: "soft-drinks", grupo: "bebidas", nome: "Soft Drinks", itens: [
    { nome: "Água mineral", preco: 4.90 },
    { nome: "Água mineral com gás", preco: 5.90 },
    { nome: "Água de coco", tamanhos: [{ nome: "Copo 300ml", preco: 14.90 }, { nome: "Jarra 500ml", preco: 18.90 }] },
    { nome: "Água tônica", preco: 6.90 },
    { nome: "H2OH!", preco: 8.90 },
    { nome: "Refrigerante", tamanhos: [{ nome: "KS", preco: 6.90 }, { nome: "Lata", preco: 7.90 }, { nome: "1 litro", preco: 12.90 }] },
    { nome: "Schweppes Citrus", preco: 1.35 }, // CONFERIR: preço como está no cardápio de origem
    { nome: "Energético", preco: 15.90 },
  ]},

  { id: "sucos", grupo: "bebidas", nome: "Sucos", nota: "Polpas de frutas", itens: [
    { nome: "Acerola", tamanhos: [{ nome: "300ml", preco: 12.90 }, { nome: "500ml", preco: 21.90 }] },
    { nome: "Abacaxi com hortelã", tamanhos: [{ nome: "300ml", preco: 14.90 }, { nome: "500ml", preco: 21.90 }] },
    { nome: "Laranja", tamanhos: [{ nome: "300ml", preco: 12.90 }, { nome: "500ml", preco: 21.90 }] },
    { nome: "Limão", info: "300ml", preco: 12.90 },
    { nome: "Maracujá", info: "300ml", preco: 14.90 },
    { nome: "Morango", info: "300ml", preco: 14.90 },
    { nome: "CDB — caldo de limão", info: "300ml", preco: 10.90 },
  ]},

  { id: "sucos-mix", grupo: "bebidas", nome: "Sucos Mix", itens: [
    { nome: "Limonada suíça com leite condensado", desc: "Limão, leite condensado, água, gelo e açúcar.", preco: 28.90 },
    { nome: "Morango suíço com leite condensado", desc: "Morango, leite condensado, leite e gelo.", preco: 28.90 },
    { nome: "Abacaxi suíço com leite condensado", desc: "Abacaxi, leite condensado, hortelã e gelo.", preco: 27.90 },
  ]},

  { id: "coqueteis-sem-alcool", grupo: "bebidas", nome: "Coquetéis sem Álcool", itens: [
    // CONFERIR: o cardápio de origem estava incompleto nesta categoria
    { nome: "Coquetel de frutas sem álcool — morango", desc: "Com leite condensado.", pendente: true },
  ]},

  { id: "cervejas", grupo: "bebidas", nome: "Cervejas", itens: [
    { nome: "Heineken long neck", preco: 13.90 },
    { nome: "Budweiser long neck", preco: 13.90 },
    { nome: "Stella Artois long neck", preco: 13.90 },
    { nome: "Caracu lata", preco: 8.90 },
    { nome: "Brahma Zero lata", preco: 8.90 },
    { nome: "Skol 600ml", preco: 12.90 },
    { nome: "Antarctica Original 600ml", preco: 15.90 },
    { nome: "Heineken 600ml", preco: 16.90 },
    { nome: "Amstel 600ml", preco: 15.90 },
    { nome: "Chopp Brahma 300ml", preco: 11.90 },
  ]},

  { id: "destilados", grupo: "bebidas", nome: "Destilados", itens: [
    { nome: "Smirnoff Ice", preco: 15.90 },
    { nome: "Keep Cooler", preco: 11.90 },
    { nome: "Vodka Absolut", preco: 15.90 },
    { nome: "Vodka Smirnoff", preco: 11.90 },
    { nome: "Martini", preco: 19.90 },
    { nome: "Campari", preco: 15.90 },
    { nome: "Gin", preco: 11.90 },
    { nome: "Rum Montilla", preco: 11.90 },
    { nome: "Saquê", preco: 13.90 },
    { nome: "Tequila prata", preco: 16.90 },
    { nome: "Tequila ouro", preco: 16.90 },
    { nome: "Tequila prata", preco: 19.90 }, // CONFERIR: aparece duas vezes com preços diferentes
    { nome: "Gin Tanqueray", preco: 19.90 },
  ]},

  { id: "digestivos", grupo: "bebidas", nome: "Digestivos", itens: [
    { nome: "Cachaça Seleta", preco: 11.90 },
    { nome: "Cachaça Ypióca", preco: 19.90 },
    { nome: "Steinhäger", preco: 13.00 },
    { nome: "Saint Rémy", preco: 10.90 },
    { nome: "Licor", desc: "Frangelico, Amarula, Cointreau ou Licor 43.", preco: 22.00 },
    { nome: "Taça de vinho", preco: 18.90 },
  ]},

  { id: "whisky", grupo: "bebidas", nome: "Whisky", itens: [
    { nome: "Red Label", info: "8 anos", tamanhos: DOSE(28.90, 219.90) },
    { nome: "Black Label", info: "12 anos", tamanhos: DOSE(26.90, 296.90) },
    { nome: "Grand Old Parr", tamanhos: DOSE(28.00, 290.90) },
    { nome: "Chivas", info: "12 anos", tamanhos: DOSE(31.90, 360.00) },
    { nome: "Buchanan's", info: "12 anos", tamanhos: DOSE(26.90, 320.00) },
  ]},

  { id: "caipifrutas", grupo: "bebidas", nome: "Caipifrutas", nota: "Elaboradas com 2 doses (vodka nacional, cachaça ou saquê nacional)", itens: [
    { nome: "Caipifrutas vermelhas", desc: "2 doses de vodka, morango, acerola e gelo.", preco: 29.90 },
    { nome: "Caipimorango", desc: "2 doses de vodka, morango, limão, gelo e açúcar.", preco: 29.90 },
    { nome: "Caipimaçã verde", desc: "2 doses de vodka, maçã verde, açúcar e gelo.", preco: 29.90 },
    { nome: "Caipicoco", desc: "2 doses de vodka, leite de coco, licor de coco, leite condensado e gelo.", preco: 29.90 },
    { nome: "Caipikiwi", desc: "2 doses de vodka, kiwi, limão, gelo, açúcar e sal.", preco: 35.00 },
    { nome: "Caipimaracujá", desc: "2 doses de vodka, maracujá, limão, açúcar e gelo.", preco: 29.90 },
    { nome: "Caipisaquê", desc: "Morango com pimenta dedo-de-moça, açúcar e gelo.", preco: 29.90 },
    { nome: "Caipiabacaxi", desc: "2 doses de vodka, abacaxi, limão, açúcar e gelo.", preco: 25.90 },
    { nome: "Caipilimão", desc: "2 doses de cachaça, limão, açúcar e gelo.", preco: 19.90 },
    { nome: "Caipiroska", desc: "Limão, açúcar, vodka e gelo.", preco: 19.90 },
    { nome: "Caipirejo", desc: "Limão, açúcar, gelo e sal na borda.", preco: 22.90 },
    { nome: "Substitua sua vodka", info: "Preço por dose", soInfo: true, tamanhos: [
      { nome: "Absolut ou saquê importado", preco: 15.90 }, { nome: "Cachaça ou Seleta", preco: 13.90 },
      { nome: "Cachaça Ypióca", preco: 19.90 }, { nome: "Steinhäger", preco: 19.90 },
    ]},
  ]},

  { id: "caipis-gourmet", grupo: "bebidas", nome: "Caipi's Gourmet", nota: "Elaboradas com 1 dose de vodka Absolut", itens: [
    { nome: "Ópera", desc: "Kiwi, uva verde, maçã verde, xarope de maçã verde, hortelã e vodka Absolut.", preco: 32.90 },
    { nome: "Tropicália", desc: "Manga, abacaxi, maracujá e vodka Absolut.", preco: 32.90 },
    { nome: "Siciliana", desc: "Morango, limão-siciliano e vodka Absolut.", preco: 32.90 },
    { nome: "Honolulu", desc: "Morango, abacaxi, limão-siciliano, gengibre e vodka Absolut.", preco: 32.90 },
    { nome: "Apple Martini", desc: "Vodka, maçã verde, xarope de maçã verde e toque de limão.", preco: 29.90 },
    { nome: "Negroni", desc: "Gin, Campari e vermute rosso. Decorado com casca de laranja.", preco: 36.90 },
    { nome: "Mojito", desc: "Açúcar refinado, hortelã, limão, soda, gelo e rum.", preco: 29.90 },
  ]},

  { id: "coqueteis", grupo: "bebidas", nome: "Coquetéis", itens: [
    { nome: "Moscow Mule", desc: "Vodka, suco de limão, gengibre, espuma de gengibre e limão.", preco: 33.90 },
    { nome: "Gin tônica", desc: "Gin Tanqueray, água tônica, limão-siciliano e alecrim.", preco: 31.90 },
    { nome: "Margarita", desc: "Tequila, licor blue e suco de limão.", preco: 25.90 },
    { nome: "Aperol Spritz", desc: "Aperol, espumante, soda limonada e laranja.", preco: 31.90 },
    { nome: "Gin tônica de frutas vermelhas", desc: "Gin Tanqueray, água tônica, infusão de chá de frutas vermelhas e morango.", preco: 34.90 },
    { nome: "Cozumel", desc: "Cerveja gelada, suco de limão, borda de sal e gelo.", preco: 18.90 },
    { nome: "Piña Colada", desc: "Rum, suco de abacaxi, leite de coco, leite condensado e gelo.", preco: 29.90 },
    { nome: "Blue Martini", desc: "Vodka, limão e curaçao blue.", preco: 25.90 },
  ]},
];
