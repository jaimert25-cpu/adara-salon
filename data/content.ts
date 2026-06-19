// =============================================================
//  CONTENIDO DEL SITIO  ·  Adara · Salón de Eventos
//  Todo el contenido vive aquí. Los componentes solo lo recorren.
//  Para editar un servicio, un paquete o una foto, cambia este
//  archivo y listo — el diseño se repite solo.
//
//  FOTOS: las imágenes en /public/images son provisionales.
//  Reemplázalas por las fotos reales del salón (mismo nombre de
//  archivo) o cambia las rutas src aquí abajo.
// =============================================================

export type Photo = { src: string; cap: string };

// ---- Galería del salón (clave -> lista de fotos) ----
export const galleries: Record<string, Photo[]> = {
  salon: [
    { src: "/images/terraza-pergola.jpg", cap: "Terraza con pérgola y jardín" },
    { src: "/images/banquete-atardecer.jpg", cap: "Banquete al atardecer en la terraza" },
    { src: "/images/boda-montaje.jpg", cap: "Montaje de mesa para boda" },
    { src: "/images/salon-interior.jpg", cap: "Salón interior con iluminación de ambiente" },
    { src: "/images/fiesta-globos.jpg", cap: "Patio montado para fiesta con decoración" },
    { src: "/images/mesa-celebracion.jpg", cap: "Mesa montada para celebración" },
    { src: "/images/area-infantil.jpg", cap: "Área infantil con brincolín y alberca de pelotas" },
    { src: "/images/zona-juegos.jpg", cap: "Zona de juegos para los más pequeños" },
  ],
};

// ---- Servicios / tipos de evento ----
export type Servicio = {
  name: string;
  tag: string;
  meta: string;
  desc: string;
  cover: string | null;   // foto de portada
  tone: string;           // gradiente de respaldo si no hay foto
};

export const servicios: Servicio[] = [
  {
    name: "Bodas",
    tag: "Nuestro evento estrella",
    meta: "Ceremonia · recepción · fiesta",
    desc: "Un solo lugar para tu gran día: ceremonia al aire libre, recepción y pista bajo las estrellas. Coordinación, montaje y ambiente premium de principio a fin.",
    cover: "/images/boda-montaje.jpg",
    tone: "t3",
  },
  {
    name: "XV Años",
    tag: "Una noche inolvidable",
    meta: "Vals · cena · pista",
    desc: "El escenario perfecto para celebrar los quince: espacio amplio para el vals, cena montada y pista de baile, con la iluminación y el detalle que la ocasión merece.",
    cover: "/images/banquete-atardecer.jpg",
    tone: "t2",
  },
  {
    name: "Eventos Corporativos",
    tag: "Para tu empresa",
    meta: "Conferencias · cenas · fin de año",
    desc: "Reuniones, lanzamientos, cenas de empresa y posadas. Espacio flexible con montaje a tu medida y servicio profesional para impresionar a tus invitados.",
    cover: "/images/salon-interior.jpg",
    tone: "t1",
  },
  {
    name: "Cumpleaños y Sociales",
    tag: "Toda celebración",
    meta: "Cumpleaños · bautizos · reuniones",
    desc: "Cumpleaños, bautizos, aniversarios y reuniones familiares. Un ambiente cálido y elegante para grupos de cualquier tamaño, con área infantil disponible.",
    cover: "/images/fiesta-globos.jpg",
    tone: "t5",
  },
];

// ---- Menú / Paquetes ----
export type Paquete = {
  name: string;
  cui: string;            // subtítulo / capacidad
  price: string | null;   // precio por persona
  desc: string;
  gallery: string | null; // clave de galleries, o null
  cover: string | null;   // foto de portada
  tone: string;
};

export const paquetes: Paquete[] = [
  {
    name: "Paquete Esmeralda",
    cui: "Hasta 80 personas",
    price: "$650 / persona",
    desc: "Renta del salón, mobiliario y mantelería, menú de tres tiempos, bebida nacional y servicio de meseros. Ideal para celebraciones íntimas.",
    gallery: "salon",
    cover: "/images/mesa-celebracion.jpg",
    tone: "t2",
  },
  {
    name: "Paquete Turquesa",
    cui: "Hasta 150 personas",
    price: "$890 / persona",
    desc: "Todo lo del paquete Esmeralda más coctel de bienvenida, barra libre nacional, iluminación decorativa y coordinación del evento.",
    gallery: "salon",
    cover: "/images/boda-montaje.jpg",
    tone: "t3",
  },
  {
    name: "Paquete Aqua Premium",
    cui: "Hasta 250 personas",
    price: "$1,250 / persona",
    desc: "Experiencia completa: menú gourmet, barra libre premium, montaje personalizado, DJ, pista iluminada y coordinador dedicado para tu evento.",
    gallery: "salon",
    cover: "/images/salon-interior.jpg",
    tone: "t1",
  },
];

// ---- Hero / contacto ----
export const site = {
  hero: "/images/terraza-pergola.jpg",
  whatsapp: "https://wa.me/529837329998", // WhatsApp de contacto del salón
  email: "hola@adaraeventos.com",
};
