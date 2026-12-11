/**
 * Contenido del CV en español e inglés. Edita aquí y vuelve a generar los PDF con `npm run cv`.
 * Cada texto es { es, en }.
 */
const c = (es, en) => ({ es, en });

export const CV = {
  name: 'Jorge Torres',
  role: c('Diseñador UI/UX y desarrollador full-stack', 'UI/UX designer and full-stack developer'),
  meta: [c('33 años', '33 years old'), c('9 años de experiencia', '9 years of experience'), c('Trabajo remoto', 'Remote')],
  contact: [
    { label: c('Teléfono y WhatsApp', 'Phone and WhatsApp'), value: '+57 302 316 9089', href: 'https://wa.me/573023169089' },
  ],

  profileTitle: c('Perfil', 'Profile'),
  profile: c(
    'Diseñador gráfico con dos maestrías y 9 años creando productos digitales de principio a fin. Uno la comunicación visual con el desarrollo de software: diseño la identidad y la interfaz, y también programo el servidor, la base de datos y el despliegue. Desde Gamma Lab, mi estudio, he publicado más de 20 proyectos: plataformas de salud, una plataforma inmobiliaria, tiendas online, apps instalables y sitios de marca.',
    'Graphic designer with two master’s degrees and 9 years building digital products end to end. I bring visual communication and software development together: I design the identity and the interface, and I also build the server, the database and the deployment. Through Gamma Lab, my studio, I have shipped more than 20 projects: healthcare platforms, a real estate platform, online stores, installable apps and brand sites.',
  ),

  experienceTitle: c('Experiencia', 'Experience'),
  experience: [
    {
      role: c('Fundador · Diseño UI/UX y desarrollo full-stack', 'Founder · UI/UX design and full-stack development'),
      org: 'Gamma Lab',
      when: c('2017 — hoy', '2017 — present'),
      points: [
        c(
          'Llevo cada proyecto completo: descubrimiento, arquitectura de información, diseño de interfaz, desarrollo, publicación y mantenimiento.',
          'I run every project end to end: discovery, information architecture, interface design, development, release and maintenance.',
        ),
        c(
          'Construyo con código propio, sin plantillas ni constructores de páginas: React y TypeScript en el cliente; Node.js, tRPC y SQL en el servidor.',
          'I build with custom code, no templates or page builders: React and TypeScript on the client; Node.js, tRPC and SQL on the server.',
        ),
        c(
          'Diseño para el teléfono primero, con sistemas de diseño propios y foco en accesibilidad, rendimiento y pocos pasos para llegar a lo que se busca.',
          'I design mobile first, with custom design systems and a focus on accessibility, performance and getting people where they need to go in few steps.',
        ),
        c(
          'Integro pagos, correo transaccional, almacenamiento en la nube, videollamadas y paneles de administración; audito la seguridad de cada sitio.',
          'I integrate payments, transactional email, cloud storage, video calls and admin panels, and I audit the security of every site.',
        ),
        c(
          'Clientes en Estados Unidos y Latinoamérica: marcas de consumo, salud, inmobiliario, gaming, restaurantes y joyería.',
          'Clients in the United States and Latin America: consumer brands, healthcare, real estate, gaming, restaurants and jewelry.',
        ),
      ],
    },
  ],

  projectsTitle: c('Proyectos destacados', 'Selected projects'),
  projects: [
    {
      name: 'NuHealth',
      kind: c('Sistema clínico · Escritorio y app del paciente', 'Clinic system · Desktop and patient app'),
      text: c(
        'Gestión completa de una clínica que funciona sin internet: historias, agenda, laboratorio, farmacia, hospitalización, caja y auditoría, con instalador para Windows. App del paciente con resultados, citas, videoconsulta, firma de consentimientos y solicitud de ambulancia.',
        'Full clinic management that works offline: records, scheduling, lab, pharmacy, inpatient care, billing and audit log, with a Windows installer. Patient app with results, appointments, video visits, consent signing and ambulance requests.',
      ),
      stack: 'React · Tauri · Express · tRPC · PostgreSQL · WebRTC',
    },
    {
      name: 'StayNow',
      kind: c('Plataforma inmobiliaria', 'Real estate platform'),
      text: c(
        'Venta, alquiler a largo plazo y estadías por noche en un solo sitio: publicaciones con revisión, reservas con cobro protegido, contratos con cuotas y recibos, agencias con agentes, mapas y panel de administración.',
        'Sales, long-term rentals and nightly stays in one site: reviewed listings, bookings with protected payments, leases with installments and receipts, agencies with agents, maps and an admin panel.',
      ),
      stack: 'React · Tailwind · tRPC · MySQL · Leaflet',
    },
    {
      name: 'Inteira',
      kind: c('Telemedicina y asesoría · México', 'Telemedicine and advisory · Mexico'),
      text: c(
        'Plataforma de citas con especialistas por videollamada, compra de créditos y pagos en línea, diseñada para sentirse como una app en el teléfono.',
        'A platform for video appointments with specialists, credit purchases and online payments, designed to feel like an app on the phone.',
      ),
      stack: 'React · Node.js · Stripe · Cloudflare R2',
    },
    {
      name: 'Isekai World',
      kind: c('Tienda online', 'Online store'),
      text: c(
        'Tienda de figuras impresas en 3D con catálogo, carrito, cotizaciones y panel de administración propios.',
        'A store for 3D-printed figures with its own catalog, cart, quotes and admin panel.',
      ),
      stack: 'React · tRPC · MySQL',
    },
    {
      name: 'Red Level · Panter · AKX',
      kind: c('Escritorio, PWA y 3D', 'Desktop, PWA and 3D'),
      text: c(
        'Launcher de videojuegos para Windows, app de fidelidad con tarjeta QR para una arena gamer y tienda con productos que se exploran en 3D.',
        'A Windows game launcher, a loyalty app with a QR card for a gaming arena and a store with products you explore in 3D.',
      ),
      stack: 'Tauri · PWA · WebGL',
    },
    {
      name: c('+10 sitios de marca', '10+ brand sites'),
      kind: c('Marcas de consumo en EE. UU.', 'US consumer brands'),
      text: c(
        'Gas Light, Dominator, Wick’d, Krunk’d y otras: catálogos, reportes de laboratorio por producto, venta mayorista y paneles de administración.',
        'Gas Light, Dominator, Wick’d, Krunk’d and others: catalogs, lab reports per product, wholesale and admin panels.',
      ),
      stack: 'React · Railway',
    },
  ],

  educationTitle: c('Formación', 'Education'),
  education: [
    { title: c('Maestría en Desarrollo Multiplataforma UI/UX', 'Master’s in Multiplatform UI/UX Development') },
    { title: c('Maestría en Comunicación Visual', 'Master’s in Visual Communication') },
    { title: c('Licenciatura en Diseño Gráfico', 'Bachelor’s in Graphic Design') },
  ],

  skillsTitle: c('Habilidades', 'Skills'),
  skills: [
    { group: c('Lenguajes', 'Languages'), items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'] },
    { group: c('Frontend', 'Frontend'), items: ['React', 'Vite', 'Tailwind CSS', 'WebGL', 'PWA'] },
    { group: c('Backend y datos', 'Backend and data'), items: ['Node.js', 'Express', 'tRPC', 'Drizzle ORM', 'MySQL', 'PostgreSQL'] },
    { group: c('Escritorio y móvil', 'Desktop and mobile'), items: ['Tauri', c('Apps instalables', 'Installable apps'), 'WebRTC'] },
    { group: c('Servicios', 'Services'), items: ['Railway', 'Cloudflare R2', 'Stripe', 'Resend', 'GitHub Actions', 'Claude API'] },
    {
      group: c('Diseño', 'Design'),
      items: [
        c('UI/UX', 'UI/UX'),
        c('Sistemas de diseño', 'Design systems'),
        c('Identidad visual', 'Visual identity'),
        c('Prototipado', 'Prototyping'),
        c('Animación de interfaz', 'Interface motion'),
        'Figma',
        'Adobe CC',
      ],
    },
  ],

  languagesTitle: c('Idiomas', 'Languages'),
  languages: [
    { name: c('Español', 'Spanish'), level: c('Nativo', 'Native') },
    { name: c('Inglés', 'English'), level: c('Profesional', 'Professional') },
  ],

  numbers: [
    { value: '9', label: c('años de experiencia', 'years of experience') },
    { value: '20+', label: c('proyectos publicados', 'projects shipped') },
    { value: '3', label: c('títulos en diseño', 'design degrees') },
  ],

  servicesTitle: c('Lo que hago', 'What I do'),
  services: [
    {
      name: c('Desarrollo web', 'Web development'),
      text: c(
        'Tiendas online, sitios de marca, landings y plataformas con panel de administración.',
        'Online stores, brand sites, landing pages and platforms with an admin panel.',
      ),
    },
    {
      name: c('Apps', 'Apps'),
      text: c(
        'Aplicaciones web, instalables y de escritorio, del prototipo a la publicación.',
        'Web, installable and desktop applications, from prototype to release.',
      ),
    },
    {
      name: c('Diseño UI/UX', 'UI/UX design'),
      text: c(
        'Interfaces claras que se sienten bien en el teléfono y en pantalla grande.',
        'Clear interfaces that feel right on a phone and on a large screen.',
      ),
    },
    {
      name: c('Branding', 'Branding'),
      text: c(
        'Nombre, logotipo y sistema visual para que una marca se reconozca.',
        'Name, logo and visual system so a brand is recognized.',
      ),
    },
  ],

  footer: c('Diseñado y programado a mano en Gamma Lab.', 'Designed and coded by hand at Gamma Lab.'),
};
