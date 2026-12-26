# Studio Essência — Estética e Bem-Estar (demonstração)

Demo de site institucional para studio de estética, criada pela **Andrade Vixtor**
para apresentação a prospect. Nome, logo e textos são **fictícios** — nenhum dado
real da prospect está no código.

## Estrutura

```
studio-essencia/
├── index.html              → página única (hero, sobre, tratamentos, como funciona, contato)
├── assets/
│   ├── css/style.css       → todo o visual (identidade bege + dourado, comentado por seção)
│   ├── js/main.js          → menu mobile + animação de entrada
│   └── img/logo-simbolo.svg→ monograma fictício "SE" (favicon)
└── README.md               → este arquivo
```

## Como transformar em site real da cliente

1. **Nome** — procure por `Studio Essência` no `index.html` (título, cabeçalho,
   textos e rodapé) e troque pelo nome real. Ajuste também o `<title>` e a
   `<meta name="description">`.
2. **WhatsApp** — procure por `PLACEHOLDER` no `index.html`. Todos os botões usam
   `https://wa.me/5500000000000?...`; troque `5500000000000` pelo número real
   (55 + DDD + número, só dígitos). A mensagem pré-preenchida já vai por tratamento.
3. **Logo** — substitua `assets/img/logo-simbolo.svg` pela logo real mantendo o
   nome do arquivo, e troque o SVG inline dentro de `.marca-simbolo` no
   cabeçalho do `index.html` (ou aponte para a imagem com `<img>`).
4. **Fotos** — a demo não usa fotos (só gradientes e SVG). Para adicionar fotos
   reais do espaço/procedimentos, salve em `assets/img/` e insira no HTML onde
   quiser (hero e seção "O studio" são os lugares naturais). Comprima antes
   (JPG/WebP, largura máx. ~1600px) para o site abrir rápido no celular.
5. **Preços** — a demo não mostra valores (chamada é "agendar avaliação", como no
   perfil). Se a cliente quiser exibir preços, adicione um `<p class="preco">`
   dentro de cada `.card` no `index.html` e estilize em `style.css`.
6. **Endereço/horários** — a seção de localização mostra só a cidade. Com o
   fechamento, adicione endereço completo, horários e, se quiser, mapa incorporado.
7. **Cores/fontes** — ficam nas variáveis no topo de `assets/css/style.css`
   (`--bege`, `--dourado`, `--marrom`, `--fonte-titulo`...). Trocar ali muda o
   site inteiro.

## Como publicar

Site estático puro (HTML/CSS/JS, sem build). Opções:

- **Netlify** (fluxo atual da Andrade Vixtor): criar repositório no GitHub com
  esta pasta, importar no Netlify sem comando de build, diretório de publicação
  na raiz. Push na `main` republica sozinho.
- **Arrastar e soltar**: em app.netlify.com, arrastar a pasta `studio-essencia`
  para deploy manual rápido (bom para mostrar a demo antes do fechamento).
- **Domínio próprio**: registrar (ex.: Registro.br), apontar no Netlify em
  *Domain management* e ativar o HTTPS gratuito.

## Observações

- Responsivo mobile-first; menu hambúrguer no celular, menu completo no desktop.
- Animação de entrada leve, respeita `prefers-reduced-motion` e funciona sem JS.
- Botão flutuante de WhatsApp em todas as telas.
- Rodapé traz o crédito "Demonstração criada pela Andrade Vixtor" — remover ou
  manter discreto após o fechamento, conforme combinado com a cliente.
