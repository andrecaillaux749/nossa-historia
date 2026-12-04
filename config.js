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

  // Páginas finais (cada item vira uma página)
  finalPaginas: [
    {
      titulo: "Um livro sem fim",
      texto: [
        "Eu quero ter este link pro resto da vida. Sempre que a gente tirar fotos novas, eu vou colocar aqui.",
        "Ele está na internet, então não se apaga: fica salvo para sempre.",
        "Até o final dos nossos 80 anos juntos, eu quero que este livro fique tão grande, mas tão grande, que a gente não dê conta de ver todas as páginas.",
        "E que ele fique guardado para os nossos filhos, netos, e assim vai."
      ]
    },
    {
      titulo: "Nunca se esqueça…",
      texto: [
        "Nunca se esqueça que eu amo você demais.",
        "Nunca se esqueça que eu amo você mais que qualquer coisa.",
        "Posso não ser perfeito e errar bastante com você, mas todas as vezes que eu errar, eu vou querer corrigir e aprender.",
        "Isso não é algo tão grande, mas é algo feito de coração."
      ],
      grito: "EU TE AAAAAAAAMO BEEEEEEEEEEEEEEEEEMMMMMMM!!!!!!!"
    }
  ],

  // Fotos: coloque os arquivos na pasta "fotos" e liste aqui, na ordem.
  // 8 itens por página. Legenda é opcional: { src: "fotos/x.jpg", legenda: "praia ♥" }
  // Vídeo: { video: "videos/x.mp4", legenda: "...", capa: "fotos/x.jpg" }  (capa é opcional)
  fotos: [
    { src: "fotos/01.webp", legenda: "no carro, rindo de tudo" },
    { src: "fotos/02.webp", legenda: "noite boa é com você" },
    // ↓ repetidas só para demonstração — troque pelas suas fotos
    "fotos/02.webp", "fotos/01.webp", "fotos/01.webp", "fotos/02.webp", "fotos/02.webp", "fotos/01.webp",
    "fotos/01.webp", "fotos/02.webp", "fotos/02.webp", "fotos/01.webp"
  ]
};
