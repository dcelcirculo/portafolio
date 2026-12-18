/* ===== Traducciones ===== */
const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.certs": "Certificaciones",
    "nav.projects": "Proyectos",
    "nav.contact": "Contáctame",
    "hero.eyebrow": "// hola, soy",
    "hero.role": "Backend Developer · Python y Java",
    "hero.lede": "Desarrolladora backend certificada en Python y Java. Construyo aplicaciones backend con Python (FastAPI) y Java (Spring Boot), con frontends en React y despliegue en Docker. Hoy desarrollo software real para pequeños negocios desde mi agencia, Vektova AI Agency.",
    "about.p4": "Hoy trabajo como fundadora de <a href=\"https://vektova.com\" target=\"_blank\" rel=\"noopener\"><strong>Vektova AI Agency</strong></a>, donde desarrollo sitios, plataformas y automatizaciones con IA para pequeños negocios, sobre todo latinos en Estados Unidos.",
    "hero.btnProjects": "Ver proyectos",
    "hero.btnContact": "Contáctame",
    "about.eyebrow": "// 01 · sobre mí",
    "about.title": "De la teoría al backend en producción",
    "about.p1": 'Estudio Ingeniería de Software en el Politécnico Grancolombiano (hoy en pausa) y sigo formándome en <strong>DevSenior Code</strong>, donde ya completé la ruta Backend en Java y en Python, y la ruta Full Stack en Java:',
    "about.li1": "Java Backend Developer",
    "about.li2": "Python Backend Developer",
    "about.li5": "Java Full Stack Developer",
    "about.li6": "Python Full Stack Developer",
    "about.li3": "Máster en IA & Data Science",
    "about.li4": "Desarrollo móvil con Flutter",
    "about.done": "Completado",
    "about.now": "En curso:",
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
    "certs.subtitle": "Certificaciones de DevSenior Code y Certiprof, cada una verificable en línea.",
    "projects.eyebrow": "// 04 · proyectos",
    "projects.subtitle": "Software real para clientes, productos propios y proyectos académicos. El código de los proyectos reales es privado porque maneja datos de clientes.",
    "projects.title": "Proyectos",
    "projects.private": "🔒 Código privado",
    "tag.live": "En producción",
    "tag.use": "En uso",
    "tag.progress": "En desarrollo",
    "tag.proto": "Prototipo",
    "tag.academic": "Académico",
    "group.featured": "Casos destacados",
    "group.featured.desc": "Tres proyectos reales contados de principio a fin: el problema, lo que construí y el resultado.",
    "pr.esm.title": "Sistema de Inventario y Ventas",
    "pr.esm.desc": "Producto web instalable que licencio a pequeñas empresas: cada cliente lo tiene en su propio servidor, con su dominio y su base de datos. En producción desde noviembre de 2026 para una tienda de maquillaje que compra en Estados Unidos y vende en Guatemala.",
    "case.l0": "El reto",
    "pr.esm.c0": "La dueña vive en Estados Unidos y compra en dólares; sus vendedoras están en Guatemala y venden sobre pedido, en quetzales, con anticipo y abonos. Necesitaba controlar inventario, pedidos y pagos sin que las vendedoras vieran costos en dólares.",
    "case.l1": "Lo que construí",
    "pr.esm.c1": "Un sistema web pensado para el celular, con roles de dueña, vendedoras y bodega; pedidos con anticipo, abonos y comprobante; escaneo de códigos con la cámara; tipo de cambio automático del Banco de Guatemala y ayuda distinta para cada rol.",
    "case.l2": "Lo más difícil",
    "pr.esm.c2": "Hacerlo como producto y no como desarrollo único: un solo código para todos los clientes, donde monedas, impuestos y numeración se configuran en la base de datos y cada módulo adicional se activa con una licencia firmada digitalmente.",
    "case.l3": "Resultado",
    "pr.esm.c3": "En producción desde noviembre de 2026 en el servidor y el dominio de la clienta. La misma base queda lista para instalarse en otros negocios.",
    "pr.vel.title": "Viajando entre Letras · club de lectura",
    "pr.vel.desc": "Página web y plataforma para un club de lectura virtual. La página presenta las charlas como un viaje en avión (pases de abordar, counter de check-in, pasaporte lector), y el panel reemplaza lo que la dueña del club llevaba a mano en Telegram.",
    "pr.vel.c0": "La dueña del club lo manejaba a mano en Telegram: inscripciones, envío de guías y enlaces a los grupos, y los pagos. Muchas lectoras pagan por abonos o cuando pueden, así que llevar las cuentas era difícil.",
    "pr.vel.c1": "Una página con identidad propia, donde cada charla es un vuelo (pases de abordar, counter de check-in, pasaporte lector), y un panel donde la dueña maneja lecturas, inscripciones, correos, pagos, bonos regalo, trueques y retos de lectura.",
    "pr.vel.c2": "Los pagos flexibles: la dueña aprueba la inscripción aunque la lectora deba, el sistema lleva el saldo de cada lectura, carga deudas antiguas y envía recordatorios que ella configura. Ningún correo con guía o enlace sale sin su aprobación.",
    "pr.vel.c3": "En línea en viajandoentreletras.com. Lo que antes eran mensajes y cuentas a mano ahora es un panel con estado de cuenta por lectora, respaldado por más de 550 pruebas automáticas.",
    "pr.vel.link": "Ver sitio ↗",
    "pr.casa.title": "Casa Nana · administración de arriendos",
    "pr.casa.desc": "Aplicación web para administrar los cinco apartamentos de una casa familiar: la cartera mensual de cada uno, los gastos y el fondo compartido.",
    "pr.casa.c0": "En la casa de una señora viven tres de sus hijos con sus familias; otros dos hijos, que viven fuera, aportan una cuota mensual para el mantenimiento de la casa y el cuidado de la abuela. La familia necesitaba saber cuánto entraba, cuánto salía, quién había pagado y quién debía.",
    "pr.casa.c1": "Cuotas mensuales por apartamento con vencimiento el día 5, pagos parciales y anticipados, libro de caja con gastos y préstamos, comprobantes de pago y reportes en PDF. Cada arrendatario entra a su propio panel y solo ve sus pagos, lo que debe y el saldo del fondo común.",
    "pr.casa.c2": "Que las cuentas fueran exactas y confiables entre familiares: cada pago se aplica primero a la deuda más antigua, el libro de caja es auditable y el cierre de mes, las cuotas y los respaldos cifrados corren solos. Incluye doble factor de autenticación, protección CSRF y permisos separados.",
    "pr.casa.c3": "En uso en arriendos.vektova.com: la familia tiene una sola fuente, clara para todos, de las entradas y salidas de dinero y de quién está al día.",
    "pr.casa.link": "Ver app ↗",
    "group.client": "Más proyectos para clientes",
    "group.client.desc": "Desarrollos a la medida que hoy usan negocios reales.",
    "pr.yuri.title": "Styled by Yurihanna · web y agenda de citas",
    "pr.yuri.desc": "Marca, página web bilingüe y agenda de citas para una estudiante de cosmetología en Vancouver, WA.",
    "pr.yuri.f1": "Identidad completa: logo, manual de marca y kit con los valores de diseño para otros proveedores.",
    "pr.yuri.f2": "Agenda real con panel para que ella maneje sus servicios y precios.",
    "pr.yuri.f3": "Correos de confirmación automáticos y cancelación en línea hasta 24 horas antes.",
    "pr.yuri.f4": "Herramienta para poner el logo en las fotos de Instagram, que luego se convirtió en Logo Stamp.",
    "pr.yuri.link": "Ver sitio ↗",
    "pr.pagos.title": "Pagos de casa · registro familiar de pagos",
    "pr.pagos.desc": "Aplicación para que una familia registre y consulte los pagos de los servicios de la casa, que antes quedaban sueltos como fotos en un chat de WhatsApp.",
    "pr.pagos.f1": "Importación del historial desde las fotos del chat, con revisión antes de contabilizar: 53 pagos y 64 comprobantes organizados.",
    "pr.pagos.f2": "Cada mes muestra qué está pagado y qué falta; pagos completos o por abonos con su comprobante.",
    "pr.pagos.f3": "Comprobantes privados, detección de fotos duplicadas y roles de administradora y familiares; se instala en el celular.",
    "pr.pagos.link": "Ver app ↗",
    "pr.cont.title": "Sistema Contable Local",
    "pr.cont.desc": "Sistema de contabilidad y facturación a la medida para un cliente: un pequeño negocio de servicios en Estados Unidos. Funciona sin internet, en la red local, y se usa desde la computadora o el celular.",
    "pr.cont.f1": "Captura de recibos con OCR y revisión humana antes de guardar cada transacción.",
    "pr.cont.f2": "Facturas en PDF; al marcar una factura como pagada se crea el ingreso automáticamente.",
    "pr.cont.f3": "Corte de caja, reportes para impuestos (JSON y CSV) e importación de extractos bancarios.",
    "pr.cont.f4": "Refactor que unificó tres fuentes de datos en una sola arquitectura basada en transacciones.",
    "pr.interp.title": "Interpreter Assistant",
    "pr.interp.desc": "Plataforma a la medida para un cliente que trabaja como intérprete independiente: le organiza el trabajo del día a día y le lleva las cuentas de lo que cobra cada mes.",
    "pr.interp.f1": "Agenda organizada en un solo lugar, que ayuda a priorizar el trabajo según el ingreso.",
    "pr.interp.f2": "Registro del millaje entre citas consecutivas, listo para cobrarlo.",
    "pr.interp.f3": "Resumen de los cobros de cada mes y avisos por correo, con acceso remoto seguro.",
    "group.own": "Productos propios · Vektova",
    "group.own.desc": "Herramientas que construí para mi agencia y mis negocios.",
    "pr.vektova.title": "Vektova AI Agency · sitio web",
    "pr.vektova.desc": "La página de mi agencia de desarrollo: servicios para pequeños negocios, proyectos realizados y contacto directo.",
    "pr.vektova.f1": "Identidad de marca propia, con el logo «Trayectoria» y su paleta de colores.",
    "pr.vektova.f2": "Conecta con las herramientas de la agencia: el portal de clientes y Logo Stamp.",
    "pr.vektova.link": "Ver sitio ↗",
    "pr.vekclock.title": "VekClock · control de horas",
    "pr.vekclock.desc": "Servicio web para que negocios pequeños registren las horas de sus empleados sin tarjetas de papel. Hoy está en fase de diseño: arquitectura, modelo de datos, reglas de cálculo y plan por fases ya definidos.",
    "pr.vekclock.f1": "Reemplaza la tarjeta semanal: entradas y salidas, horas regulares y extra, descansos y redondeo calculados solos.",
    "pr.vekclock.f2": "Modo kiosko, funcionamiento sin conexión, correcciones del supervisor y reportes para nómina.",
    "pr.vekclock.f3": "Varias empresas en una sola instalación, con planes gratis, básico y pro.",
    "pr.portal.title": "Portal de clientes · Vektova",
    "pr.portal.desc": "El portal con el que trabajo con mis clientes: les comparto cotizaciones, archivos y avances con un link privado, y llevo sus pagos.",
    "pr.portal.f1": "Publicación de páginas, sitios completos, PDF y documentos con links que no se pueden adivinar, organizados por carpetas y con conteo de visitas.",
    "pr.portal.f2": "Cotizaciones con numeración propia, extras opcionales y firma del cliente.",
    "pr.portal.f3": "Pagos en cuotas con recibo en PDF listo para enviar por correo o WhatsApp.",
    "pr.logo.title": "Logo Stamp",
    "pr.logo.desc": "Aplicación web para poner tu logo en tus fotos en segundos. Nació de la herramienta que hice para Styled by Yurihanna.",
    "pr.logo.f1": "La marca queda guardada: cada clienta tiene su link con su logo y sus colores ya cargados.",
    "pr.logo.f2": "Formatos listos para post, cuadrado e historia; todo se procesa en el navegador.",
    "pr.logo.link": "Ver avance ↗",
    "pr.giftkin.title": "Giftkin · lista de deseos de cumpleaños · InvitaYa",
    "pr.giftkin.desc": "Parte de la línea de productos de InvitaYa: una página personal donde la cumpleañera comparte sus deseos y sus invitados reservan regalos sin repetirse.",
    "pr.giftkin.f1": "Lista personal con foto, gustos y enlaces a regalos, incluida la lista de Amazon; se comparte con un solo enlace.",
    "pr.giftkin.f2": "Reservas discretas y felicitaciones: quién regaló qué se descubre desde el día siguiente a la fiesta.",
    "pr.giftkin.f3": "Pensada para conectarse con el RSVP de InvitaYa en una misma celebración; compras aún no habilitadas.",
    "pr.giftkin.link": "Ver demostración ↗",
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
    "pr.invitaya.desc": "Mi marca de invitaciones digitales editables en español para bodas, quinceañeras y baby shower. Su propia tienda en línea reúne las invitaciones, Giftkin, los juegos y la Novena, además de la tienda en Etsy.",
    "pr.invitaya.f1": "Catálogo por celebración y por producto (invitaciones, páginas web, planners, kits y personalización), con buscador y orden por código.",
    "pr.invitaya.f2": "Compra directa en dólares con el impuesto calculado al pagar, y acceso con código para quien ya compró.",
    "pr.invitaya.f3": "En español y en inglés, pensada para enviar todo por celular.",
    "pr.invitaya.link": "invitaya.net ↗",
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
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "shot.demo": "Datos de demostración",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "case.l0": "El reto",
    "case.l1": "Lo que construí",
    "case.l2": "Lo más difícil",
    "case.l3": "Resultado",
    "projects.personal": "Proyecto personal",
    "contact.eyebrow": "// 05 · contacto",
    "contact.title": "Hablemos",
    "contact.agency": "Mi agencia",
    "contact.subtitle": "Abierta a oportunidades como desarrolladora backend y a proyectos para pequeños negocios a través de Vektova.",
    "footer.text": "Carolina Gil Rojas — construido con HTML, CSS y JS.",
    "meta.title": "Carolina Gil Rojas — Backend Developer · Python y Java",
    "meta.desc": "Portafolio de Carolina Gil Rojas, desarrolladora backend con Python (FastAPI), Java (Spring Boot), React y Docker."
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.certs": "Certifications",
    "nav.projects": "Projects",
    "nav.contact": "Contact me",
    "hero.eyebrow": "// hi, I'm",
    "hero.role": "Backend Developer · Python & Java",
    "hero.lede": "Certified Python and Java backend developer. I build backend applications with Python (FastAPI) and Java (Spring Boot), with React frontends and Docker deployments. Today I build real software for small businesses through my agency, Vektova AI Agency.",
    "about.p4": "Today I run <a href=\"https://vektova.com\" target=\"_blank\" rel=\"noopener\"><strong>Vektova AI Agency</strong></a>, where I build websites, platforms and AI automations for small businesses, mostly Latino-owned businesses in the United States.",
    "hero.btnProjects": "View projects",
    "hero.btnContact": "Contact me",
    "about.eyebrow": "// 01 · about",
    "about.title": "From theory to backend in production",
    "about.p1": 'I study Software Engineering at Politécnico Grancolombiano (currently on hold) and keep training at <strong>DevSenior Code</strong>, where I have completed the Backend track in Java and Python, and the Full Stack track in Java:',
    "about.li1": "Java Backend Developer",
    "about.li2": "Python Backend Developer",
    "about.li5": "Java Full Stack Developer",
    "about.li6": "Python Full Stack Developer",
    "about.li3": "Master's in AI & Data Science",
    "about.li4": "Mobile development with Flutter",
    "about.done": "Completed",
    "about.now": "In progress:",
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
    "certs.subtitle": "Certifications from DevSenior Code and Certiprof, each verifiable online.",
    "projects.eyebrow": "// 04 · projects",
    "projects.subtitle": "Real software for clients, my own products and academic projects. The code for real projects is private because it handles client data.",
    "projects.title": "Projects",
    "projects.private": "🔒 Private code",
    "tag.live": "In production",
    "tag.use": "In use",
    "tag.progress": "In progress",
    "tag.proto": "Prototype",
    "tag.academic": "Academic",
    "group.featured": "Featured case studies",
    "group.featured.desc": "Three real projects told end to end: the problem, what I built and the outcome.",
    "pr.esm.title": "Inventory & Sales System",
    "pr.esm.desc": "Installable web product I license to small businesses: each client runs it on their own server, with their own domain and database. In production since November 2026 for a makeup store that buys in the United States and sells in Guatemala.",
    "case.l0": "The challenge",
    "pr.esm.c0": "The owner lives in the United States and buys in dollars; her sales team is in Guatemala and sells to order, in quetzales, with deposits and installments. She needed to control inventory, orders and payments without the sales team seeing dollar costs.",
    "case.l1": "What I built",
    "pr.esm.c1": "A mobile-first web system with owner, sales and warehouse roles; orders with deposits, installments and receipts; barcode scanning with the camera; automatic Bank of Guatemala exchange rate and role-specific help.",
    "case.l2": "The hardest part",
    "pr.esm.c2": "Building it as a product rather than a one-off: one codebase for every client, where currencies, taxes and numbering live in the database and each add-on module is enabled by a digitally signed license.",
    "case.l3": "Outcome",
    "pr.esm.c3": "In production since November 2026 on the client’s own server and domain. The same base is ready to be installed for other businesses.",
    "pr.vel.title": "Viajando entre Letras · book club",
    "pr.vel.desc": "Website and platform for a virtual book club. The site presents each talk as a flight (boarding passes, check-in counter, reader passport), and the admin panel replaces what the club owner used to track by hand on Telegram.",
    "pr.vel.c0": "The club owner ran her book club by hand on Telegram: sign-ups, sending guides and group links, and payments. Many readers pay in installments or whenever they can, so keeping the books was hard.",
    "pr.vel.c1": "A site with its own identity, where every talk is a flight (boarding passes, check-in counter, reader passport), and a panel where the owner manages readings, sign-ups, emails, payments, gift cards, book swaps and reading challenges.",
    "pr.vel.c2": "Flexible payments: the owner approves a sign-up even if the reader still owes, the system tracks the balance of each reading, loads old debts and sends reminders she configures. No email with a guide or link goes out without her approval.",
    "pr.vel.c3": "Live at viajandoentreletras.com. What used to be messages and hand-kept accounts is now a panel with a statement per reader, backed by more than 550 automated tests.",
    "pr.vel.link": "Visit site ↗",
    "pr.casa.title": "Casa Nana · rental management",
    "pr.casa.desc": "Web app to manage the five apartments of a family home: each one’s monthly dues, the expenses and the shared fund.",
    "pr.casa.c0": "Three of a woman’s children live in her house with their families; two more children who live elsewhere pay a monthly fee for the house’s upkeep and their mother’s care. The family needed to know how much came in, how much went out, who had paid and who owed.",
    "pr.casa.c1": "Monthly dues per apartment due on the 5th, partial and advance payments, a cash ledger with expenses and loans, payment receipts and PDF reports. Each tenant logs into their own panel and sees only their payments, what they owe and the shared fund balance.",
    "pr.casa.c2": "Making the accounts exact and trustworthy between relatives: each payment is applied to the oldest debt first, the cash ledger is auditable, and the monthly closing, dues and encrypted backups run on their own. It includes two-factor authentication, CSRF protection and separate permissions.",
    "pr.casa.c3": "In use at arriendos.vektova.com: the family has one clear source for money coming in and going out and for who is up to date.",
    "pr.casa.link": "Open app ↗",
    "group.client": "More client projects",
    "group.client.desc": "Custom builds used today by real businesses.",
    "pr.yuri.title": "Styled by Yurihanna · website & booking",
    "pr.yuri.desc": "Brand, bilingual website and appointment booking for a cosmetology student in Vancouver, WA.",
    "pr.yuri.f1": "Full identity: logo, brand manual and a kit with design tokens for other vendors.",
    "pr.yuri.f2": "Real booking calendar with a panel where she manages her own services and prices.",
    "pr.yuri.f3": "Automatic confirmation emails and online cancellation up to 24 hours before.",
    "pr.yuri.f4": "A tool to stamp the logo on Instagram photos, which later became Logo Stamp.",
    "pr.yuri.link": "Visit site ↗",
    "pr.pagos.title": "Household Payments · family payment log",
    "pr.pagos.desc": "App for a family to log and review household bill payments, which used to be scattered as photos in a WhatsApp chat.",
    "pr.pagos.f1": "History imported from the chat photos, reviewed before being recorded: 53 payments and 64 receipts organized.",
    "pr.pagos.f2": "Each month shows what is paid and what is missing; full or partial payments with their receipt.",
    "pr.pagos.f3": "Private receipts, duplicate photo detection and admin and family roles; installable on the phone.",
    "pr.pagos.link": "Open app ↗",
    "pr.cont.title": "Local Accounting System",
    "pr.cont.desc": "Custom accounting and invoicing system for a client: a small services business in the United States. Works offline on the local network, from a computer or a phone.",
    "pr.cont.f1": "Receipt capture with OCR and human review before each transaction is saved.",
    "pr.cont.f2": "PDF invoices; marking an invoice as paid creates the income entry automatically.",
    "pr.cont.f3": "Cash reconciliation, tax reports (JSON and CSV) and bank statement imports.",
    "pr.cont.f4": "Refactor that unified three data sources into a single transaction-based architecture.",
    "pr.interp.title": "Interpreter Assistant",
    "pr.interp.desc": "Custom platform for a client who works as an independent interpreter: it organizes day-to-day work and keeps track of what is billed each month.",
    "pr.interp.f1": "Schedule organized in one place, helping prioritize work by income.",
    "pr.interp.f2": "Mileage logged between consecutive appointments, ready to be billed.",
    "pr.interp.f3": "Monthly billing summary and email notifications, with secure remote access.",
    "group.own": "My own products · Vektova",
    "group.own.desc": "Tools I built for my agency and my businesses.",
    "pr.vektova.title": "Vektova AI Agency · website",
    "pr.vektova.desc": "My development agency’s website: services for small businesses, past projects and direct contact.",
    "pr.vektova.f1": "Its own brand identity, with the “Trajectory” logo and color palette.",
    "pr.vektova.f2": "Connects to the agency’s tools: the client portal and Logo Stamp.",
    "pr.vektova.link": "Visit site ↗",
    "pr.vekclock.title": "VekClock · time tracking",
    "pr.vekclock.desc": "Web service for small businesses to track employee hours without paper time cards. Currently in the design phase: architecture, data model, calculation rules and phased plan already defined.",
    "pr.vekclock.f1": "Replaces the weekly time card: clock-ins and clock-outs, regular and overtime hours, breaks and rounding calculated automatically.",
    "pr.vekclock.f2": "Kiosk mode, offline support, supervisor corrections and payroll reports.",
    "pr.vekclock.f3": "Multiple businesses in one installation, with free, basic and pro plans.",
    "pr.portal.title": "Client Portal · Vektova",
    "pr.portal.desc": "The portal I use to work with my clients: I share quotes, files and progress through a private link, and track their payments.",
    "pr.portal.f1": "Publishes pages, full sites, PDFs and documents through unguessable links, organized in folders with view counts.",
    "pr.portal.f2": "Numbered quotes with optional extras and client signature.",
    "pr.portal.f3": "Installment payments with a PDF receipt ready to send by email or WhatsApp.",
    "pr.logo.title": "Logo Stamp",
    "pr.logo.desc": "Web app to stamp your logo on your photos in seconds. It grew out of the tool I built for Styled by Yurihanna.",
    "pr.logo.f1": "The brand stays saved: each client gets a link with her logo and colors already loaded.",
    "pr.logo.f2": "Ready-made formats for post, square and story; everything is processed in the browser.",
    "pr.logo.link": "See progress ↗",
    "pr.giftkin.title": "Giftkin · birthday wish list · InvitaYa",
    "pr.giftkin.desc": "Part of the InvitaYa product line: a personal page where the birthday person shares their wishes and guests reserve gifts without duplicates.",
    "pr.giftkin.f1": "Personal list with photo, tastes and gift links, including an Amazon list; shared with a single link.",
    "pr.giftkin.f2": "Discreet reservations and greetings: who gave what is revealed the day after the party.",
    "pr.giftkin.f3": "Designed to connect with InvitaYa’s RSVP for the same celebration; purchases not yet enabled.",
    "pr.giftkin.link": "See the demo ↗",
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
    "pr.invitaya.desc": "My brand of editable Spanish-language digital invitations for weddings, quinceañeras and baby showers. Its own online shop brings together the invitations, Giftkin, the games and the Novena, alongside the Etsy shop.",
    "pr.invitaya.f1": "Catalog by celebration and product (invitations, websites, planners, kits and personalization), with search and ordering by product code.",
    "pr.invitaya.f2": "Direct purchase in US dollars with tax calculated at checkout, and code-based access for existing buyers.",
    "pr.invitaya.f3": "In Spanish and English, designed so everything is sent by phone.",
    "pr.invitaya.link": "invitaya.net ↗",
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
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "shot.demo": "Demo data",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "case.l0": "The challenge",
    "case.l1": "What I built",
    "case.l2": "The hardest part",
    "case.l3": "Outcome",
    "projects.personal": "Personal project",
    "contact.eyebrow": "// 05 · contact",
    "contact.title": "Let's talk",
    "contact.agency": "My agency",
    "contact.subtitle": "Open to backend developer roles and to projects for small businesses through Vektova.",
    "footer.text": "Carolina Gil Rojas — built with HTML, CSS and JS.",
    "meta.title": "Carolina Gil Rojas — Backend Developer · Python & Java",
    "meta.desc": "Portfolio of Carolina Gil Rojas, backend developer working with Python (FastAPI), Java (Spring Boot), React and Docker."
  }
};

/* ===== Datos de certificaciones ===== */
const badges = [
  {
    title: "Java Full Stack Developer",
    titleEn: "Java Full Stack Developer",
    category: "java",
    issuer: "DevSenior Code",
    exp: "Emitida el 18 dic 2026",
    expEn: "Issued Dec 18, 2026",
    verify: "https://badgeclaimed.com/app/badges/f32e930c-3bcd-48ce-a1a9-52671290fc46",
    image: "https://d2wpx7yfzfl6x2.cloudfront.net/badge-images/8fbbf7a1-1186-492e-bc74-526a69176776_071bbef81c3640ee9cf324f70989bf59.png"
  },
  {
    title: "Python Backend Developer",
    category: "python",
    titleEn: "Python Backend Developer",
    issuer: "DevSenior Code",
    exp: "Emitida el 10 dic 2026",
    expEn: "Issued Dec 10, 2026",
    verify: "https://badgeclaimed.com/app/badges/c1992b55-179c-4754-8bda-fdb10b798aaa",
    image: "https://d2wpx7yfzfl6x2.cloudfront.net/badge-images/b6ef1dd2-7e86-45ce-9963-4744f1402e99_0d0267ccc3804d54b538594618363b64.png"
  },
  {
    title: "Especialista en fundamentos de IA",
    category: "ia",
    titleEn: "AI Fundamentals Specialist",
    issuer: "Certiprof",
    exp: "Vence 1 jul 2029",
    expEn: "Expires Jul 1, 2029",
    verify: "https://www.credly.com/badges/03bd6e26-4c6e-49da-a0ce-66813986c289/public_url",
    image: "https://images.credly.com/size/340x340/images/4f9745d7-4fbc-406c-9517-9cddf77ca027/blob"
  },
  {
    title: "Python Junior Developer",
    category: "python",
    titleEn: "Python Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 17 jun 2029",
    expEn: "Expires Jun 17, 2029",
    verify: "https://www.credly.com/badges/825ddf95-21c2-4a5f-bdfb-b3937119dd67/public_url",
    image: "https://images.credly.com/size/340x340/images/2990d964-efad-4f25-bc49-e62ef9ee9061/blob"
  },
  {
    title: "Java Backend Developer",
    category: "java",
    titleEn: "Java Backend Developer",
    issuer: "Certiprof",
    exp: "Vence 20 mar 2029",
    expEn: "Expires Mar 20, 2029",
    verify: "https://www.credly.com/badges/3f3d11fd-27bd-4c50-a9c3-533f1a947d6f/public_url",
    image: "https://images.credly.com/size/340x340/images/6013e2c6-f2d2-476c-8ee6-cab2801a0959/blob"
  },
  {
    title: "Flutter Junior Developer",
    category: "mobile",
    titleEn: "Flutter Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 10 mar 2029",
    expEn: "Expires Mar 10, 2029",
    verify: "https://www.credly.com/badges/20aace96-1fd3-4f92-8829-dc312c05a34a/public_url",
    image: "https://images.credly.com/size/340x340/images/30b55176-2501-45c8-a2cf-7fe941166c3e/blob"
  },
  {
    title: "Java Junior Developer",
    category: "java",
    titleEn: "Java Junior Developer",
    issuer: "Certiprof",
    exp: "Vence 21 oct 2028",
    expEn: "Expires Oct 21, 2028",
    verify: "https://www.credly.com/badges/5c1dec64-37bc-4ea9-9399-3582ce59d169/public_url",
    image: "https://images.credly.com/size/340x340/images/93627818-e8f8-4885-b9d3-58baa3f33728/blob"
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
  const card = b => {
    const title = lang === "en" ? b.titleEn : b.title;
    const visual = b.image
      ? `<img class="badge-card__img" src="${b.image}" alt="${title} · ${b.issuer}" loading="lazy" width="160" height="160">`
      : badgeIcon;
    const media = b.verify
      ? `<a class="badge-card__media" href="${b.verify}" target="_blank" rel="noopener" aria-label="${verifyLabel} ${title}">${visual}</a>`
      : `<div class="badge-card__media">${visual}</div>`;
    return `
    <div class="badge-card reveal is-visible">
      ${media}
      <p class="badge-card__title">${title}</p>
      <p class="badge-card__issuer">${b.issuer}</p>
      <p class="badge-card__exp">${lang === "en" ? b.expEn : b.exp}</p>
      ${b.verify ? `<a class="badge-card__verify" href="${b.verify}" target="_blank" rel="noopener">${verifyLabel}</a>` : ""}
    </div>
  `;
  };
  const groups = [
    { id: "python", es: "Python", en: "Python" },
    { id: "java", es: "Java", en: "Java" },
    { id: "mobile", es: "Mobile", en: "Mobile" },
    { id: "ia", es: "Inteligencia artificial", en: "Artificial intelligence" }
  ];
  grid.innerHTML = groups.map(g => {
    const items = badges.filter(b => b.category === g.id);
    if(!items.length) return "";
    return `
    <div class="badges__group">
      <h3 class="badges__group-title">${lang === "en" ? g.en : g.es}</h3>
      <div class="badges__row">${items.map(card).join("")}</div>
    </div>`;
  }).join("");
}

/* ===== Animación de terminal ===== */
function getTerminalLines(lang){
  return lang === "en" ? [
    { prompt: "$ whoami", output: "Carolina Gil Rojas" },
    { prompt: "$ stack --list", output: "Python · FastAPI · Java · Spring Boot · React · Docker" },
    { prompt: "$ status", output: "Backend Developer · Python & Java" }
  ] : [
    { prompt: "$ whoami", output: "Carolina Gil Rojas" },
    { prompt: "$ stack --list", output: "Python · FastAPI · Java · Spring Boot · React · Docker" },
    { prompt: "$ status", output: "Backend Developer · Python y Java" }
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
  }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });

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
