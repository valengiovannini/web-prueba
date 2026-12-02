/* =====================================================================
   OBRAS — editá solo esta lista.
   Las fotos van en img/obras/<slug>/1.jpg, 2.jpg… (la 1 es también la portada de la grilla).
   El orden de la lista es el orden de la página Obras.
   seccion: "proyectos" = proyectos de arte + tecnología (no aparecen en la grilla de Obras).
   ===================================================================== */
window.OBRAS = [
  {
    slug: "mis-lugares", titulo: "Lugares", tipo: "serie", anio: "2019",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/mis-lugares/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "haiku", titulo: "Haiku", tipo: "serie", anio: "2021",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/haiku/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "por-andar-tan-rapido", titulo: "Por andar tan r\u00e1pido", tipo: "", anio: "2024",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/por-andar-tan-rapido/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "los-tilos", titulo: "Tilos en oto\u00f1o", tipo: "", anio: "2021",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/los-tilos/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "cordillera", titulo: "Cordillera", tipo: "", anio: "2019",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/cordillera/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "amor", titulo: "Amor", tipo: "mural", anio: "2023",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/amor/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "lovers-eye", titulo: "Lover's eye", tipo: "serie", anio: "2023",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/lovers-eye/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "el-lenguaje-de-las-flores", titulo: "El lenguaje de las flores", tipo: "serie", anio: "2020",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/el-lenguaje-de-las-flores/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "el-aconcagua", titulo: "Retrato del Aconcagua", tipo: "", anio: "2023",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/el-aconcagua/ (1.jpg, 2.jpg, 3.jpg…)
    venta: true         // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "el-tupungato", titulo: "Retrato del Tupungato", tipo: "", anio: "2020",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/el-tupungato/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "todas-las-caras-de-la-luna-seran-nuestras", titulo: "Todas las caras de la Luna ser\u00e1n nuestras", tipo: "", anio: "2019",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/todas-las-caras-de-la-luna-seran-nuestras/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "flora-y-fauna", titulo: "La prueba", tipo: "", anio: "2020",
    texto: ["[Pegá acá el texto de esta obra. Cada párrafo va entre comillas, separado por coma.]"],
    imagenes: 1,        // cantidad de fotos en img/obras/flora-y-fauna/ (1.jpg, 2.jpg, 3.jpg…)
    venta: false        // true si está disponible para la venta (muestra el link al catálogo)
  },
  {
    slug: "kiosko", titulo: "Kiosko", tipo: "", anio: "2026", seccion: "proyectos", categoria: "Lámina + NFC",
    texto: [
      "Láminas en puntillismo de un carrito de golosinas típico de Mendoza. Cada lámina lleva un chip NFC: al acercar el celular se abre una cápsula con un juguetito al azar, cosas típicas de Mendoza como el Pasaje San Martín, el tranvía o el carrito.",
      "Los juguetitos son modelos 3D que se pueden poner sobre la mesa en realidad aumentada y sacarles una foto."
    ],
    imagenes: 1,
    link: { texto: "Abrir la cápsula", url: "https://kiosko.valengiovannini.com" },
    venta: false
  },
  {
    slug: "proyecciones", titulo: "Proyecciones", tipo: "", anio: "2026", seccion: "proyectos", categoria: "Video mapping",
    texto: ["[Contá acá el proyecto: dónde fue, qué obras se proyectaron y cómo las animaste.]"],
    imagenes: 1,
    venta: false
  }
];
