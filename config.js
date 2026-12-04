/* =========================================================
   CONFIGURAÇÃO DO LIVRO — edite só este arquivo
   ========================================================= */
window.LIVRO = {
  // Capa
  titulo: "Nossa História",
  subtitulo: "um livro com algumas recordações nossas",

  // Data em que vocês começaram (AAAA-MM-DD). Deixe "" para esconder o contador.
  dataInicio: "",

  // Carta de abertura (cada item vira um parágrafo)
  saudacao: "Meu amor,",
  carta: [
    "Fiz este livro pra guardar um pedacinho de nós. Cada foto aqui é um momento em que eu fui feliz do seu lado. Aqui vão algumas fotos nossas que eu quero guardar para sempre.",
    "Se algum dia você estiver triste, com saudade, ou duvidar que eu te amo, veja todas essas fotos.",
    "Isso não é sorte. A gente acredita que foi Papai do Céu que nos reuniu, ou a linha rosa. E todo dia, sem pensar duas vezes, eu escolho você."
  ],
  assinatura: "com todo o meu amor",

  // Página final
  finalTitulo: "Sempre que duvidar de nós…",
  finalTexto: [
    "lembre-se de todas essas fotos.",
    "Elas são a prova de que o que a gente tem é de verdade.",
    "E ainda tem muita página em branco pra gente preencher juntos."
  ],
  finalAssinatura: "te amo, hoje e sempre",

  // Fotos: coloque os arquivos na pasta "fotos" e liste aqui, na ordem.
  // 8 fotos por página. Legenda é opcional: { src: "fotos/x.jpg", legenda: "praia ♥" }
  fotos: [
    { src: "fotos/01.webp", legenda: "no carro, rindo de tudo" },
    { src: "fotos/02.webp", legenda: "noite boa é com você" },
    // ↓ repetidas só para demonstração — troque pelas suas fotos
    "fotos/02.webp", "fotos/01.webp", "fotos/01.webp", "fotos/02.webp", "fotos/02.webp", "fotos/01.webp",
    "fotos/01.webp", "fotos/02.webp", "fotos/02.webp", "fotos/01.webp"
  ]
};
