# Mirtilos Goiás — Splash Page

Landing page única, otimizada para mobile, com vídeo de fundo em loop, logo
centralizada e dois botões de venda (varejo via WhatsApp, atacado via
formulário por e-mail).

## Estrutura

```
index.html              página única
styles.css              estilos (tokens de cor/tipografia no topo do arquivo)
script.js               modal do formulário + envio por e-mail
assets/
  logo.png / logo.webp  sua logomarca (já incluída e otimizada)
  poster.jpg            imagem de capa enquanto o vídeo carrega (placeholder — troque se quiser)
video/
  README.md             instruções de como adicionar o vídeo de fundo
  (adicione aqui: background.mp4 e, se possível, background.webm)
```

## 1. Antes de publicar: adicione o vídeo

A página está pronta, mas **não tem vídeo ainda** — veja `video/README.md`
para as instruções completas de formato e compressão. Sem o vídeo, a página
funciona normalmente e mostra a imagem de capa (`assets/poster.jpg`) no lugar.

## 2. Configure o formulário de atacado (FormSubmit)

O botão **Vendas Atacado** abre um formulário que envia por e-mail para
`mirtilosgoias@gmail.com`, usando o serviço gratuito [FormSubmit](https://formsubmit.co/)
— não exige conta, backend ou chave de API.

**Passo único de ativação:** na primeira vez que alguém enviar o formulário,
o FormSubmit manda um e-mail de confirmação para `mirtilosgoias@gmail.com`
pedindo para clicar em "Confirmar". A partir desse clique, todos os próximos
envios chegam direto na caixa de entrada, sem nenhuma etapa extra. Recomendo
fazer esse teste você mesmo assim que publicar o site, preenchendo o
formulário uma vez e confirmando o e-mail.

Se um dia precisar trocar o e-mail de destino, edite esta linha em
`script.js`:

```js
var FORM_ENDPOINT = "https://formsubmit.co/ajax/mirtilosgoias@gmail.com";
```

## 3. Publicar no GitHub Pages

1. Crie um repositório no GitHub (pode ser público) e suba todos estes
   arquivos mantendo a mesma estrutura de pastas.
2. No repositório, vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` (ou `master`) e a pasta `/root`.
4. Salve. Em alguns minutos o GitHub mostra o link, algo como:
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`
5. (Opcional) Em **Settings → Pages → Custom domain**, você pode apontar um
   domínio próprio, como `mirtilosgoias.com.br`.

## 4. Botão de Varejo (WhatsApp)

Já está configurado para abrir uma conversa direta em:
`https://wa.me/556196678895`. Para trocar o número no futuro, edite o
atributo `href` do botão `Vendas Varejo` em `index.html`.

## Personalização rápida

- **Cores/tipografia:** todas as variáveis de cor e fonte ficam no topo de
  `styles.css` (bloco `:root`), fáceis de ajustar.
- **Frase de efeito:** o texto "Colhidos maduros. Entregues frescos." fica
  na tag `<p class="tagline">` em `index.html`.
- **Campos do formulário:** para adicionar/remover campos, edite o bloco
  `<form id="wholesaleForm">` em `index.html` — cada campo precisa de um
  `name` (é esse nome que aparece no e-mail recebido).
