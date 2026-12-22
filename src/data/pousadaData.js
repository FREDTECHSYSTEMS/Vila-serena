export const formatBRL = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

export const heroSlides = [
  {
    src: "/images/hero-piscina.jpg",
    alt: "Piscina de borda infinita da Pousada Vila Serena ao entardecer cercada por palmeiras",
    caption: "01 · Piscina de borda infinita ao entardecer",
  },
  {
    src: "/images/suite-master.jpg",
    alt: "Suíte Master iluminada com cama de dossel e teto de madeira",
    caption: "02 · Suíte Master Vista Mar com varanda privativa",
  },
  {
    src: "/images/cafe-manha.jpg",
    alt: "Mesa de café da manhã artesanal na varanda de madeira cercada por plantas tropicais",
    caption: "03 · Café da manhã artesanal na varanda",
  },
];

export const suitesData = {
  master: {
    id: "master",
    tabLabel: "Suíte Master",
    name: "Suíte Master Vista Mar",
    price: 890,
    spec: "52 m² · Até 2 hóspedes · Cama King",
    image: "/images/suite-master.jpg",
    imageAlt: "Suíte Master Vista Mar com cama de dossel e teto de madeira",
    desc: "Ampla suíte no ponto mais alto da pousada, com cama de dossel em linho leve, teto alto de madeira natural e varanda privativa voltada para a baía.",
    amenities: [
      "Varanda panorâmica para o mar",
      "Chuveiro duplo com aquecimento solar",
      "Café da manhã na varanda incluso",
      "Wi-Fi de alta velocidade e ar-condicionado",
    ],
  },
  bangalo: {
    id: "bangalo",
    tabLabel: "Bangalô Jardim",
    name: "Bangalô Jardim Secreto",
    price: 760,
    spec: "46 m² · Até 2 hóspedes · Cama Queen",
    image: "/images/bangalo-jardim.jpg",
    imageAlt: "Bangalô Jardim Secreto com banheira de pedra cercada por verde",
    desc: "Refúgio reservado entre palmeiras e samambaias, com deck privativo, banheira de pedra natural ao ar livre e luz suave durante todo o dia.",
    amenities: [
      "Banheira de pedra em jardim privativo",
      "Deck de madeira com espreguiçadeiras",
      "Amenities botânicos artesanais",
      "Frigobar com curadoria local",
    ],
  },
  chale: {
    id: "chale",
    tabLabel: "Chalé da Serra",
    name: "Chalé da Serra",
    price: 680,
    spec: "44 m² · Até 3 hóspedes · Cama King + Poltrona",
    image: "/images/chale-serra.jpg",
    imageAlt: "Chalé da Serra com teto de madeira e janela panorâmica para a montanha",
    desc: "Construção acolhedora em estilo cabana com teto inclinado de madeira e janela panorâmica emoldurando a mata e a neblina da manhã.",
    amenities: [
      "Janela panorâmica para a serra",
      "Arquitetura aconchegante em madeira",
      "Cantinho de leitura e café coado",
      "Roupa de cama em algodão egípcio",
    ],
  },
};

export const suiteKeys = ["master", "bangalo", "chale"];

export const menuSchedule = [
  {
    time: "07h30 – 11h00",
    title: "Café da manhã na varanda",
    desc: "Frutas da estação, pão de queijo quentinho, bolos caseiros e ovos feitos na hora.",
  },
  {
    time: "16h30 – 18h30",
    title: "Chá da tarde da serra",
    desc: "Infusões de ervas frescas, geleias artesanais e broa de milho recém-assada.",
  },
  {
    time: "Sob reserva",
    title: "Jantar à luz de velas",
    desc: "Menu degustação sazonal com peixes locais, ervas da horta e carta de vinhos brasileiros.",
  },
];

export const experiencesList = [
  {
    num: "01",
    title: "Passeio de barco privativo",
    desc: "Roteiro exclusivo por praias desertas e enseadas de água cristalina.",
  },
  {
    num: "02",
    title: "Trilhas e cachoeiras",
    desc: "Caminhadas guiadas pela Mata Atlântica preservada, a poucos minutos da pousada.",
  },
  {
    num: "03",
    title: "Bem-estar ao ar livre",
    desc: "Massagens relaxantes e práticas de respiração na sombra do jardim.",
  },
  {
    num: "04",
    title: "Entardecer na varanda",
    desc: "Redes de algodão cru, lanternas suaves e drinks autorais com frutas locais.",
  },
];

export const galleryItems = [
  {
    src: "/images/hero-piscina.jpg",
    alt: "Piscina de borda infinita ao pôr do sol",
    caption: "Piscina & horizonte",
    modifier: "gallery-card--tall",
  },
  {
    src: "/images/suite-master.jpg",
    alt: "Suíte Master Vista Mar",
    caption: "Suíte Master",
    modifier: "",
  },
  {
    src: "/images/cafe-manha.jpg",
    alt: "Café da manhã artesanal na varanda",
    caption: "Café na varanda",
    modifier: "",
  },
  {
    src: "/images/bangalo-jardim.jpg",
    alt: "Bangalô Jardim Secreto com banheira de pedra",
    caption: "Bangalô Jardim",
    modifier: "",
  },
  {
    src: "/images/por-do-sol.jpg",
    alt: "Rede entre coqueiros ao pôr do sol na baía",
    caption: "Entardecer dourado",
    modifier: "gallery-card--wide",
  },
  {
    src: "/images/chale-serra.jpg",
    alt: "Chalé da Serra com vista para a mata",
    caption: "Chalé da Serra",
    modifier: "",
  },
];

export const essenceStats = [
  { num: "12", label: "Suítes exclusivas" },
  { num: "200 m", label: "Da praia tranquila" },
  { num: "100%", label: "Café da manhã local" },
];
