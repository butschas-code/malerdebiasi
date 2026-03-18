/**
 * Malergeschäft De Biasi - Business Data
 * Central config for easy editing and reuse
 */

export const business = {
  name: "Malergeschäft De Biasi",
  tagline: "Wir bringen Farbe in Ihr Leben",
  founded: 1998,
  location: {
    street: "Oberdierikonerstrasse 15",
    postalCode: "6030",
    city: "Ebikon",
    region: "Luzern und Region",
    country: "Schweiz",
  },
  contact: {
    email: "info@debiasi.ch",
    phone: "+41 41 440 26 57",
    mobile: "+41 79 218 59 78",
  },
  social: {
    facebook: "https://www.facebook.com/malergeschaeftdebiasi/",
  },
  values: ["Zuverlässig", "Einwandfrei", "Termingerecht"],
  meta: {
    description:
      "Malergeschäft De Biasi – Malerarbeiten innen und aussen in Ebikon und Luzern. Farbe ins Leben seit 1998. Zuverlässig, einwandfrei, termingerecht.",
    keywords: "Maler Ebikon, Malerarbeiten Luzern, Fassadenrenovation, Innenarbeiten, Malergeschäft",
  },
} as const;

export const services = [
  {
    id: "innen",
    title: "Leistungen Innen",
    shortDescription:
      "Wir bringen Farbe ins Leben: Ob Neubau, Renovation oder einzelne Räume – wir gestalten Ihre Innenräume nach Wunsch und Funktion.",
    description: `Fühlen Sie sich wie Zuhause? Wenn nicht oder wenn Sie ganz einfach Lust auf etwas Neues haben, beraten wir Sie gerne über die zahlreichen Möglichkeiten, Farbe in Ihr Leben zu bringen und führen die Arbeiten nach Ihren Wünschen fachgerecht aus.`,
    image: "/images/arbeiten-innen/malerarbeiten-innen-640x360.jpg",
    headerImage: "/images/projekte/kindergarten-hfli-1000x1105.jpg",
    items: [
      {
        title: "Malerarbeiten",
        image: "/images/arbeiten-innen/malerarbeiten-innen-640x360.jpg",
        description:
          "Ob mit Pinsel oder Rolle. Ihre Wände erstrahlen in Ihrer gewünschten Farbe und machen Ihre Räume behaglich oder auch zweckdienlich – ganz nach Ihren Bedürfnissen.",
      },
      {
        title: "Tapeten",
        image: "/images/arbeiten-innen/tapeten-mbiliert-640x360.jpg",
        description:
          "Dort, wo sich Streichen nicht eignet, sind Tapeten eine gute Wahl. Wir ziehen Ihre Wunschtapete professionell und preiswert auf.",
      },
      {
        title: "Dekorative Techniken",
        image: "/images/arbeiten-innen/dekorative-techniken-innen-640x360.jpg",
        description:
          "Wände sind nicht einfach Mauern. Eine Farbe ist nicht einfach eine Farbe. Strukturen bringen einen Untergrund so richtig zum Leben.",
      },
      {
        title: "Schimmelpilzsanierung",
        image: "/images/arbeiten-innen/schimmelpilzsanierung-640x360.jpg",
        description:
          "Die Schimmelpilzbehandlung erfordert Erfahrung und Fachwissen. Wir bieten Ihnen hierzu eine Expertise und beheben diese nicht nur unschönen, sondern auch gesundheitsgefährdenden Effekte.",
      },
    ],
  },
  {
    id: "aussen",
    title: "Leistungen Aussen",
    shortDescription:
      "Ihr Haus oder Gebäude bewirkt den ersten Eindruck. Unsere langjährige Erfahrung in der Gestaltung und Sanierung von Fassaden garantieren Ihnen grosse Nachhaltigkeit und Qualität.",
    description: `Ihr Haus oder Gebäude bewirkt den ersten Eindruck über Sie selber. Unsere langjährige Erfahrung in der Gestaltung und Sanierung von Fassaden oder Betonwänden garantieren Ihnen eine grosse Nachhaltigkeit und Qualität.`,
    image: "/images/leistungen-aussen/fassaden-640x360.jpg",
    headerImage: "/images/leistungen-aussen/mann-streicht-haus.jpg",
    items: [
      {
        title: "Fassaden",
        image: "/images/leistungen-aussen/fassaden-640x360.jpg",
        description:
          "Sind Ihnen Fassaden von Gebäuden in den gängigen Tönen zu langweilig? Nach erfolgter Baubewilligung bringen wir Ihr Haus zum Erstrahlen.",
      },
      {
        title: "Holzbehandlung",
        image: "/images/leistungen-aussen/holzbehandlung-640x360.jpg",
        description:
          "Umwelteinflüsse lassen Holz naturgemäss altern. Unsere bewährte Holzbehandlung schützt Ihre Holzgegenstände vor Witterungseinflüssen.",
      },
      {
        title: "Graffitischutz",
        image: "/images/leistungen-aussen/graffitischutz-640x360.jpg",
        description:
          "Kaum etwas ärgerlicher als Graffiti auf der Fassade. Wir haben Lösungen, um Graffiti mit überschaubarem Aufwand wieder zu entfernen.",
      },
      {
        title: "Betonsanierung",
        image: "/images/leistungen-aussen/betonwand-640x360.jpg",
        description:
          "Gealterte Betonwände wirken unansehnlich. Wir sanieren Ihre Betonwände sodass diese wieder wie neu wirken.",
      },
    ],
  },
  {
    id: "oekologie",
    title: "Ökologie",
    shortDescription:
      "Wir berücksichtigen ökologische Aspekte bei allen Arbeiten. Kenntnis der Materialien und deren sachgerechte Verwendung bilden die Basis.",
    description: `Wir sind bestrebt, ökologische Aspekte bei allen Arbeiten und Tätigkeiten zu berücksichtigen. Kenntnis der Materialien und deren sachgerechte Verwendung bilden die Basis unserer Tätigkeiten. Gerne beraten wir Sie zu den Möglichkeiten.`,
    image: "/images/wohnklima/oekologie-640x360.jpg",
    headerImage: "/images/wohnklima/oekologie-header.jpg",
    items: [
      {
        title: "Wohnklima",
        image: "/images/wohnklima/wohnbehaglichkeit-640x360.jpg",
        description:
          "Wir wählen unsere Farben stets nach der Gesundheitsverträglichkeit, speziell in Innenräumen. Keine Lösungsmittel oder Substanzen gefährden Ihre Gesundheit.",
      },
      {
        title: "Umweltverträglichkeit",
        image: "/images/wohnklima/oekologie-640x360.jpg",
        description:
          "Im Innenbereich setzen wir ausschliesslich lösungsfreie Farben ein, im Aussenbereich Farben mit hoher Umweltverträglichkeit.",
      },
      {
        title: "Entsorgung",
        image: "/images/wohnklima/farben-entsorgen-640x360.jpg",
        description:
          "Sämtliches Material wird fachgerecht gesammelt und einer spezialisierten Entsorgungsstelle zugeführt.",
      },
    ],
  },
] as const;

export const benefits = [
  {
    title: "Persönliche Beratung mit Fachwissen",
    description: "Sorgfältige Beratung – von der Farbwahl bis zur Umsetzung.",
    icon: "CheckCircle",
  },
  {
    title: "Saubere, detailgenaue Ausführung",
    description: "Jahrzehntelange Erfahrung und höchste Sorgfalt bei jeder Oberfläche.",
    icon: "Brush",
  },
  {
    title: "Termingerechte Fertigstellung",
    description: "Zuverlässige Absprachen und verbindliche Terminplanung.",
    icon: "Calendar",
  },
  {
    title: "Genormte Farben & individuelle Lösungen",
    description: "Breite Auswahl genormter Farben – oder Ihre Wunschfarbe abweichend der Norm.",
    icon: "Palette",
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "Erster Kontakt",
    description: "Sie kontaktieren uns – per Telefon, E-Mail oder Kontaktformular.",
  },
  {
    step: 2,
    title: "Besichtigung & Offerte",
    description: "Wir besichtigen Ihr Objekt, besprechen Ihre Wünsche und erstellen eine unverbindliche Offerte.",
  },
  {
    step: 3,
    title: "Ausführung",
    description: "Präzise Arbeit mit höchster Qualität – termingerecht und sauber.",
  },
  {
    step: 4,
    title: "Abnahme",
    description: "Gemeinsame Schlussbesichtigung und Übergabe – Sie sind zufrieden.",
  },
] as const;

export const faqs = [
  {
    question: "Wie erhalte ich eine Offerte?",
    answer:
      "Kontaktieren Sie uns per Telefon, E-Mail oder über das Kontaktformular. Wir vereinbaren einen Termin für eine Besichtigung und erstellen anschliessend eine unverbindliche Offerte.",
  },
  {
    question: "In welchem Gebiet sind Sie tätig?",
    answer:
      "Das Malergeschäft De Biasi ist seit 1998 in Ebikon ansässig. Wir arbeiten in Ebikon, Luzern und der gesamten Region – mit kurzen Wegen und persönlichem Service.",
  },
  {
    question: "Bieten Sie auch Schimmelsanierung an?",
    answer:
      "Ja. Die Schimmelpilzbehandlung erfordert Erfahrung und Fachwissen. Wir bieten Ihnen hierzu eine Expertise und beheben die gesundheitsgefährdenden Effekte fachgerecht.",
  },
  {
    question: "Verwenden Sie ökologische Farben?",
    answer:
      "Ja. Im Innenbereich setzen wir ausschliesslich lösungsfreie Farben ein. Im Aussenbereich verwenden wir Farben mit nachweislich hoher Umweltverträglichkeit.",
  },
] as const;

export const projects = [
  { title: "Garage", category: "Aussen", image: "/images/projekte/garage-ebikon-1-1000x1105.jpg" },
  { title: "Geräteraum", category: "Innen", image: "/images/projekte/gerteraum-1000x1105.jpg" },
  { title: "Kindergarten", category: "Innen", image: "/images/projekte/kindergarten-hfli-1000x1105.jpg" },
  { title: "Radiatorschwärzung", category: "Innen", image: "/images/projekte/zimmer-1000x1105.jpg" },
  { title: "Fensterkasten", category: "Aussen", image: "/images/projekte/484827894_1191595502967680_3137453492001306623_n.jpg" },
  { title: "Türzargen", category: "Innen", image: "/images/projekte/485361776_1191595469634350_9131038061611636635_n.jpg" },
  { title: "Wohnung", category: "Innen", image: "/images/projekte/privat-wohnung-5-1000x1105.jpg" },
  { title: "Schimmelpilzbehandlung", category: "Spezial", image: "/images/projekte/488525880_1205895338204363_2027521206647300589_n.jpg" },
] as const;

/** All project images for carousel gallery */
export const projectGalleryImages = [
  "/images/projekte/garage-ebikon-1-1000x1105.jpg",
  "/images/projekte/kindergarten-hfli-1000x1105.jpg",
  "/images/projekte/gerteraum-1000x1105.jpg",
  "/images/projekte/privat-wohnung-5-1000x1105.jpg",
  "/images/projekte/privat-wohnung-6-1000x1105.jpg",
  "/images/projekte/privat-wohnung-7-1000x1105.jpg",
  "/images/projekte/privat-wohnung-8-1000x1105.jpg",
  "/images/projekte/zimmer-1000x1105.jpg",
  "/images/projekte/484827894_1191595502967680_3137453492001306623_n.jpg",
  "/images/projekte/485361776_1191595469634350_9131038061611636635_n.jpg",
  "/images/projekte/488525880_1205895338204363_2027521206647300589_n.jpg",
  "/images/projekte/100501485_3890768350994203_7541948411268825088_n.jpg",
  "/images/projekte/490300172_1213901077403789_6667057797732693752_n.jpg",
  "/images/projekte/492416542_1228054645988432_7425594536985661902_n.jpg",
  "/images/projekte/515258421_30140478182263195_1778928424480643920_n.jpg",
  "/images/projekte/615378284_1451575933636301_7794259182340587959_n.jpg",
  "/images/projekte/615435462_1451576400302921_7992984829259959782_n.jpg",
] as const;
