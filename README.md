# O Baralho dos Seis

Quiz de *Crônicas do Mar Áster*. O jogador responde 16 perguntas sobre o personagem e recebe:
- a **ilha** de onde ele vem (nome, título e uma breve explicação);
- um **número de 1 a 6**, que só o mestre sabe ler.

O jogador não vê o arcano. O gabarito (qual número é qual carta) **não está neste repositório**: fica no arquivo `Codex_quiz_gabarito.md`, na pasta do mestre. O resultado pode ser copiado para o mestre ou compartilhado por link (`#r=numero,ilha`).

Site estático: sem build e sem dependências.

## Estrutura
- `index.html`, `style.css`, `app.js`: o quiz
- `data.js`: ilhas, perguntas e pesos (edite aqui para mudar textos)
- `fonts/`: Song of Coronos, Vinhavedo e Tormavento

## Publicar no Vercel
1. Suba esta pasta para um repositório no GitHub.
2. No Vercel, **Add New → Project**, importe o repositório.
3. Framework Preset: **Other**. Deixe Build Command e Output Directory em branco e faça o deploy.

Ou pela CLI, dentro da pasta: `npx vercel --prod`.

## Testar localmente
Abra `index.html` no navegador, ou rode `npx serve .`

## Se mudar as perguntas
Os pesos em `data.js` foram calibrados para que cada número e cada ilha saiam com frequência parecida (14% a 20%). Se alterar os pesos, rode de novo uma simulação de todas as combinações de respostas para conferir o equilíbrio.
