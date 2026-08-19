# RS Soluções em Manutenção — Site

Site institucional (landing page) da **RS Soluções em Manutenção** — manutenção
preventiva e corretiva em climatização, refrigeração e equipamentos.

Site estático em **HTML/CSS/JS puro**, sem build. Basta abrir `index.html` ou
hospedar a pasta em qualquer serviço estático.

## Estrutura

```
index.html            # página única (seções por âncora)
favicon.svg           # símbolo da marca
assets/
  css/styles.css      # design system e estilos
  js/main.js          # menu mobile, scroll reveal, nav, carrosséis
  logo/               # SVGs da marca (branco, petróleo, prata)
  img/                # imagens usadas nos cases
  hero-carrossel/     # imagens do carrossel do HERO (solte 1 ou várias)
  about-carrossel/    # imagens do carrossel do SOBRE (solte 1 ou várias)
scripts/
  gerar-manifests.mjs # atualiza os manifest.json dos carrosséis
identidade/           # manual de marca original (referência)
```

## Como visualizar localmente

Abra o `index.html` no navegador, ou rode um servidor simples:

```bash
npx serve .
```

## Personalização

### Imagens dos carrosséis (Hero e Sobre)
As imagens de cada carrossel ficam em pastas dedicadas. **Basta soltar 1 ou várias
imagens** (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`) na pasta:

- Carrossel do **Hero** → `assets/hero-carrossel/`
- Carrossel do **Sobre Nós** → `assets/about-carrossel/`

Regras:
- Com **1 imagem**, o carrossel mostra só ela (sem setas/dots).
- Com **2+**, aparecem as setas ‹ ›, os dots e o autoplay; no celular passa com swipe.
- A **ordem** é alfabética. Para controlar, prefixe com números: `01-foto.jpg`,
  `02-foto.jpg`, `03-foto.jpg`.

**Importante para o deploy:** em desenvolvimento (`npx serve`) o site lê a pasta
automaticamente. Em hospedagem estática (Netlify/Vercel/GitHub Pages) não há listagem
de pasta, então o site usa o arquivo `manifest.json` de cada pasta. Depois de
adicionar/remover imagens, atualize os manifests antes de publicar:

```bash
node scripts/gerar-manifests.mjs
```

(ou edite manualmente o `manifest.json` da pasta — é só uma lista dos nomes dos arquivos.)

### Imagens dos cases
Ficam em `assets/img/` e são referenciadas diretamente no `index.html`
(3 blocos `.case`). Para trocar, substitua o arquivo ou ajuste o `src`.

### Dados de contato
Telefone, e-mail, Instagram e o número do WhatsApp estão no `index.html`. O WhatsApp
usa o formato `https://wa.me/5547988861818?text=...`. Para trocar o número, substitua
`5547988861818` (DDI 55 + DDD 47 + número, sem símbolos) em todos os links.

### Números/estatísticas
Ajuste os valores em `.stats` (seção Cases) no `index.html` conforme os dados reais.

### Cores e tipografia
Definidas em `assets/css/styles.css` (`:root`), conforme o manual de marca:
Azul Petróleo `#354A55`, Navy `#2C3E48`, Prata `#B7B7B7`, Branco `#FFFFFF`.
Fonte **Poppins** (via Google Fonts).

## Deploy

Serviço estático (nenhuma configuração especial):

- **Netlify / Vercel:** arraste a pasta ou conecte o repositório; publish directory = raiz.
- **GitHub Pages:** publique a pasta na branch do Pages.

---
© RS Soluções em Manutenção — *Eficiência que move seu negócio.*
