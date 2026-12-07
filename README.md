# Via Filadélfia — Restaurante & Pizzaria

Site institucional + cardápio digital com pedidos pelo WhatsApp.
HTML, CSS e JavaScript puros: sem build e sem dependências. Basta publicar a pasta
(GitHub Pages, Netlify, Vercel, hospedagem comum).

## Estrutura

```
index.html              página única: início, restaurante, pizzaria, cardápio, contato
assets/css/style.css    identidade visual, animações e responsividade
assets/js/menu-data.js  ★ CONFIGURAÇÃO E CARDÁPIO — o único arquivo a editar
assets/js/app.js        cardápio, busca, carrinho, WhatsApp, animações
assets/img/             fotografias reais (recortadas e otimizadas em WebP)
```

## Testar localmente

```bash
python3 -m http.server 8000   # abra http://localhost:8000
```

## Pendências para preencher (em `assets/js/menu-data.js`)

| Item | Onde |
|---|---|
| Número do WhatsApp que recebe os pedidos | `VF_CONFIG.whatsapp` (ex.: `"5511999998888"`) |
| Instagram | `VF_CONFIG.instagram` / `instagramUsuario` |
| Endereço e link do Maps | `VF_CONFIG.endereco` / `mapsUrl` |
| Horários de funcionamento | `VF_CONFIG.horarios` |
| Sabores, tamanhos e preços das pizzas | `VF_PRODUTOS` (categoria `pizzas`) |
| Pratos executivos, sobremesas e bebidas | `VF_PRODUTOS` |
| Nome e preço dos pratos fotografados | itens com `pendente: true` |

Enquanto `VF_CONFIG.mostrarPendencias` for `true`, os campos vazios aparecem como
"[a preencher]". Mude para `false` antes de divulgar o site.

Sem número configurado, o botão "Finalizar pelo WhatsApp" abre o WhatsApp para o
cliente escolher o contato, e o carrinho mostra um aviso.

## Como cadastrar um produto

```js
{ id: "pizza-x", categoria: "pizzas", nome: "Nome", descricao: "Ingredientes…",
  imagem: "assets/img/pizza-tomate.webp",          // opcional (gere também o -sm.webp)
  tamanhos: [{ nome: "Média", preco: 49.9 }, { nome: "Grande", preco: 59.9 }],
  adicionais: [{ nome: "Borda recheada", preco: 8 }] }
```

Produtos sem tamanhos usam `preco`. Itens com mais de um tamanho ou com adicionais
abrem uma janela de opções. Os itens simples entram direto no pedido.

## Funcionalidades

- Cardápio por categorias, com chips fixos e rolagem automática, busca sem acento e link direto (`#cardapio/pizzas`).
- Pedido com tamanho, adicionais, observação e quantidade. Total automático, salvo no navegador.
- Mensagem do pedido formatada e enviada pelo WhatsApp.
- Animações de entrada, parallax leve e microinterações. Tudo respeita `prefers-reduced-motion`.
- Mobile first: menu em tela cheia, janela de produto deslizando de baixo, barra fixa do pedido.

## Regras de conteúdo

Nenhum produto, preço, ingrediente ou dado comercial foi inventado. Os únicos preços
cadastrados são os petiscos confirmados. As fotos dos pratos são reais. O site
trabalhou apenas recorte, enquadramento e um leve ajuste de contraste.
