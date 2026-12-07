/* =========================================================================
   VIA FILADÉLFIA — CONFIGURAÇÃO E CARDÁPIO
   -------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado para atualizar o site.

   Regras usadas na montagem:
   - Nenhum produto, preço, tamanho ou ingrediente foi inventado.
   - Itens sem preço confirmado ficam com `pendente: true` — no site eles
     aparecem com a foto real e um botão "Consultar pelo WhatsApp", em vez
     de "Adicionar ao pedido".
   - Campos de contato vazios ("") não aparecem para o cliente. Enquanto
     `mostrarPendencias` for true, o site exibe um aviso discreto
     "[a preencher]" para facilitar a revisão.
   ========================================================================= */

window.VF_CONFIG = {
  nome: "Via Filadélfia",
  subtitulo: "Restaurante & Pizzaria",

  // WhatsApp que recebe os pedidos — apenas dígitos, com DDI 55 + DDD.
  // Ex.: "5511999998888". Enquanto vazio, o pedido abre o WhatsApp para
  // o cliente escolher o contato (wa.me sem número).
  whatsapp: "",

  instagram: "",            // Ex.: "https://instagram.com/perfil"
  instagramUsuario: "",     // Ex.: "@perfil"
  endereco: "",             // Ex.: "Rua Exemplo, 123 — Bairro, Cidade/UF"
  mapsUrl: "",              // Link do Google Maps (opcional)
  telefone: "",             // Telefone fixo (opcional)
  horarios: [
    // { dias: "Terça a domingo", horas: "18h às 23h" },
  ],

  // Mostra marcações "[a preencher]" nos campos ainda vazios.
  // Mude para false antes de publicar oficialmente.
  mostrarPendencias: true,
};

/* -------------------------------------------------------------------------
   CATEGORIAS
   - id: usado na URL (#cardapio/pizzas)
   - imagem: foto usada no separador da categoria (opcional)
   ------------------------------------------------------------------------- */
window.VF_CATEGORIAS = [
  { id: "pizzas",    nome: "Pizzas",             frase: "Do forno para a sua mesa",  imagem: "assets/img/pizza-forno-sm.webp" },
  { id: "pratos",    nome: "Pratos Executivos",  frase: "A cozinha do restaurante",  imagem: "assets/img/prato-panela-sm.webp" },
  { id: "petiscos",  nome: "Petiscos",           frase: "Para dividir à mesa",       imagem: "assets/img/prato-linguica-sm.webp" },
  { id: "sobremesas",nome: "Sobremesas",         frase: "O final doce",              imagem: "assets/img/pizza-chocolate-sm.webp" },
  { id: "bebidas",   nome: "Bebidas",            frase: "Para acompanhar",           imagem: "" },
];

/* -------------------------------------------------------------------------
   PRODUTOS
   Campos aceitos:
     id, categoria, nome, descricao, preco (número),
     imagem, destaque (bool), info (texto curto: "10 unidades", "serve 2"…),
     tamanhos:   [{ nome: "Média", preco: 59.9 }, …]  → substitui `preco`
     adicionais: [{ nome: "Borda recheada", preco: 8 }, …]
     pendente:   true → nome/preço ainda não confirmados

   Exemplo de pizza (quando os dados oficiais estiverem disponíveis):
   {
     id: "pizza-exemplo", categoria: "pizzas", nome: "Nome do sabor",
     descricao: "Ingredientes…", imagem: "assets/img/pizza-tomate.webp",
     tamanhos: [ { nome: "Média", preco: 0 }, { nome: "Grande", preco: 0 } ],
     adicionais: [ { nome: "Borda recheada", preco: 0 } ]
   }
   ------------------------------------------------------------------------- */
window.VF_PRODUTOS = [
  /* ---------- PETISCOS — dados confirmados do cardápio atual ---------- */
  { id: "torresmo", categoria: "petiscos", nome: "Torresmo", descricao: "", preco: 19.90 },
  { id: "batata-frita", categoria: "petiscos", nome: "Batata frita", descricao: "", preco: 26.90 },
  { id: "batata-especial", categoria: "petiscos", nome: "Batata frita especial", descricao: "Com bacon e mussarela.", preco: 34.90, destaque: true },
  { id: "bolinho-queijo", categoria: "petiscos", nome: "Bolinho de queijo", descricao: "Acompanha molho tártaro.", info: "10 unidades", preco: 32.90 },
  { id: "bolinho-macaxeira", categoria: "petiscos", nome: "Bolinho de macaxeira com carne de sol", descricao: "", info: "10 unidades", preco: 38.90, destaque: true },

  /* ---------- FOTOS REAIS — nome e preço a confirmar ---------- */
  { id: "pend-prato-panela", categoria: "pratos", pendente: true, imagem: "assets/img/prato-panela.webp", alt: "Prato servido em panela de ferro com arroz, carne, queijo e banana" },
  { id: "pend-prato-frigideira", categoria: "pratos", pendente: true, imagem: "assets/img/prato-frigideira.webp", alt: "Carne grelhada com arroz, batata palha, pastel e molho servidos em frigideira" },
  { id: "pend-prato-risoto", categoria: "pratos", pendente: true, imagem: "assets/img/prato-risoto.webp", alt: "Arroz cremoso com carne e cogumelos em prato branco" },
  { id: "pend-petisco-linguica", categoria: "petiscos", pendente: true, imagem: "assets/img/prato-linguica.webp", alt: "Linguiça grelhada com tomates, queijo e banana na chapa" },

  { id: "pend-pizza-burrata", categoria: "pizzas", pendente: true, imagem: "assets/img/pizza-burrata.webp", alt: "Pizza com burrata, tomates-cereja, folhas e pesto" },
  { id: "pend-pizza-burrata-camarao", categoria: "pizzas", pendente: true, imagem: "assets/img/pizza-burrata-camarao.webp", alt: "Pizza meio a meio com burrata e camarões empanados" },
  { id: "pend-pizza-tomate", categoria: "pizzas", pendente: true, imagem: "assets/img/pizza-tomate.webp", alt: "Pizza com rodelas de tomate, queijo e manjericão" },
  { id: "pend-pizza-banana", categoria: "pizzas", pendente: true, imagem: "assets/img/pizza-banana.webp", alt: "Pizza com carne desfiada, queijo e banana" },
  { id: "pend-pizza-meio", categoria: "pizzas", pendente: true, imagem: "assets/img/pizza-meio-a-meio.webp", alt: "Pizza meio a meio com banana e calabresa com cebola" },
  { id: "pend-pizza-chocolate", categoria: "sobremesas", pendente: true, imagem: "assets/img/pizza-chocolate.webp", alt: "Pizza doce de chocolate com morangos" },
];
