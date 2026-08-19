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
  js/main.js          # menu mobile, scroll reveal, nav ativa
  logo/               # SVGs da marca (branco, petróleo, prata)
  img/                # coloque aqui as fotos reais (ver abaixo)
identidade/           # manual de marca original (referência)
```

## Como visualizar localmente

Abra o `index.html` no navegador, ou rode um servidor simples:

```bash
npx serve .
```

## Personalização

### Trocar as imagens (placeholders)
Os blocos com o rótulo tracejado `IMAGEM — substituir` são placeholders. Para usar
fotos reais:

1. Coloque as fotos em `assets/img/` (ex.: `hero.jpg`, `sobre.jpg`, `case-1.jpg`).
2. **Hero (foto do técnico):** no `index.html`, no elemento
   `<img class="hero__photo" src="" ... hidden />`, defina o `src` e remova o
   atributo `hidden`:
   ```html
   <img class="hero__photo" src="assets/img/hero.jpg" alt="Técnico em manutenção" />
   ```
   A foto entra à direita e o degradê escuro (`.hero__scrim`) já faz o blend com o
   texto à esquerda — igual ao layout de referência.
3. **Outros slots (sobre / cases):** adicione uma `<img>` cobrindo a área, ex.:
   ```html
   <div class="about__media" data-placeholder="...">
     <img src="assets/img/sobre.jpg" alt="Equipe" style="width:100%;height:100%;object-fit:cover" />
   </div>
   ```
4. Para remover o rótulo tracejado, apague o atributo `data-placeholder` do bloco.

Slots de imagem: **hero** (`.hero__photo`), **sobre** (`.about__media`), **cases**
(`.case`, 3 blocos).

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
