# Central Motos Parazinho · landing page

Site estático (HTML, CSS e JS puros, sem build). Basta subir a pasta para qualquer hospedagem estática (Netlify, Vercel, Hostinger, GitHub Pages).

## Antes de publicar

| Item | Onde | Situação |
|---|---|---|
| Canal de contato | `main.js` → `CONFIG` | **Decidido: Instagram.** Todos os botões de contato abrem o Direct da loja (`ig.me/m/centralmotosparazinho`). Se um dia quiser WhatsApp, basta preencher `CONFIG.whatsapp` (ex.: `5588999999999`) e os botões mudam sozinhos. |
| Número 788 do endereço | `index.html` (seção A loja, rodapé e JSON-LD). O botão Como chegar já usa o link oficial do Google Maps da loja | **Confirmar com a loja.** O Instagram mostra só "Rua da Independência, Parazinho, Granja, Ceará". |
| Domínio | Troque `SEU-DOMINIO.com.br` em `index.html`, `robots.txt` e `sitemap.xml` | Pendente |
| Logo em alta resolução | `assets/img/logo-150.webp` / `.png`, `favicon-32.png`, `apple-touch-icon.png` | A única versão pública é a foto de perfil, de 150 px. Peça o arquivo original (PNG ou SVG) e substitua. |
| Uso das fotos de clientes | Vitrine | As fotos são posts públicos da loja, mas mostram clientes. Confirme com a loja se pode usar no site. |
| Preço da Start 160 | `main.js` → `MOTOS[0].price` | Valor publicado pela loja em 21/12/2026 (R$ 12.900). Atualize ou troque por `null` ("Sob consulta"). |
| Horário de atendimento | `index.html`, seção A loja | Não divulgado; o site pede para confirmar pelo atendimento. |

## Como atualizar a vitrine

Edite o array `MOTOS` em `main.js`. Cada moto tem `model`, `year`, `status` (`"consulta"` ou `"vendida"`), `date`, `price`, `specs`, `img`, `post` e `alt`.
Para uma foto nova, salve duas versões em `assets/img/` com o mesmo nome: `nome-480.webp` e `nome-800.webp`, no formato 4:5.

## Origem do conteúdo

Tudo veio do Instagram público @centralmotosparazinho, consultado em 23/12/2026:
bio (formas de pagamento, endereço), 12 publicações mais recentes (modelos, anos, modalidade repasse, venda online com sinal, aviso de garantia) e as fotos.
Os originais baixados estão em `assets/instagram-raw/` (não precisam ir para o servidor).

Nenhum depoimento, avaliação, taxa, parcela ou garantia foi inventado.
