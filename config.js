/* =========================================================
   CONFIGURAÇÃO DO LIVRO — edite só este arquivo
   ========================================================= */
window.LIVRO = {
  // Capa
  titulo: "Nossa História",
  fotoCapa: "fotos/capa-infancia.jpg", // foto do medalhão da capa
  capaLarga: true, // medalhão deitado (bom para montagem de 2 fotos)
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
  // 4 itens por página. Legenda é opcional: { src: "fotos/x.jpg", legenda: "praia ♥" }
  // Vídeo: { video: "videos/x.mp4", legenda: "...", capa: "fotos/x.jpg" }  (capa é opcional)
  fotos: [
    { src: "fotos/foto-01.jpg", pos: "52% 35%" },
    "fotos/foto-02.jpg",
    { src: "fotos/foto-03.jpg", pos: "50% 63%" },
    { src: "fotos/foto-04.jpg", pos: "53% 33%" },
    { video: "videos/video-1.mp4", capa: "videos/video-1.jpg", pos: "74% 30%" },
    { video: "videos/video-2.mp4", capa: "videos/video-2.jpg" },
    { src: "fotos/foto-05.jpg", pos: "40% 32%" },
    { src: "fotos/foto-06.jpg", pos: "66% 88%" },
    { src: "fotos/foto-07.jpg", pos: "34% 59%" },
    "fotos/foto-08.jpg",
    { video: "videos/video-3.mp4", capa: "videos/video-3.jpg", pos: "42% 44%" },
    { src: "fotos/foto-09.jpg", pos: "79% 62%" },
    { src: "fotos/foto-10.jpg", pos: "38% 45%" },
    { src: "fotos/foto-11.jpg", pos: "62% 62%" },
    "fotos/foto-12.jpg",
    "fotos/foto-13.jpg",
    "fotos/foto-14.jpg",
    "fotos/foto-15.jpg",
    { src: "fotos/foto-16.jpg", pos: "46% 28%" },
    { src: "fotos/foto-17.jpg", pos: "55% 47%" },
    { src: "fotos/foto-18.jpg", pos: "51% 37%" },
    "fotos/foto-19.jpg",
    { src: "fotos/foto-20.jpg", pos: "14% 47%" },
    "fotos/foto-21.jpg",
    { src: "fotos/foto-22.jpg", pos: "57% 37%" },
    { src: "fotos/foto-23.jpg", pos: "69% 12%" },
    { src: "fotos/foto-24.jpg", pos: "60% 47%" },
    { src: "fotos/foto-25.jpg", pos: "44% 62%" },
    { src: "fotos/foto-26.jpg", pos: "77% 38%" },
    { src: "fotos/foto-27.jpg", pos: "71% 42%" },
    { src: "fotos/foto-28.jpg", pos: "43% 30%" },
    { src: "fotos/foto-29.jpg", pos: "69% 22%" },
    { src: "fotos/foto-30.jpg", pos: "44% 32%" },
    { src: "fotos/foto-31.jpg", pos: "65% 44%" },
    { src: "fotos/foto-32.jpg", pos: "21% 58%" },
    { src: "fotos/foto-33.jpg", pos: "55% 54%" },
    "fotos/foto-34.jpg",
    "fotos/foto-35.jpg",
    "fotos/foto-36.jpg",
    "fotos/foto-37.jpg",
    { src: "fotos/foto-38.jpg", pos: "51% 19%" },
    "fotos/foto-39.jpg",
    { src: "fotos/foto-40.jpg", pos: "65% 35%" },
    { src: "fotos/foto-41.jpg", pos: "45% 30%" },
    "fotos/foto-42.jpg",
    "fotos/foto-43.jpg",
    { src: "fotos/foto-44.jpg", pos: "24% 46%" },
    { src: "fotos/foto-45.jpg", pos: "70% 60%" }
  ]
};
