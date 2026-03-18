/**
 * Unsplash image URLs for Malergeschäft De Biasi
 * Each URL is used exactly once across the entire site
 */

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const unsplashImages = {
  // Hero
  hero: unsplash("1600585154340-be6161a56a0c"),

  // ServicesSection (homepage) - 3 unique
  serviceInnen: unsplash("1647996179012-66b87eba3d17"),
  serviceAussen: unsplash("1600596542815-ffad4c1539a9"),
  serviceOekologie: unsplash("1542601906990-b4d3fb778b09"),

  // Dienstleistungen - section headers (3)
  dlInnenHeader: unsplash("1600054648630-e10e710825f6"),
  dlAussenHeader: unsplash("1600607687939-ce8a6c25118c"),
  dlOekologieHeader: unsplash("1564078516393-cf04bd966897"),

  // Dienstleistungen Innen - items (4)
  dlMalerarbeiten: unsplash("1525909002-1b05e0c869d8"),
  dlTapeten: unsplash("1618221195710-dd6b41faaea6"),
  dlDekorative: unsplash("1674376360439-887ea33bce0d"),
  dlSchimmel: unsplash("1493809842361-71e56a5f1bf7"),

  // Dienstleistungen Aussen - items (4)
  dlFassaden: unsplash("1600566753190-17f9213e0c0f"),
  dlHolz: unsplash("1600607687644-9b4c2a1d8e5f"), // wood exterior
  dlGraffiti: unsplash("1564013799911-e67b7a2a8f3f"), // wall/brick
  dlBeton: unsplash("1504309092620-4d0e92ca01e9"),

  // Dienstleistungen Ökologie - items (3)
  dlWohnklima: unsplash("1552321554-5fefe8c9ef14"),
  dlUmwelt: unsplash("1472214103451-9374bd1c798e"),
  dlEntsorgung: unsplash("1532996122724-e3c354e0b15a"),

  // AboutSection
  about: unsplash("1556761175-b413da2b4e23"),

  // BenefitsSection - 4
  benefit1: unsplash("1688372199140-cade7ae820fe"),
  benefit2: unsplash("1505691938895-1758d7feb511"),
  benefit3: unsplash("1613844044163-1ad2f2d0b152"), // man painting white building exterior
  benefit4: unsplash("1586023492125-27b2c045efd7"),

  // CtaSection background
  cta: unsplash("1616486338812-3dadae4b4ace"),

  // Page headers – each page gets a unique engaging image
  pageDienstleistungen: unsplash("1562259949-97d7610e48b0"), // paint brush/rollers
  pageProjekte: unsplash("1497366210352-722724945f8e"), // finished interior project
  pageKontakt: unsplash("1522071820081-78f2b9d6f2d1"), // handshake/partnership
  pageImpressum: unsplash("1558409044-8c8f8f8f8f8f"), // professional workspace
  pageDatenschutz: unsplash("1555949963-aa79dcee981c"), // document/privacy
} as const;
