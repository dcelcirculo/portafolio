/* ===== Traducciones ===== */
const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.certs": "Certificaciones",
    "nav.projects": "Proyectos",
    "nav.contact": "Contáctame",
    "hero.eyebrow": "// hola, soy",
    "hero.role": "Backend Developer en formación",
    "hero.lede": "Estudiante de Ingeniería de Software, quinto semestre. Construyo aplicaciones backend con Python (FastAPI) y Java (Spring Boot), con frontends en React y despliegue en Docker. Hoy desarrollo software real para pequeños negocios desde mi agencia, Vektova AI Agency.",
    "about.p4": "Hoy trabajo como fundadora de <a href=\"https://vektova.com\" target=\"_blank\" rel=\"noopener\"><strong>Vektova AI Agency</strong></a>, donde desarrollo sitios, plataformas y automatizaciones con IA para pequeños negocios, sobre todo latinos en Estados Unidos.",
    "hero.btnProjects": "Ver proyectos",
    "hero.btnContact": "Contáctame",
    "about.eyebrow": "// 01 · sobre mí",
    "about.title": "De la teoría al backend en producción",
    "about.p1": 'Soy estudiante de Ingeniería de Software, actualmente en quinto semestre, y complemento mi formación universitaria en <strong>DevSenior Code</strong>, donde curso en paralelo:',
    "about.li1": "Java AI Backend Developer",
    "about.li2": "Python AI Backend Developer",
    "about.li3": "Máster en IA & Data Science",
    "about.li4": "Desarrollo móvil con Flutter",
    "about.p2": "Me enfoco en construir aplicaciones backend sólidas, con arquitectura en capas y buenas prácticas, y estoy ampliando ese conocimiento hacia inteligencia artificial y desarrollo móvil.",
    "about.p3": "Antes de programar trabajé cerca de 20 años en contabilidad, administración y comercio exterior en empresas familiares en Colombia. Por eso construyo software pensando en cómo lo usa de verdad un negocio: inventarios, ventas, facturación y operación diaria.",
    "skills.eyebrow": "// 02 · habilidades",
    "skills.title": "Con qué construyo",
    "skills.g1": "Backend",
    "skills.g2": "Otros lenguajes & plataformas",
    "skills.g3": "IA & datos",
    "skills.g4": "DevOps & herramientas",
    "skills.g5": "Bases de datos",
    "skills.g6": "Frontend & móvil",
    "skills.g7": "Integraciones",
    "skills.ml": "Machine Learning (fundamentos)",
    "skills.jwt": "Autenticación JWT",
    "skills.pdf": "Generación de PDF",
    "skills.agents": "Agentes de IA",
    "skills.stt": "Voz a texto local (Parakeet)",
    "certs.eyebrow": "// 03 · certificaciones",
    "certs.title": "Cartera de insignias",
    "certs.subtitle": "Certificaciones emitidas por Certiprof, verificables en Credly.",
    "projects.eyebrow": "// 04 · proyectos",
    "projects.subtitle": "Software real para clientes, productos propios y proyectos académicos. El código de los proyectos reales es privado porque maneja datos de clientes.",
    "projects.title": "Proyectos",
    "projects.private": "🔒 Código privado",
    "tag.live": "En producción",
    "tag.use": "En uso",
    "tag.progress": "En desarrollo",
    "tag.proto": "Prototipo",
    "tag.academic": "Académico",
    "group.client": "Para clientes",
    "group.client.desc": "Desarrollos a la medida que hoy usan negocios reales.",
    "pr.esm.title": "Sistema de Inventario y Ventas · Esmeralda Makeup",
    "pr.esm.desc": "Producto web instalable que licencio a pequeñas empresas: cada cliente lo tiene en su propio servidor, con su dominio y su base de datos. En producción desde noviembre de 2026 para Esmeralda Makeup, que compra en Estados Unidos y vende en Guatemala.",
    "pr.esm.f1": "Un solo código para todos los clientes; monedas, impuestos, logo y numeración se configuran desde la interfaz.",
    "pr.esm.f2": "Módulos adicionales (pedidos con anticipo y abonos, descuentos, reportes, tipo de cambio automático) que se activan con una licencia firmada digitalmente.",
    "pr.esm.f3": "Roles de dueña, vendedoras y bodega: cada uno ve solo lo suyo; las vendedoras solo ven quetzales.",
    "pr.esm.f4": "Escaneo de códigos de barras con la cámara del celular y pantallas pensadas primero para celular.",
    "pr.vel.title": "Viajando entre Letras · club de lectura",
    "pr.vel.desc": "Página web y plataforma para un club de lectura virtual. La página presenta las charlas como un viaje en avión (pases de abordar, counter de check-in, pasaporte lector), y el panel reemplaza lo que la dueña del club llevaba a mano en Telegram.",
    "pr.vel.f1": "Lecturas mensuales, inscripciones y correos automáticos con la guía y el acceso al grupo, que salen solo cuando la dueña los aprueba.",
    "pr.vel.f2": "Pagos y abonos con saldo por lectora, recordatorios de cobro y contabilidad del club.",
    "pr.vel.f3": "Bonos regalo, trueque de libros en vivo y generador de imágenes para redes.",
    "pr.vel.f4": "Manual de marca y sistema de diseño propios; más de 550 pruebas automáticas.",
    "pr.vel.link": "Ver sitio ↗",
    "pr.yuri.title": "Styled by Yurihanna · web y agenda de citas",
    "pr.yuri.desc": "Marca, página web bilingüe y agenda de citas para una estudiante de cosmetología en Vancouver, WA.",
    "pr.yuri.f1": "Identidad completa: logo, manual de marca y kit con los valores de diseño para otros proveedores.",
    "pr.yuri.f2": "Agenda real con panel para que ella maneje sus servicios y precios.",
    "pr.yuri.f3": "Correos de confirmación automáticos y cancelación en línea hasta 24 horas antes.",
    "pr.yuri.f4": "Herramienta para poner el logo en las fotos de Instagram, que luego se convirtió en Logo Stamp.",
    "pr.yuri.link": "Ver sitio ↗",
    "pr.casa.title": "Casa Nana · administración de arriendos",
    "pr.casa.desc": "Aplicación web a la medida para administrar los arriendos de una casa familiar, publicada en su propio subdominio.",
    "pr.casa.link": "Ver app ↗",
    "pr.cont.title": "Sistema Contable Local",
    "pr.cont.desc": "Sistema de contabilidad y facturación a la medida para un cliente: un pequeño negocio de servicios en Estados Unidos. Funciona sin internet, en la red local, y se usa desde la computadora o el celular.",
    "pr.cont.f1": "Captura de recibos con OCR y revisión humana antes de guardar cada transacción.",
    "pr.cont.f2": "Facturas en PDF; al marcar una factura como pagada se crea el ingreso automáticamente.",
    "pr.cont.f3": "Corte de caja, reportes para impuestos (JSON y CSV) e importación de extractos bancarios.",
    "pr.cont.f4": "Refactor que unificó tres fuentes de datos en una sola arquitectura basada en transacciones.",
    "pr.interp.title": "Interpreter Assistant",
    "pr.interp.desc": "Plataforma a la medida para un cliente que trabaja como intérprete independiente. Empezó como un extractor de citas de los portales de las agencias y creció a un asistente de agenda y kilometraje.",
    "pr.interp.f1": "Extracción automática de citas de varias plataformas, con paginación y exportación a CSV, Google Sheets y webhooks.",
    "pr.interp.f2": "Agenda automática que prioriza las citas según el ingreso.",
    "pr.interp.f3": "Cálculo de millaje encadenado entre citas consecutivas.",
    "pr.interp.f4": "Notificaciones por correo con plantillas HTML y acceso remoto seguro por Tailscale.",
    "group.own": "Productos propios · Vektova",
    "group.own.desc": "Herramientas que construí para mi agencia y mis negocios.",
    "pr.vektova.title": "Vektova AI Agency · sitio web",
    "pr.vektova.desc": "La página de mi agencia de desarrollo: servicios para pequeños negocios, proyectos realizados y contacto directo.",
    "pr.vektova.f1": "Identidad de marca propia, con el logo «Trayectoria» y su paleta de colores.",
    "pr.vektova.f2": "Conecta con las herramientas de la agencia: el portal de clientes y Logo Stamp.",
    "pr.vektova.link": "Ver sitio ↗",
    "pr.portal.title": "Portal de clientes · Vektova",
    "pr.portal.desc": "El portal con el que trabajo con mis clientes: les comparto cotizaciones, archivos y avances con un link privado, y llevo sus pagos.",
    "pr.portal.f1": "Publicación de páginas, sitios completos, PDF y documentos con links que no se pueden adivinar, organizados por carpetas y con conteo de visitas.",
    "pr.portal.f2": "Cotizaciones con numeración propia, extras opcionales y firma del cliente.",
    "pr.portal.f3": "Pagos en cuotas con recibo en PDF listo para enviar por correo o WhatsApp.",
    "pr.logo.title": "Logo Stamp",
    "pr.logo.desc": "Aplicación web para poner tu logo en tus fotos en segundos. Nació de la herramienta que hice para Styled by Yurihanna.",
    "pr.logo.f1": "La marca queda guardada: cada clienta tiene su link con su logo y sus colores ya cargados.",
    "pr.logo.f2": "Formatos listos para post, cuadrado e historia; todo se procesa en el navegador.",
    "pr.logo.link": "Probar ↗",
    "pr.agentes.title": "Equipo de agentes de IA · InvitaYa",
    "pr.agentes.desc": "Equipo de agentes que maneja la operación de mi tienda de invitaciones digitales en Etsy, con un panel donde apruebo cada paso.",
    "pr.agentes.f1": "Agentes de tendencias, diseño, página web, redes sociales, publicación en Etsy y ventas, coordinados entre sí.",
    "pr.agentes.f2": "El agente web diseña la página de cada colección, la prueba en el navegador y la revisa contra la tarjeta antes de entregarla.",
    "pr.agentes.f3": "Calendario de redes con botón «Aprobar la semana» y borradores de Etsy que se publican solo con mi aprobación.",
    "pr.juegos.title": "Juegos de escape y Novena · InvitaYa",
    "pr.juegos.desc": "Juegos digitales para jugar en familia en Navidad y Año Nuevo (escapes, Amigo Secreto con retos, ¿Quién se robó los regalos?) y una Novena de Aguinaldos web con identidad colombiana, con compra en línea y diploma al final.",
    "pr.juegos.f1": "Un solo catálogo, base de datos y panel para los juegos y la novena, en dos dominios.",
    "pr.juegos.f2": "Compra con código de partida y cambio de pantalla seguro entre dispositivos.",
    "pr.juegos.f3": "Panel para cambiar precios y días, crear regalos y ver las partidas; diploma en PDF al abrir el cofre final.",
    "pr.juegos.link": "Ver juegos ↗",
    "pr.juegos.link2": "Ver la Novena ↗",
    "pr.invitaya.title": "InvitaYa · tienda de invitaciones digitales",
    "pr.invitaya.desc": "Mi marca de invitaciones digitales editables en español para bodas, quinceañeras y baby shower, con su propia página además de la tienda en Etsy.",
    "pr.invitaya.f1": "Catálogo organizado por celebración, con páginas web para eventos, planners, kits y personalización.",
    "pr.invitaya.f2": "Reúne los juegos, la Novena y Giftkin, una lista de deseos de cumpleaños que viene en camino.",
    "pr.invitaya.link": "Ver sitio ↗",
    "pr.voice.title": "VoiceBridge",
    "pr.voice.desc": "Transcripción y traducción en vivo inglés ↔ español que corre 100% en mi computador, sin enviar audio a la nube.",
    "pr.voice.f1": "Detecta si se habla inglés o español y muestra la transcripción y la traducción sincronizadas.",
    "pr.voice.f2": "Se usa desde el celular por una conexión privada de Tailscale.",
    "pr.boveda.title": "Bóveda",
    "pr.boveda.desc": "Gestor de contraseñas local para guardar las claves y accesos de todos mis proyectos y clientes.",
    "pr.boveda.f1": "Base de datos cifrada, contraseña maestra con Argon2 y sesión que se bloquea sola.",
    "pr.boveda.f2": "Códigos de doble factor (TOTP), informe de salud de contraseñas y respaldos cifrados.",
    "pr.boveda.f3": "Paquetes cifrados para entregar los accesos de un proyecto al cliente.",
    "group.more": "Uso personal y académicos",
    "pr.alacena.title": "Alacena",
    "pr.alacena.desc": "App de inventario de despensa y lista de mercado, organizada por pasillos de supermercado.",
    "pr.alacena.f1": "Escaneo de códigos de barras con la cámara y datos de Open Food Facts.",
    "pr.alacena.f2": "Lectura de recibos con OpenAI Vision, después de que Tesseract no funcionó con recibos térmicos.",
    "pr.alacena.f3": "Historial de precios por tienda y alertas de productos por vencer.",
    "pr.hotel.title": "Hotel Management System",
    "pr.hotel.desc": "Sistema de gestión hotelera construido en Java con Spring Boot, siguiendo arquitectura en capas: entidades, repositorios, servicios y controladores. Incluye manejo de habitaciones, huéspedes, reservas y servicios adicionales.",
    "pr.hotel.link": "Ver repositorio ↗",
    "pr.vet.title": "VetCare",
    "pr.vet.desc": "Aplicación de gestión veterinaria desarrollada con Spring Boot y PostgreSQL. Administra información de veterinarios, pacientes y citas, aplicando restricciones y buenas prácticas de modelado con JPA.",
    "pr.vet.link": "Ver repositorio ↗",
    "projects.personal": "Proyecto personal",
    "contact.eyebrow": "// 05 · contacto",
    "contact.title": "Hablemos",
    "contact.subtitle": "Abierta a prácticas, primeras oportunidades y proyectos donde pueda seguir creciendo como desarrolladora backend.",
    "footer.text": "Carolina Gil Rojas — construido con HTML, CSS y JS.",
    "meta.title": "Carolina Gil Rojas — Backend Developer en formación",
    "meta.desc": "Portafolio de Carolina Gil Rojas, desarrolladora backend con Python (FastAPI), Java (Spring Boot), React y Docker."
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.certs": "Certifications",
    "nav.projects": "Projects",
    "nav.contact": "Contact me",
    "hero.eyebrow": "// hi, I'm",
    "hero.role": "Backend Developer in training",
    "hero.lede": "Software Engineering student, fifth semester. I build backend applications with Python (FastAPI) and Java (Spring Boot), with React frontends and Docker deployments. Today I build real software for small businesses through my agency, Vektova AI Agency.",
    "about.p4": "Today I run <a href=\"https://vektova.com\" target=\"_blank\" rel=\"noopener\"><strong>Vektova AI Agency</strong></a>, where I build websites, platforms and AI automations for small businesses, mostly Latino-owned businesses in the United States.",
    "hero.btnProjects": "View projects",
    "hero.btnContact": "Contact me",
    "about.eyebrow": "// 01 · about",
    "about.title": "From theory to backend in production",
    "about.p1": 'I\'m a Software Engineering student, currently in my fifth semester, and I complement my university studies at <strong>DevSenior Code</strong>, where I\'m taking:',
    "about.li1": "Java AI Backend Developer",
    "about.li2": "Python AI Backend Developer",
    "about.li3": "Master's in AI & Data Science",
    "about.li4": "Mobile development with Flutter",
    "about.p2": "I focus on building solid backend applications with layered architecture and good practices, and I'm expanding that knowledge toward artificial intelligence and mobile development.",
    "about.p3": "Before programming, I spent about 20 years in accounting, administration and import/export at family businesses in Colombia. That's why I build software around how a business actually runs: inventory, sales, invoicing and day-to-day operations.",
    "skills.eyebrow": "// 02 · skills",
    "skills.title": "What I build with",
    "skills.g1": "Backend",
    "skills.g2": "Other languages & platforms",
    "skills.g3": "AI & data",
    "skills.g4": "DevOps & tools",
    "skills.g5": "Databases",
    "skills.g6": "Frontend & mobile",
    "skills.g7": "Integrations",
    "skills.ml": "Machine Learning (fundamentals)",
    "skills.jwt": "JWT authentication",
    "skills.pdf": "PDF generation",
    "skills.agents": "AI agents",
    "skills.stt": "Local speech-to-text (Parakeet)",
    "certs.eyebrow": "// 03 · certifications",
    "certs.title": "Badge portfolio",
    "certs.subtitle": "Certifications issued by Certiprof, verifiable on Credly.",
    "projects.eyebrow": "// 04 · projects",
    "projects.subtitle": "Real software for clients, my own products and academic projects. The code for real projects is private because it handles client data.",
    "projects.title": "Projects",
    "projects.private": "🔒 Private code",
    "tag.live": "In production",
    "tag.use": "In use",
    "tag.progress": "In progress",
    "tag.proto": "Prototype",
    "tag.academic": "Academic",
    "group.client": "For clients",
    "group.client.desc": "Custom builds used today by real businesses.",
    "pr.esm.title": "Inventory & Sales System · Esmeralda Makeup",
    "pr.esm.desc": "Installable web product I license to small businesses: each client runs it on their own server, with their own domain and database. In production since November 2026 for Esmeralda Makeup, which buys in the United States and sells in Guatemala.",
    "pr.esm.f1": "One codebase for every client; currencies, taxes, logo and numbering are configured from the UI.",
    "pr.esm.f2": "Add-on modules (orders with deposits and installments, discounts, reports, automatic exchange rate) enabled through a digitally signed license.",
    "pr.esm.f3": "Owner, sales and warehouse roles: each sees only their part; sales staff only see quetzales.",
    "pr.esm.f4": "Barcode scanning with the phone camera and mobile-first screens.",
    "pr.vel.title": "Viajando entre Letras · book club",
    "pr.vel.desc": "Website and platform for a virtual book club. The site presents each talk as a flight (boarding passes, check-in counter, reader passport), and the admin panel replaces what the club owner used to track by hand on Telegram.",
    "pr.vel.f1": "Monthly readings, sign-ups and automatic emails with the guide and group access, sent only after the owner approves them.",
    "pr.vel.f2": "Payments and installments with a balance per reader, payment reminders and club accounting.",
    "pr.vel.f3": "Gift cards, live book swaps and an image generator for social media.",
    "pr.vel.f4": "Its own brand manual and design system; more than 550 automated tests.",
    "pr.vel.link": "Visit site ↗",
    "pr.yuri.title": "Styled by Yurihanna · website & booking",
    "pr.yuri.desc": "Brand, bilingual website and appointment booking for a cosmetology student in Vancouver, WA.",
    "pr.yuri.f1": "Full identity: logo, brand manual and a kit with design tokens for other vendors.",
    "pr.yuri.f2": "Real booking calendar with a panel where she manages her own services and prices.",
    "pr.yuri.f3": "Automatic confirmation emails and online cancellation up to 24 hours before.",
    "pr.yuri.f4": "A tool to stamp the logo on Instagram photos, which later became Logo Stamp.",
    "pr.yuri.link": "Visit site ↗",
    "pr.casa.title": "Casa Nana · rental management",
    "pr.casa.desc": "Custom web app to manage the rentals of a family home, published on its own subdomain.",
    "pr.casa.link": "Open app ↗",
    "pr.cont.title": "Local Accounting System",
    "pr.cont.desc": "Custom accounting and invoicing system for a client: a small services business in the United States. Works offline on the local network, from a computer or a phone.",
    "pr.cont.f1": "Receipt capture with OCR and human review before each transaction is saved.",
    "pr.cont.f2": "PDF invoices; marking an invoice as paid creates the income entry automatically.",
    "pr.cont.f3": "Cash reconciliation, tax reports (JSON and CSV) and bank statement imports.",
    "pr.cont.f4": "Refactor that unified three data sources into a single transaction-based architecture.",
    "pr.interp.title": "Interpreter Assistant",
    "pr.interp.desc": "Custom platform for a client who works as an independent interpreter. It started as an appointment extractor for agency portals and grew into a scheduling and mileage assistant.",
    "pr.interp.f1": "Automatic appointment extraction from several platforms, with pagination and export to CSV, Google Sheets and webhooks.",
    "pr.interp.f2": "Auto-scheduler that prioritizes appointments by income.",
    "pr.interp.f3": "Chained mileage calculation between consecutive appointments.",
    "pr.interp.f4": "Email notifications with HTML templates and secure remote access through Tailscale.",
    "group.own": "My own products · Vektova",
    "group.own.desc": "Tools I built for my agency and my businesses.",
    "pr.vektova.title": "Vektova AI Agency · website",
    "pr.vektova.desc": "My development agency’s website: services for small businesses, past projects and direct contact.",
    "pr.vektova.f1": "Its own brand identity, with the “Trajectory” logo and color palette.",
    "pr.vektova.f2": "Connects to the agency’s tools: the client portal and Logo Stamp.",
    "pr.vektova.link": "Visit site ↗",
    "pr.portal.title": "Client Portal · Vektova",
    "pr.portal.desc": "The portal I use to work with my clients: I share quotes, files and progress through a private link, and track their payments.",
    "pr.portal.f1": "Publishes pages, full sites, PDFs and documents through unguessable links, organized in folders with view counts.",
    "pr.portal.f2": "Numbered quotes with optional extras and client signature.",
    "pr.portal.f3": "Installment payments with a PDF receipt ready to send by email or WhatsApp.",
    "pr.logo.title": "Logo Stamp",
    "pr.logo.desc": "Web app to stamp your logo on your photos in seconds. It grew out of the tool I built for Styled by Yurihanna.",
    "pr.logo.f1": "The brand stays saved: each client gets a link with her logo and colors already loaded.",
    "pr.logo.f2": "Ready-made formats for post, square and story; everything is processed in the browser.",
    "pr.logo.link": "Try it ↗",
    "pr.agentes.title": "AI agent team · InvitaYa",
    "pr.agentes.desc": "A team of agents that runs the operation of my digital invitation shop on Etsy, with a panel where I approve each step.",
    "pr.agentes.f1": "Trends, design, web page, social media, Etsy listing and sales agents that coordinate with each other.",
    "pr.agentes.f2": "The web agent designs each collection page, tests it in the browser and reviews it against the card before delivering it.",
    "pr.agentes.f3": "Social calendar with an “Approve the week” button and Etsy drafts that go live only after my approval.",
    "pr.juegos.title": "Escape games & Novena · InvitaYa",
    "pr.juegos.desc": "Digital games for families to play at Christmas and New Year (escape rooms, Secret Santa with challenges, Who stole the presents?) and a web-based Colombian Novena de Aguinaldos, with online purchase and a diploma at the end.",
    "pr.juegos.f1": "One catalog, database and admin panel for the games and the novena, across two domains.",
    "pr.juegos.f2": "Purchase with a game code and safe hand-off between devices.",
    "pr.juegos.f3": "Panel to change prices and duration, create gifts and review games; PDF diploma when the final chest opens.",
    "pr.juegos.link": "See the games ↗",
    "pr.juegos.link2": "See the Novena ↗",
    "pr.invitaya.title": "InvitaYa · digital invitation shop",
    "pr.invitaya.desc": "My brand of editable Spanish-language digital invitations for weddings, quinceañeras and baby showers, with its own website alongside the Etsy shop.",
    "pr.invitaya.f1": "Catalog organized by celebration, with event websites, planners, kits and personalization.",
    "pr.invitaya.f2": "Brings together the games, the Novena and Giftkin, an upcoming birthday wish list.",
    "pr.invitaya.link": "Visit site ↗",
    "pr.voice.title": "VoiceBridge",
    "pr.voice.desc": "Live English ↔ Spanish transcription and translation that runs 100% on my own computer, without sending audio to the cloud.",
    "pr.voice.f1": "Detects whether English or Spanish is spoken and shows the transcript and translation side by side.",
    "pr.voice.f2": "Used from a phone through a private Tailscale connection.",
    "pr.boveda.title": "Bóveda",
    "pr.boveda.desc": "Local password manager for the keys and credentials of all my projects and clients.",
    "pr.boveda.f1": "Encrypted database, Argon2 master password and a session that locks itself.",
    "pr.boveda.f2": "Two-factor (TOTP) codes, password health report and encrypted backups.",
    "pr.boveda.f3": "Encrypted packages to hand over a project’s credentials to the client.",
    "group.more": "Personal & academic",
    "pr.alacena.title": "Alacena",
    "pr.alacena.desc": "Pantry inventory and shopping list app, organized by supermarket aisles.",
    "pr.alacena.f1": "Barcode scanning with the camera and product data from Open Food Facts.",
    "pr.alacena.f2": "Receipt reading with OpenAI Vision, after Tesseract failed on thermal receipts.",
    "pr.alacena.f3": "Price history per store and alerts for products about to expire.",
    "pr.hotel.title": "Hotel Management System",
    "pr.hotel.desc": "Hotel management system built in Java with Spring Boot, following a layered architecture: entities, repositories, services and controllers. Handles rooms, guests, bookings and extra services.",
    "pr.hotel.link": "View repository ↗",
    "pr.vet.title": "VetCare",
    "pr.vet.desc": "Veterinary management application built with Spring Boot and PostgreSQL. Manages vets, patients and appointments, applying constraints and good JPA modeling practices.",
    "pr.vet.link": "View repository ↗",
    "projects.personal": "Personal project",
    "contact.eyebrow": "// 05 · contact",
    "contact.title": "Let's talk",
    "contact.subtitle": "Open to internships, first opportunities and projects where I can keep growing as a backend developer.",
    "footer.text": "Carolina Gil Rojas — built with HTML, CSS and JS.",
    "meta.title": "Carolina Gil Rojas — Backend Developer in training",
    "meta.desc": "Portfolio of Carolina Gil Rojas, backend developer working with Python (FastAPI), Java (Spring Boot), React and Docker."
  }
};

/* ===== Datos de certificaciones ===== */
const badges = [
  {
    title: "Especialista en fundamentos de IA",
    titleEn: "AI Fundamentals Specialist",
    issuer: "Certiprof",
    exp: "Vence 1 jul 2029",
    expEn: "Expires Jul 1, 2029",
    verify: "https://www.credly.com/badges/03bd6e26-4c6e-49da-a0ce-66813986c289/public_url"
  },
  {
    title: "Python Junior Developer",
    titleEn: "Python Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 17 jun 2029",
    expEn: "Expires Jun 17, 2029",
    verify: "https://www.credly.com/badges/825ddf95-21c2-4a5f-bdfb-b3937119dd67/public_url"
  },
  {
    title: "Java Backend Developer",
    titleEn: "Java Backend Developer",
    issuer: "Certiprof",
    exp: "Vence 20 mar 2029",
    expEn: "Expires Mar 20, 2029",
    verify: "https://www.credly.com/badges/3f3d11fd-27bd-4c50-a9c3-533f1a947d6f/public_url"
  },
  {
    title: "Flutter Junior Developer",
    titleEn: "Flutter Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 10 mar 2029",
    expEn: "Expires Mar 10, 2029",
    verify: "https://www.credly.com/badges/20aace96-1fd3-4f92-8829-dc312c05a34a/public_url"
  },
  {
    title: "Java Junior Developer",
    titleEn: "Java Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 21 oct 2028",
    expEn: "Expires Oct 21, 2028",
    verify: "https://www.credly.com/badges/5c1dec64-37bc-4ea9-9399-3582ce59d169/public_url"
  }
];

const badgeIcon = `<svg class="badge-card__icon" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 2 44 10V22C44 33.6 36.3 42.4 24 46 11.7 42.4 4 33.6 4 22V10L24 2Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M16 24l5.5 5.5L33 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

function renderBadges(lang){
  const grid = document.getElementById("badges-grid");
  if(!grid) return;
  const verifyLabel = lang === "en" ? "Verify badge ↗" : "Verificar insignia ↗";
  grid.innerHTML = badges.map(b => `
    <div class="badge-card reveal is-visible">
      ${badgeIcon}
      <p class="badge-card__title">${lang === "en" ? b.titleEn : b.title}</p>
      <p class="badge-card__issuer">${b.issuer}</p>
      <p class="badge-card__exp">${lang === "en" ? b.expEn : b.exp}</p>
      ${b.verify ? `<a class="badge-card__verify" href="${b.verify}" target="_blank" rel="noopener">${verifyLabel}</a>` : ""}
    </div>
  `).join("");
}

/* ===== Animación de terminal ===== */
function getTerminalLines(lang){
  return lang === "en" ? [
    { prompt: "$ whoami", output: "Carolina Gil Rojas" },
    { prompt: "$ stack --list", output: "Python · FastAPI · Java · Spring Boot · React · Docker" },
    { prompt: "$ status", output: "Backend Developer in training" }
  ] : [
    { prompt: "$ whoami", output: "Carolina Gil Rojas" },
    { prompt: "$ stack --list", output: "Python · FastAPI · Java · Spring Boot · React · Docker" },
    { prompt: "$ status", output: "Backend Developer en formación" }
  ];
}

function typeTerminal(lang){
  const el = document.getElementById("terminal-body");
  if(!el) return;
  const terminalLines = getTerminalLines(lang);
  let lineIndex = 0, charIndex = 0, phase = "prompt", buffer = "";

  function step(){
    const line = terminalLines[lineIndex];
    const target = phase === "prompt" ? line.prompt : line.output;

    if(charIndex <= target.length){
      let html = buffer;
      const partial = target.slice(0, charIndex);
      if(phase === "prompt"){
        html += `<span class="prompt">${partial}</span><span class="cursor"></span>`;
      } else {
        html += `<span class="prompt">${line.prompt}</span>\n${partial}<span class="cursor"></span>`;
      }
      el.innerHTML = html;
      charIndex++;
      setTimeout(step, phase === "prompt" ? 45 : 22);
      return;
    }

    if(phase === "prompt"){
      buffer += `<span class="prompt">${line.prompt}</span>\n`;
      phase = "output";
      charIndex = 0;
      setTimeout(step, 250);
    } else {
      buffer += `${line.output}\n\n`;
      lineIndex++;
      phase = "prompt";
      charIndex = 0;
      if(lineIndex < terminalLines.length){
        setTimeout(step, 350);
      } else {
        el.innerHTML = buffer + `<span class="cursor"></span>`;
      }
    }
  }
  step();
}

/* ===== Reveal on scroll ===== */
function setupReveal(){
  const targets = document.querySelectorAll(".section, .project, .contact__card");
  targets.forEach(t => t.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(t => observer.observe(t));
}

/* ===== Menú móvil ===== */
function setupMenu(){
  const burger = document.getElementById("burger");
  const links = document.querySelector(".nav__links");
  if(!burger || !links) return;
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));
}

/* ===== Idioma ===== */
function applyLanguage(lang){
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if(dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if(dict[key] !== undefined) el.innerHTML = dict[key];
  });
  const titleEl = document.getElementById("page-title");
  const descEl = document.getElementById("page-desc");
  if(titleEl) titleEl.textContent = dict["meta.title"];
  if(descEl) descEl.setAttribute("content", dict["meta.desc"]);

  const langLabel = document.getElementById("lang-label");
  if(langLabel) langLabel.textContent = lang === "en" ? "ES" : "EN";

  renderBadges(lang);
  typeTerminal(lang);

  localStorage.setItem("portfolio-lang", lang);
}

function setupLangToggle(){
  const btn = document.getElementById("lang-toggle");
  if(!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.lang === "en" ? "en" : "es";
    applyLanguage(current === "en" ? "es" : "en");
  });
}

/* ===== Tema ===== */
function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
}

function setupThemeToggle(){
  const btn = document.getElementById("theme-toggle");
  if(!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("portfolio-theme")
    || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const savedLang = localStorage.getItem("portfolio-lang")
    || (navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "es");

  applyTheme(savedTheme);
  setupReveal();
  setupMenu();
  setupThemeToggle();
  setupLangToggle();
  applyLanguage(savedLang);
});
