/* =========================================================
   CONFIGURAÇÃO DO LIVRO — edite só este arquivo
   ========================================================= */
window.LIVRO = {
  // Capa
  titulo: "Nossa História",
  subtitulo: "um livro só nosso",

  // Data em que vocês começaram (AAAA-MM-DD). Deixe "" para esconder o contador.
  dataInicio: "",

  // Carta de abertura (cada item vira um parágrafo)
  saudacao: "Meu amor,",
  carta: [
    "Fiz este livro pra guardar um pedacinho de nós. Cada foto aqui é um momento em que eu fui feliz do seu lado — e são tantos que nem caberiam em página nenhuma.",
    "Se um dia você duvidar de nós, se a insegurança bater ou a saudade apertar, abre este livro. Folheia devagar. Olha cada sorriso, cada careta, cada abraço.",
    "Isso aqui não é sorte. É escolha. E todo dia, sem pensar duas vezes, eu escolho você."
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
