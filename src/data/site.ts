// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Bia Zanetti"): endereço (Baltimore Office Park, sala 1402, Bom Fim), telefone,
//   banheiro acessível, cartões e pagamento por aproximação, recomendação de
//   marcar hora, nota 5,0 (1 avaliação) e o depoimento.
// - Foto do topo: enviada pelo estúdio.
// - Instagram @nutribiazanetti ("Beatriz Zanetti"): "Nutricionista formada pela UFCSPA", contato (51) 99632-0065,
//   e-mail nutribeazanetti@gmail.com e atendimento em consultório e online. O 🌿 da bio inspirou
//   a paleta em verde-eucalipto.
// - Planos de saúde (SulAmérica e CAF RBS): informados pela profissional em dez/2026.
// - Horários (segunda a sexta, 8h15 às 12h): informados pelo estúdio em dez/2026.

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Bia+Zanetti/@-30.0346111,-51.2119431,17z/data=!4m6!3m5!1s0x95197958a322e3dd:0x5dadc7e303339a94!8m2!3d-30.0346111!4d-51.2119431!16s%2Fg%2F11nxcqcvkd";

export const site = {
  name: "Bia Zanetti",
  shortName: "Bia",
  role: "Nutricionista",
  fullRole: "Nutricionista formada pela UFCSPA",
  clinic: "",
  city: "Porto Alegre",
  state: "RS",
  region: "Porto Alegre · Bom Fim",
  neighborhood: "Bom\u00a0Fim",
  // TODO: confirmar o número do CRN-2 com a profissional (fica de fora da página enquanto vazio).
  crn: "",
  phoneDisplay: "(51) 99632-0065",
  phoneLink: "5551996320065",
  telLink: "tel:+5551996320065",
  email: "nutribeazanetti@gmail.com",
  instagram: "https://www.instagram.com/nutribiazanetti/",
  facebook: "",
  doctoralia: "",
  hours: [{ days: "Segunda a sexta", time: "Das 8h15 ao meio-dia" }],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 1,
  },
  geo: {
    latitude: -30.0346111,
    longitude: -51.2119431,
  },
  streetAddress: "Av. Osvaldo Aranha, 1022, Sala 1402",
  postalCode: "90035-191",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-30.0346111,-51.2119431&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-30.0346111,-51.2119431",
  seo: {
    title: "Bia Zanetti | Nutricionista em Porto Alegre · Agendamento e links",
    description:
      "Links da nutricionista Bia Zanetti, formada pela UFCSPA: consultório no Bom Fim, em Porto Alegre, e atendimento online. Atende SulAmérica e CAF RBS. Agende pelo WhatsApp.",
    url: "https://studiotche.github.io/bio-nutricionista-bia-zanetti/",
    ogImage: "/assets/images/og-bia-zanetti.webp",
  },
  hero: {
    tagline: "Nutrição com cuidado e um plano possível de seguir no seu dia a dia.",
    location: "Consultório no Bom Fim, em Porto Alegre, e online",
  },
  about: {
    eyebrow: "Muito prazer, sou a Bia!",
    title: "Alimentação que cuida de você, no seu ritmo",
    titleHighlight: "no seu ritmo",
    paragraphs: [
      "Sou a Beatriz Zanetti, nutricionista formada pela UFCSPA. Atendo no meu consultório no Bom Fim, em Porto Alegre, e também online.",
      "Cada acompanhamento começa por entender a sua rotina, o seu histórico e os seus exames. A partir daí, monto um plano alimentar possível de seguir, com retornos para ajustar o que for preciso.",
    ],
    monogram: "BZ",
  },
  // Texto alternativo da foto do topo.
  alts: {
    hero: "Nutricionista Bia Zanetti, de jaleco branco da UFCSPA, sentada à mesa do consultório, sorrindo",
  },
  assets: {
    // Foto do topo (960×845, em .webp), enviada pelo estúdio. Se ficar vazio, aparece o monograma "BZ".
    hero: "/assets/images/hero-bia-zanetti.webp",
    favicon: "/assets/images/favicon-bia-zanetti.webp",
    whatsapp: "/assets/images/whatsapp.webp",
    // Folhas usadas como máscara no fundo das seções (a cor vem do CSS).
    leavesLeft: "/assets/images/folhas-esquerda-bia-zanetti.webp",
    leavesRight: "/assets/images/folhas-direita-bia-zanetti.webp",
    leaf: "/assets/images/folha-bia-zanetti.webp",
  },
} as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Bia! Gostaria de mais informações para agendar uma consulta.")}`;

export const whatsappOnlineUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Bia! Gostaria de saber como funciona a consulta online.")}`;

// Botões principais da bio, na ordem em que aparecem. Links com `href` vazio ficam de fora.
// `tone` é a cor do botão: eucalipto (ação principal), verde médio, menta claro ou areia.
export const links: {
  icon: "whatsapp" | "pin" | "instagram" | "google" | "facebook" | "online" | "mail";
  label: string;
  href: string;
  tone: "terracotta" | "olive" | "mint" | "sand";
}[] = [
  { icon: "whatsapp", label: "Agendar consulta", href: whatsappUrl, tone: "terracotta" },
  { icon: "online", label: "Consulta online", href: whatsappOnlineUrl, tone: "olive" },
  { icon: "pin", label: "Como chegar", href: site.directionsUrl, tone: "mint" },
  { icon: "instagram", label: "Instagram", href: site.instagram, tone: "mint" },
  { icon: "mail", label: "E-mail", href: site.email ? `mailto:${site.email}` : "", tone: "mint" },
];

// TODO: conferir as áreas de atuação com a profissional (texto base de nutrição clínica).
export const specialties = [
  {
    icon: "/assets/images/maca.svg",
    title: "Consulta de",
    titleHighlight: "Nutrição Clínica",
    text: "Avaliação completa da sua alimentação, rotina, histórico e exames, para entender o que o seu corpo precisa.",
  },
  {
    icon: "/assets/images/folha.svg",
    title: "Reeducação alimentar",
    titleHighlight: "e emagrecimento",
    text: "Um plano alimentar possível de seguir, sem fórmulas mágicas, que respeita o seu gosto e o seu dia a dia.",
  },
  {
    icon: "/assets/images/pagina.svg",
    title: "Presencial",
    titleHighlight: "ou online",
    text: "Consultas no Bom Fim ou por vídeo, com retornos para ajustar o plano e acompanhar cada resultado.",
  },
] as const;

// Planos de saúde atendidos, na ordem em que aparecem. Com a lista vazia, o cartão some da página.
// `logo` é o arquivo oficial em public/assets/images/ (vazio: aparece só o nome).
// `logoOnly`: o logo já traz o nome completo, então o texto ao lado não se repete.
export const healthPlans: { name: string; logo: string; logoOnly?: boolean }[] = [
  { name: "SulAmérica", logo: "/assets/images/plano-sulamerica.webp", logoOnly: true },
  { name: "CAF RBS", logo: "/assets/images/plano-caf-rbs.webp" },
];

// Depoimento copiado da avaliação do perfil no Google (a única publicada até agora).
export const testimonials = [
  {
    name: "Simone Lopes",
    text: "Excelente profissional, super recomendo!",
  },
] as const;

export const locations = [
  {
    city: "Porto Alegre",
    address: "Av. Osvaldo Aranha, 1022 · Sala\u00a01402",
    district: "Baltimore Office Park · Bom Fim · Porto Alegre/RS · CEP\u00a090035\u2011191",
    note: "Também atende online",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde fica o consultório?",
    "No Baltimore Office Park, na Av. Osvaldo Aranha, 1022, sala 1402, no Bom Fim, em Porto Alegre/RS. O prédio tem banheiro acessível para pessoas em cadeira de rodas.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário. O atendimento é sempre com hora marcada.`,
  ],
  [
    "A Bia atende online?",
    "Sim. Além do consultório no Bom Fim, há consultas online. Chame no WhatsApp para saber como funciona.",
  ],
  [
    "Quais são os horários de atendimento?",
    "No consultório, de segunda a sexta, das 8h15 ao meio-dia.",
  ],
  [
    "A Bia atende por plano de saúde?",
    "Sim, pelos planos SulAmérica e CAF RBS. Chame no WhatsApp para confirmar a cobertura antes de agendar.",
  ],
  [
    "Quais formas de pagamento são aceitas?",
    "No consultório, cartão de crédito, de débito e pagamento por aproximação.",
  ],
] as const;
