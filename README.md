# Via Filadélfia — Restaurante & Pizzaria

Site institucional + cardápio digital com pedidos pelo WhatsApp.
HTML, CSS e JavaScript puros: sem build e sem dependências. Basta publicar a pasta
(GitHub Pages, Netlify, Vercel, hospedagem comum).

## Estrutura

```
index.html              página única: início, restaurante, destaques, pizzaria, cardápio, nosso espaço, contato
assets/css/style.css    identidade visual, animações e responsividade
assets/js/menu-data.js  ★ CONFIGURAÇÃO E CARDÁPIO — o único arquivo a editar
assets/js/app.js        cardápio, busca, carrinho, WhatsApp, animações
assets/img/             fotografias reais (recortadas e otimizadas em WebP)
```

## Testar localmente

```bash
python3 -m http.server 8000   # abra http://localhost:8000
```

## Dados do cardápio

Fonte: cardápio digital atual (livemenu), perfil do Instagram e WhatsApp Business.
São 33 categorias e 255 itens, organizados em 4 abas: Restaurante, Pizzas, Sobremesas e Bebidas.

### Pontos a conferir (marcados com `CONFERIR` em `menu-data.js`)

- Horário: o Instagram diz "a partir das 18h"; o WhatsApp Business mostra 17:00–23:59.
- Pizza de Camarão: médio e grande com o mesmo preço (R$ 89,90).
- Schweppes Citrus: R$ 1,35.
- Tequila Prata aparece duas vezes (R$ 16,90 e R$ 19,90).
- Coquetéis sem álcool: o cardápio de origem estava cortado. Só há um item, e sem preço.
- Fotos associadas a produtos: Tábua Filadélfia, Risoto de filé com funghi, Pizza Burrata com parma,
  Marguerita e Nutella com morango. Confirme se as fotos são desses pratos.

## Como cadastrar um produto

```js
// dentro de "itens" de uma categoria em VF_CARDAPIO
{ nome: "Nome", desc: "Ingredientes…",
  imagem: "assets/img/pizza-tomate.webp",          // opcional (gere também o -sm.webp)
  tamanhos: [{ nome: "Média", preco: 49.9 }, { nome: "Grande", preco: 59.9 }],
  opcoes: [BORDAS, ACRESCIMOS] }   // grupos de opções; bordas têm preço por tamanho
```

Produtos sem tamanhos usam `preco`. Itens com mais de um tamanho ou com opções
abrem uma janela de escolha. Os itens simples entram direto no pedido.
Para uma pizza nova, use o atalho `pizza("Nome", P, M, G)`.

## Funcionalidades

- Cardápio por categorias, com chips fixos e rolagem automática, busca sem acento e link direto (`#cardapio-pizzas-salgadas`, `#cardapio-bebidas`).
- Pedido com tamanho, adicionais, observação e quantidade. Total automático, salvo no navegador.
- Mensagem do pedido formatada e enviada pelo WhatsApp.
- Animações de entrada, parallax leve e microinterações. Tudo respeita `prefers-reduced-motion`.
- Visual escuro (bordô, madeira e dourado), com molduras, ícones de traço por categoria, banners fotográficos por seção e destaques com foto (gerados dos itens que têm `imagem`).
- Mobile first: menu em tela cheia, janela de produto deslizando de baixo, barra fixa do pedido.

## Regras de conteúdo

Nenhum produto, preço, ingrediente ou dado comercial foi inventado: tudo vem do cardápio
e dos perfis (Instagram e WhatsApp Business) enviados pelo restaurante. As fotos são reais
(pratos, forno, letreiro, fachada e o logotipo). Foram feitos apenas recorte, enquadramento,
leve ajuste de contraste e a remoção de elementos de interface das capturas de tela.
Ícones e ornamentos são ilustrações em traço, sem se passar por fotografia.

## Versão de demonstração protegida (para apresentar antes da venda)

```
cd demo
npm install                 # só na primeira vez
node build.mjs              # gera ../dist-demo, expira em 30 dias
node build.mjs saida 15     # pasta e prazo (dias) personalizados
```

O pacote gerado tem faixa "Demonstração", marca-d'água e prévia do pedido sem envio ao
WhatsApp. Todo o JavaScript (cardápio incluído) vai num único arquivo ofuscado, CSS e HTML
compactados, expira na data calculada, não funciona salvo no computador e bloqueia clique
direito, seleção, cópia, salvar, imprimir e atalhos de inspeção. Nenhum site impede 100% a
cópia, mas a cópia fica ilegível e para de funcionar. O site oficial não muda.
