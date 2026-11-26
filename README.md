# Landing page Viva Doces

Site publicado: https://lvisentin.github.io/viva-doces/

Para ver no computador, abra `index.html` no navegador. Toda alteração enviada para a branch `main` é publicada sozinha pelo GitHub Pages em 1 a 2 minutos.

## Estrutura
```
index.html      → textos e seções
css/style.css   → visual (cores e fontes no topo, em :root)
js/main.js      → WhatsApp, menu, animações, calculadora, FAQ
img/            → fotos
```

## Como editar

**WhatsApp:** em `js/main.js`, mude `CONFIG.whatsapp` (só dígitos, com 55 + DDD) e `mensagemPadrao`.
Cada botão com `data-wa="..."` envia a mensagem escrita ali; `data-wa=""` usa a padrão.

**Cores e fontes:** em `css/style.css`, bloco `:root` no início.

**Textos:** direto no `index.html`; cada seção começa com um comentário `<!-- ==== NOME ==== -->`.

**Fotos:** salve na pasta `img/` com estes nomes (WebP ou troque a extensão no HTML). Enquanto a foto não existir, aparece um espaço rosa com a descrição.

| Arquivo | Onde aparece | Formato sugerido |
|---|---|---|
| hero.webp | Topo da página | vertical 4:5, ~800×1000 |
| cardapio-tradicionais.webp | Cardápio | 4:5 ou quadrado |
| cardapio-sobremesas.webp | Cardápio | 4:5 ou quadrado |
| cardapio-morango.webp | Cardápio | 4:5 ou quadrado |
| cardapio-gourmet.webp | Cardápio | 4:5 ou quadrado |
| galeria-1.webp | Galeria (foto alta) | vertical |
| galeria-2.webp … galeria-5.webp | Galeria | quadrado |
| quem-faz.webp | Quem faz | vertical 4:5 |
| og-image.jpg | Prévia ao compartilhar o link | 1200×630 |

Comprima as fotos (ex.: squoosh.app) para menos de 200 KB cada.

**Depoimentos:** a seção está oculta. No `index.html`, procure `id="depoimentos"`, preencha os textos e apague o atributo `hidden`.

**Endereço:** o site está em https://lvisentin.github.io/viva-doces/. Se trocar para um domínio próprio, ajuste `canonical`, `og:url` e `og:image` no `<head>`.

## Logo
- `img/logo-brigadeiro.png`: ícone do cabeçalho, do rodapé e da aba do navegador.
- `img/logo-viva-doces.png`: logo completa com fundo transparente. Não está em uso porque traz impresso um telefone (15 99760-2709) diferente dos usados no site.

## Telefones
- Principal (todos os botões): +55 15 99794-0812, em `js/main.js` → `CONFIG.whatsapp`.
- Secundário (só no rodapé): +55 15 99617-0804, direto no `index.html`.
