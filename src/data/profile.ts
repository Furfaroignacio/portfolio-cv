export const profile = {
  name: "Ignacio Maria Furfaro",
  role: "Automatización de procesos e Integraciones",
  location: "Buenos Aires, Argentina",
  headline:
    "Estudiante de Gestión de TI en UADE. Automatizo procesos e integro sistemas con n8n, APIs y webhooks. Co-creador de Ecko, una ticketera online en producción.",
  about:
    "Estudio la Licenciatura en Gestión de Tecnología de la Información en UADE (en 2027 curso 4to año). Me interesa que las cosas funcionen solas: conectar sistemas, sacar tareas repetitivas de encima y que los datos lleguen a donde tienen que llegar. Co-creé Ecko, una ticketera online con cobro por Mercado Pago, entradas con QR y conciliación automática de pagos, que ya se usó en eventos reales. Hoy me estoy especializando en automatización con n8n e IA. Busco una pasantía part-time en automatización de procesos, sistemas o desarrollo, y también tomo proyectos freelance.",

  email: "furfaroignacio@gmail.com",
  cvUrl: "/cv/Ignacio-Furfaro-CV.pdf",
  cvUrlEn: "/cv/Ignacio-Furfaro-CV-EN.pdf",
  availability: "Disponible para trabajar",
  links: {
    linkedin: "https://www.linkedin.com/in/ignaciomariafurfaro/",
    github: "https://github.com/Furfaroignacio",
  },
  skills: [
    "n8n",
    "Automatización de procesos",
    "APIs REST",
    "Webhooks",
    "IA / LLMs",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "Express",
    "SQL",
    "Prisma",
    "Mercado Pago API",
    "Google Workspace APIs",
    "React",
    "Tailwind",
    "Docker",
    "Git",
    "Testing",
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  /** Link externo (sitio o repo). Sin link, la tarjeta no es clickeable. */
  href?: string;
  /** Ruta sin sufijo: se usan <image>-640.webp y <image>-1280.webp. */
  image?: string;
  /** Ruta sin extensión: <video>.webm, <video>.mp4 y <video>-poster.webp. */
  video?: string;
};

export const projects: Project[] = [
  {
    title: "Ecko — Ticketera online",
    description:
      "Plataforma de venta de entradas en producción, desarrollada junto a un socio. Cobro con Mercado Pago en modo split, circuito automático webhook → entradas con QR → mail, conciliación de pagos cada 15 minutos, panel para organizadores y app de puerta. Piloto: ~120 entradas vendidas y validadas en After Six.",
    tags: ["Node.js", "TypeScript", "Express", "Prisma", "Mercado Pago", "Webhooks", "Docker"],
    href: "https://www.eckotickets.com.ar/",
    image: "/images/projects/ecko",
  },
  {
    title: "Buscador de pasantías automatizado (n8n + IA)",
    description:
      "Workflow diario que lee alertas de empleo de Gmail, usa un LLM (Gemini) para extraer y puntuar cada oferta según mi perfil, las guarda en Google Sheets sin duplicados y me envía un resumen solo con las que valen la pena.",
    tags: ["n8n", "Gemini", "Gmail API", "Google Sheets", "JavaScript"],
    href: "https://github.com/Furfaroignacio/n8n-buscador-pasantias",
    image: "/images/projects/buscador-n8n",
  },
  {
    title: "Bot de atención para pymes por WhatsApp (n8n + IA)",
    description:
      "Asistente que atiende a los clientes de un negocio por WhatsApp: responde consultas de servicios y precios, revisa la disponibilidad y reserva turnos en Google Sheets, que funciona como base de datos y CRM. El núcleo del agente no depende del canal, así que se puede sumar otro (Instagram, web) sin rehacerlo. La demo usa un negocio ficticio, Estudio Lumen (peluquería).",
    tags: ["n8n", "Gemini", "Agentes IA", "WhatsApp Cloud API", "Google Sheets"],
    video: "/videos/bot-whatsapp",
  },
  {
    title: "Lector de facturas con IA (n8n + Gemini)",
    description:
      "Automatización para estudios contables y pymes: las facturas que llegan en PDF por mail se leen con IA (incluso escaneadas) y se cargan solas en Google Sheets con proveedor, CUIT, letra, número, fechas, neto, IVA y total. Valida el CUIT y que los importes cierren, calcula el IVA crédito fiscal, no duplica y cada lunes envía un resumen con vencimientos y facturas a revisar.",
    tags: ["n8n", "Gemini", "Gmail API", "Google Sheets", "JavaScript"],
    href: "https://github.com/Furfaroignacio/lector-facturas-ia",
    image: "/images/projects/lector-facturas",
  },
];
