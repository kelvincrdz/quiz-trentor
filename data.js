/* Dados do quiz.
   Os arcanos aparecem aqui só como números de 1 a 6. O gabarito (qual número é qual carta)
   fica com o mestre, fora do site. Cada opção soma pontos às chaves em "p". */

const CODIGOS = [1, 2, 3, 4, 5, 6];

const ILHAS = {
  brasatreva: {
    nome: "Brasatreva", titulo: "A Ilha do Impacto", cor: "#c8643a", logo: "logos/brasatreva.png",
    resumo: "Onde a estrela caiu primeiro. Vigias, peregrinos e garimpeiros vivem ao redor de uma cratera que ainda parece lembrar da queda."
  },
  sangueterna: {
    nome: "Sangueterna", titulo: "A Ilha que Esqueceu a Paz", cor: "#a52a38", logo: "logos/sangueterna.png",
    resumo: "Uma ilha em guerra há tantas gerações que a palavra paz quase sumiu do idioma. Aqui, juramentos feitos à noite viram poder."
  },
  cinzaferro: {
    nome: "Cinzaferro", titulo: "A Ilha das Cinzas", cor: "#6e6e6e", logo: "logos/cinzaferro.png",
    resumo: "Terra de vulcões, forjas e guildas de mineração. O calor do chão sustenta a prosperidade e a ameaça."
  },
  floracor: {
    nome: "Floracor", titulo: "A Ilha do Florescer", cor: "#4a8d4a", logo: "logos/floracor.png",
    resumo: "Uma ilha de florestas vivas e cidades dentro de árvores, onde tudo emana cor e a cor também pode ser doada."
  },
  tormavento: {
    nome: "Tormavento", titulo: "A Ilha das Tempestades", cor: "#5a9ec7", logo: "logos/tormavento.png",
    resumo: "Ventos, tempestades e portos suspensos. Um povo de navegadores que acha que ter casa é sinal de fraqueza."
  },
  lembrafria: {
    nome: "Lembrafria", titulo: "A Ilha do Silêncio", cor: "#9aa4c2", logo: "logos/lembrafria.png",
    resumo: "Uma ilha fria e silenciosa, onde as lembranças são guardadas em cristais e se fala baixo para não quebrá-las."
  }
};

/* ---------- perguntas ---------- */
/* Os pesos foram calibrados para que cada número e cada ilha saiam com frequência parecida (14% a 20%). */
const PERGUNTAS_ARCANO = [
  { t: "Seu personagem valoriza mais a liberdade ou a estabilidade?", o: [
    { x: "A liberdade", p: { 2: 1, 4: 2 } },
    { x: "A estabilidade", p: { 1: 2, 3: 1, 5: 2 } }
  ]},
  { t: "Ele prefere resolver as coisas sozinho ou em grupo?", o: [
    { x: "Sozinho", p: { 2: 1, 4: 1, 5: 1 } },
    { x: "Em grupo", p: { 1: 1, 3: 2, 6: 2 } }
  ]},
  { t: "Quando precisa decidir, ele confia mais na razão ou no coração?", o: [
    { x: "Na razão", p: { 1: 2, 5: 2 } },
    { x: "No coração", p: { 2: 1, 4: 1, 6: 2 } }
  ]},
  { t: "Abrir mão de algo importante por um bem maior é nobre ou é tolice?", o: [
    { x: "É nobre", p: { 1: 1, 3: 1, 6: 2 } },
    { x: "É tolice", p: { 2: 1, 4: 1 } }
  ]},
  { t: "Ele acredita que as pessoas mudam ou que seguem sempre as mesmas?", o: [
    { x: "As pessoas mudam", p: { 2: 2, 3: 2, 6: 1 } },
    { x: "As pessoas são sempre as mesmas", p: { 1: 1, 4: 1, 5: 2 } }
  ]},
  { t: "Ele prefere ser lembrado ou passar sem ser notado?", o: [
    { x: "Ser lembrado", p: { 1: 1, 3: 2, 6: 1 } },
    { x: "Passar sem ser notado", p: { 2: 1, 4: 2, 5: 1 } }
  ]},
  { t: "Diante de uma verdade perigosa, ele revela ou guarda?", o: [
    { x: "Revela", p: { 2: 2, 3: 1, 6: 1 } },
    { x: "Guarda", p: { 1: 1, 4: 1, 5: 1 } }
  ]},
  { t: "Ele vive mais preso ao passado ou olhando para o futuro?", o: [
    { x: "Ao passado", p: { 1: 1, 2: 1, 4: 1 } },
    { x: "Ao futuro", p: { 3: 1, 5: 1, 6: 1 } }
  ]}
];

const PERGUNTAS_ILHA = [
  { t: "Ele sente mais falta de uma casa ou de uma estrada?", o: [
    { x: "De uma casa", p: { brasatreva: 1, floracor: 2, cinzaferro: 1 } },
    { x: "De uma estrada", p: { tormavento: 2, sangueterna: 1 } }
  ]},
  { t: "Ele valoriza mais a honra ou o lucro?", o: [
    { x: "A honra", p: { sangueterna: 2, brasatreva: 1, lembrafria: 1 } },
    { x: "O lucro", p: { cinzaferro: 1, floracor: 1 } }
  ]},
  { t: "Ele se sente melhor no calor e no barulho, ou no frio e no silêncio?", o: [
    { x: "No calor e no barulho", p: { cinzaferro: 2, sangueterna: 1, floracor: 1 } },
    { x: "No frio e no silêncio", p: { lembrafria: 2, brasatreva: 1 } }
  ]},
  { t: "Ele cresceu mais perto de gente ou mais perto da natureza?", o: [
    { x: "De gente", p: { cinzaferro: 1, sangueterna: 1, brasatreva: 2 } },
    { x: "Da natureza", p: { floracor: 1, tormavento: 2 } }
  ]},
  { t: "Guardar lembranças é, para ele, um dom ou um peso?", o: [
    { x: "Um dom", p: { lembrafria: 2, brasatreva: 1, floracor: 1 } },
    { x: "Um peso", p: { tormavento: 2, sangueterna: 1, cinzaferro: 1 } }
  ]},
  { t: "O conflito faz parte da vida dele ou ele tenta evitá-lo?", o: [
    { x: "Faz parte da vida", p: { sangueterna: 2, cinzaferro: 1 } },
    { x: "Ele tenta evitar", p: { floracor: 1, lembrafria: 1, brasatreva: 1 } }
  ]},
  { t: "Ele cuida de algo que não pode abandonar ou prefere não ter vínculos?", o: [
    { x: "Cuida de algo que não pode abandonar", p: { brasatreva: 1, floracor: 1, lembrafria: 2 } },
    { x: "Prefere não ter vínculos", p: { tormavento: 2 } }
  ]},
  { t: "Ele é mais ambicioso ou mais contido?", o: [
    { x: "Ambicioso", p: { cinzaferro: 2, sangueterna: 1 } },
    { x: "Contido", p: { brasatreva: 1, lembrafria: 1, floracor: 1 } }
  ]}
];
