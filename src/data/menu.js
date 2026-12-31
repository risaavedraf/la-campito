// @ts-check
/**
 * Carta real de La Campito (Arturo Pratt 74, El Tabo).
 * Único archivo que hay que editar para cambiar el menú.
 *
 * Fuentes: fotos en `Menus/` (pizarra de empanadas, cartel de promociones, tarjetas de
 * hamburguesas, platos de papel, cajas de porciones, dos páginas de cuaderno y la
 * referencia de «Primera Vista» para colaciones y ajustes de la carta).
 *
 * Pendientes de confirmar con el local (buscar «CONFIRMAR» en este archivo):
 * - Nombre completo de la hamburguesa «Luco Tocino» (¿«Barros Luco Tocino»?).
 * - Ingredientes exactos de algunas variedades de completos (champiñón, choclo,
 *   hot dog, papa frita y clásico).
 * - Tamaños de las porciones de papas y de los platos de papel.
 *
 * Alérgenos: no se declaran todavía; `allergenLegend` queda vacío y el pie muestra
 * una nota general. Cuando el local confirme ingredientes, añadir `allergens` a cada
 * platillo y su texto en `allergenLegend`.
 */
/** @type {import('../types.js').MenuData} */
export const menu = {
  restaurant: {
    name: 'La Campito',
    tagline: 'Comida al paso',
    currency: 'CLP',
    locale: 'es-CL',
    // Sin horario ni teléfono: el local pidió no publicarlos por ahora.
    // Dirección tal como aparece en la insignia del local («Arturo Pratt 74 / El Tabo»,
    // foto en Menus/Primera Vista); se respeta la grafía «Pratt» de la imagen.
    address: 'Arturo Pratt 74, El Tabo',
  },

  categories: [
    { id: 'promociones', label: 'Promociones' },
    {
      id: 'colaciones',
      label: 'Colaciones',
      note: 'Todas las colaciones incluyen arroz, papas fritas y ensalada.',
    },
    { id: 'hamburguesas', label: 'Hamburguesas' },
    { id: 'churrascos', label: 'Churrascos' },
    { id: 'sandwiches', label: 'Sándwiches' },
    { id: 'completos', label: 'Completos' },
    { id: 'empanadas', label: 'Empanadas' },
    { id: 'papas', label: 'Papas y picoteo' },
    { id: 'sushi', label: 'Sushi' },
    { id: 'bebidas', label: 'Bebidas' },
  ],

  dishes: [
    // ── Promociones ────────────────────────────────────────────────────────
    // Precios tomados del cuaderno y confirmados con el local. La promo de
    // completos o italianos es por 5 unidades (coincide con el cartel).
    {
      id: 'promo-2x-churrasco-envasado',
      name: '2x Churrasco envasado',
      description:
        'Dos churrascos con carne envasada (congelada y envasada), a elección: italiano, Barros Luco, chacarero o brasileño.',
      price: 9000,
      category: 'promociones',
    },
    {
      id: 'promo-2x-churrasco-posta',
      name: '2x Churrasco posta',
      description:
        'Dos churrascos con carne de posta, a elección: italiano, Barros Luco, chacarero o brasileño.',
      price: 11000,
      category: 'promociones',
    },
    {
      id: 'promo-churrasco-envasado-papas',
      name: 'Churrasco envasado + papas',
      description:
        'Churrasco con carne envasada (congelada y envasada) acompañado de papas fritas.',
      price: 5800,
      category: 'promociones',
    },
    {
      id: 'promo-churrasco-posta-papas',
      name: 'Churrasco posta + papas',
      description: 'Churrasco con carne de posta acompañado de papas fritas.',
      price: 6900,
      category: 'promociones',
    },
    {
      id: 'promo-4-hamburguesas',
      name: '4 hamburguesas',
      description:
        'Cuatro hamburguesas de la línea de $6.200: Chacarera, Campestre, Italiana, Luco Tocino, La Campito, Queso o Huerto.',
      price: 24000,
      category: 'promociones',
      featured: true,
    },
    {
      id: 'promo-5-completos-italianos',
      name: '5 completos o italianos',
      description: 'Cinco completos o italianos a elección.',
      price: 11000,
      category: 'promociones',
    },
    {
      id: 'promo-6-sopaipillas',
      name: '6 sopaipillas',
      description: 'Seis sopaipillas.',
      price: 2000,
      category: 'promociones',
    },
    {
      id: 'promo-3-sopaipillas-te-cafe',
      name: '3 sopaipillas + té o café',
      description: 'Tres sopaipillas acompañadas de té o café.',
      price: 2000,
      category: 'promociones',
    },

    // ── Colaciones ─────────────────────────────────────────────────────────
    // Cinco platos de la referencia «Primera Vista», todos a $6.900. Incluyen
    // arroz, papas fritas y ensalada (se muestra como nota de la categoría).
    // El pollo de la colación es asado; el pollo cocido desmenuzado es para el
    // sándwich de pollo.
    {
      id: 'colacion-pollo-asado',
      name: 'Pollo asado',
      description: 'Colación con pollo asado, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones',
    },
    {
      id: 'colacion-bistec',
      name: 'Bistec',
      description: 'Colación con bistec, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones',
    },
    {
      id: 'colacion-pescado-frito',
      name: 'Pescado frito',
      description: 'Colación con pescado frito, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones',
    },
    {
      id: 'colacion-chuletas',
      name: 'Chuletas',
      description: 'Colación con chuletas, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones',
    },
    {
      id: 'colacion-mechada',
      name: 'Mechada con papas fritas',
      description: 'Colación con carne mechada, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones',
    },

    // ── Hamburguesas ───────────────────────────────────────────────────────
    // Tarjetas de la pared. La «H. Onion» está tachada y no se publica.
    {
      id: 'hamburguesa-chacarera',
      name: 'Chacarera',
      description: 'Hamburguesa con tomate, poroto verde, mayo y ají opcional.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-campestre',
      name: 'Campestre',
      description: 'Hamburguesa con tomate, lechuga, palta y mayo.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-italiana',
      name: 'Italiana',
      description: 'Hamburguesa con tomate, palta y mayo.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-luco-tocino',
      // CONFIRMAR: nombre completo «Barros Luco Tocino»; en la carta se abrevia «Luco Tocino».
      name: 'Luco Tocino',
      description: 'Hamburguesa con queso gauda, tocino y mayo.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-la-campito',
      name: 'La Campito',
      description: 'Hamburguesa de la casa con tomate, lechuga, champiñón y mayo.',
      price: 6200,
      category: 'hamburguesas',
      featured: true,
    },
    {
      id: 'hamburguesa-queso',
      name: 'Queso',
      description: 'Hamburguesa con queso gauda o queso cheddar, a elección.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-huerto',
      name: 'Huerto',
      description: 'Hamburguesa con tomate, lechuga y mayo.',
      price: 6200,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-a-lo-pobre',
      name: 'A lo Pobre',
      description: 'Hamburguesa con 1 huevo, cebolla acaramelada, papas fritas y mayo.',
      price: 6800,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-gringa',
      name: 'Gringa',
      description:
        'Hamburguesa con queso cheddar, cebolla blanca, pepinillo, ketchup y mostaza.',
      price: 6800,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-criolla',
      name: 'Criolla',
      description: 'Hamburguesa con tomate, lechuga, cebolla blanca, pepinillo y mayo.',
      price: 6800,
      category: 'hamburguesas',
    },
    {
      id: 'hamburguesa-american-burger',
      name: 'American Burger',
      description:
        'Hamburguesa con tomate, lechuga, mayo, queso cheddar, tocino y cebolla acaramelada.',
      price: 6800,
      category: 'hamburguesas',
    },

    // ── Churrascos ─────────────────────────────────────────────────────────
    // Variedades del cuaderno: italiano, Barros Luco, chacarero y brasileño.
    // «Posta» es carne de posta comprada en carnicería; «envasado» es carne
    // congelada y envasada. Ambas valen $5.900 y $4.900 respectivamente.
    // Los sabores comparten ingredientes con sándwiches, completos y AS:
    // italiano (palta, tomate y mayo), Barros Luco (queso derretido),
    // chacarero (tomate, poroto verde, mayo y ají opcional) y brasileño
    // (palta y queso derretido).
    {
      id: 'churrasco-italiano-posta',
      name: 'Churrasco italiano (posta)',
      description: 'Churrasco italiano con carne de posta, palta, tomate y mayo.',
      price: 5900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-italiano-envasado',
      name: 'Churrasco italiano (envasado)',
      description:
        'Churrasco italiano con carne envasada (congelada y envasada), palta, tomate y mayo.',
      price: 4900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-barros-luco-posta',
      name: 'Churrasco Barros Luco (posta)',
      description: 'Churrasco Barros Luco con carne de posta y queso derretido.',
      price: 5900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-barros-luco-envasado',
      name: 'Churrasco Barros Luco (envasado)',
      description:
        'Churrasco Barros Luco con carne envasada (congelada y envasada) y queso derretido.',
      price: 4900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-chacarero-posta',
      name: 'Churrasco chacarero (posta)',
      description:
        'Churrasco chacarero con carne de posta, tomate, poroto verde, mayo y ají opcional.',
      price: 5900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-chacarero-envasado',
      name: 'Churrasco chacarero (envasado)',
      description:
        'Churrasco chacarero con carne envasada (congelada y envasada), tomate, poroto verde, mayo y ají opcional.',
      price: 4900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-brasileno-posta',
      name: 'Churrasco brasileño (posta)',
      description:
        'Churrasco brasileño con carne de posta, palta y queso derretido.',
      price: 5900,
      category: 'churrascos',
    },
    {
      id: 'churrasco-brasileno-envasado',
      name: 'Churrasco brasileño (envasado)',
      description:
        'Churrasco brasileño con carne envasada (congelada y envasada), palta y queso derretido.',
      price: 4900,
      category: 'churrascos',
    },

    // ── Sándwiches ─────────────────────────────────────────────────────────
    // Cuaderno: «Sandwich = pollo, krispi, envasado, mechada. Tipos: italiano,
    // Barros Luco, chacarero, brasileño y chemilico (cebolla, salchicha, huevo
    // frito, queso, mayo)». Todos a $4.900.
    // Los tipos comparten ingredientes con churrascos, completos y AS:
    // italiano (palta, tomate y mayo), Barros Luco (queso derretido),
    // chacarero (tomate, poroto verde, mayo y ají opcional) y brasileño
    // (palta y queso derretido).
    // CONFIRMAR: qué rellenos van con cada tipo. El pollo es cocido desmenuzado
    // (desmechado), no asado.
    {
      id: 'sandwich-italiano',
      name: 'Sándwich italiano',
      description:
        'Sándwich italiano con palta, tomate y mayo, y relleno a elección: pollo cocido desmenuzado, krispy, mechada o envasado.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-barros-luco',
      name: 'Sándwich Barros Luco',
      description:
        'Sándwich Barros Luco con queso derretido y relleno a elección: pollo cocido desmenuzado, krispy, mechada o envasado.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-chacarero',
      name: 'Sándwich chacarero',
      description:
        'Sándwich chacarero con tomate, poroto verde, mayo y ají opcional, y relleno a elección: pollo cocido desmenuzado, krispy, mechada o envasado.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-brasileno',
      name: 'Sándwich brasileño',
      description:
        'Sándwich brasileño con palta y queso derretido, y relleno a elección: pollo cocido desmenuzado, krispy, mechada o envasado.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-chemilico',
      name: 'Sándwich chemilico',
      description: 'Sándwich con cebolla, salchicha, huevo frito, queso y mayo.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-pollo-cocido-desmenuzado',
      name: 'Sándwich de pollo cocido desmenuzado',
      description: 'Sándwich con pollo cocido desmenuzado.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-krispy',
      name: 'Sándwich krispy',
      description: 'Sándwich con pollo krispy.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-mechada',
      name: 'Sándwich mechada',
      description: 'Sándwich con carne mechada.',
      price: 4900,
      category: 'sandwiches',
    },
    {
      id: 'sandwich-envasado',
      name: 'Sándwich envasado',
      description: 'Sándwich con carne envasada (congelada y envasada).',
      price: 4900,
      category: 'sandwiches',
    },

    // ── Completos ──────────────────────────────────────────────────────────
    // Cada variedad se publica como platillo propio, igual que los churrascos.
    // El cuaderno indica: champiñón, choclo, hot dog, italiano, papa frita y
    // completo (clásico) a $2.800; «Dinámico» (con todo) a $3.000.
    // Los sabores comparten ingredientes con sándwiches, churrascos y AS. El
    // «Dinámico» es el completo con todo: palta, tomate, mayo, chucrut y salsa
    // americana. El «clásico» es la versión tradicional: tomate, chucrut, salsa
    // americana y mayo.
    // CONFIRMAR: ingredientes exactos de champiñón, choclo, hot dog, papa frita
    // y clásico.
    {
      id: 'completo-champinon',
      name: 'Completo champiñón',
      description: 'Pan de completo con vienesa y champiñón.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'completo-choclo',
      name: 'Completo choclo',
      description: 'Pan de completo con vienesa y choclo.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'completo-hot-dog',
      name: 'Completo hot dog',
      description: 'Pan de completo con vienesa.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'completo-italiano',
      name: 'Completo italiano',
      description: 'Pan de completo con vienesa, palta, tomate y mayo.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'completo-papa-frita',
      name: 'Completo papa frita',
      description: 'Pan de completo con vienesa y papas fritas.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'completo-clasico',
      name: 'Completo clásico',
      description:
        'Pan de completo con vienesa, tomate, chucrut, salsa americana y mayo.',
      price: 2800,
      category: 'completos',
    },
    {
      id: 'dinamico',
      name: 'Dinámico',
      // El local indicó que «Dinámico» es el pan de completo «con todo»:
      // palta, tomate, mayo, chucrut y americana.
      description:
        'Pan de completo con vienesa, palta, tomate, mayo, chucrut y salsa americana.',
      price: 3000,
      category: 'completos',
    },

    // AS: pan de completo con carne en vez de salchicha. Se separa por variedad
    // (italiano, chacarero, queso y brasileño), manteniendo la elección de
    // carne, pollo o mechada en cada uno. Todos a $4.200.
    // Cada variedad usa los mismos ingredientes que su sabor equivalente en
    // churrascos, sándwiches y completos.
    {
      id: 'as-italiano',
      name: 'AS italiano',
      description:
        'Pan de completo con carne en vez de salchicha, palta, tomate y mayo. Carne, pollo o mechada a elección.',
      price: 4200,
      category: 'completos',
    },
    {
      id: 'as-chacarero',
      name: 'AS chacarero',
      description:
        'Pan de completo con carne en vez de salchicha, tomate, poroto verde, mayo y ají opcional. Carne, pollo o mechada a elección.',
      price: 4200,
      category: 'completos',
    },
    {
      id: 'as-queso',
      name: 'AS queso',
      description:
        'Pan de completo con carne en vez de salchicha y queso derretido. Carne, pollo o mechada a elección.',
      price: 4200,
      category: 'completos',
    },
    {
      id: 'as-brasileno',
      name: 'AS brasileño',
      description:
        'Pan de completo con carne en vez de salchicha, palta y queso derretido. Carne, pollo o mechada a elección.',
      price: 4200,
      category: 'completos',
    },

    // ── Empanadas ──────────────────────────────────────────────────────────
    // Los 18 sabores de la pizarra amarilla. Precios según el cuaderno:
    // todas $3.000; «Queso» (solo queso) $2.900; «Queso mechada» y
    // «Queso mechada tomate» $3.500.
    {
      id: 'empanada-queso',
      name: 'Queso',
      description: 'Empanada de queso.',
      price: 2900,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-camaron',
      name: 'Queso camarón',
      description: 'Empanada de queso y camarón.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-pino',
      name: 'Pino',
      description: 'Empanada rellena de pino.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-pino-merken',
      name: 'Pino merkén',
      description: 'Empanada rellena de pino con merkén.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-marisco',
      name: 'Marisco',
      description: 'Empanada de mariscos.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-marisco-queso',
      name: 'Marisco queso',
      description: 'Empanada de mariscos con queso.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-choclo',
      name: 'Queso choclo',
      description: 'Empanada de queso y choclo.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-champinon',
      name: 'Queso champiñón',
      description: 'Empanada de queso y champiñón.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-pollo',
      name: 'Queso pollo',
      description: 'Empanada de queso y pollo.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-aceituna',
      name: 'Queso aceituna',
      description: 'Empanada de queso y aceituna.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-jamon',
      name: 'Queso jamón',
      description: 'Empanada de queso y jamón.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-mechada',
      name: 'Queso mechada',
      description: 'Empanada de queso y carne mechada.',
      price: 3500,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-vienesa',
      name: 'Queso vienesa',
      description: 'Empanada de queso y vienesa.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-napolitana',
      name: 'Napolitana',
      description: 'Empanada napolitana.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-pollo-choclo',
      name: 'Queso pollo choclo',
      description: 'Empanada de queso, pollo y choclo.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-pollo-champinon',
      name: 'Queso pollo champiñón',
      description: 'Empanada de queso, pollo y champiñón.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-choclo-champinon',
      name: 'Queso choclo champiñón',
      description: 'Empanada de queso, choclo y champiñón.',
      price: 3000,
      category: 'empanadas',
    },
    {
      id: 'empanada-queso-mechada-tomate',
      name: 'Queso mechada tomate',
      description: 'Empanada de queso, carne mechada y tomate.',
      price: 3500,
      category: 'empanadas',
    },

    // ── Papas y picoteo ────────────────────────────────────────────────────
    // Chorrillanas y papas mechadas: rótulos de plumavit/plástico.
    {
      id: 'chorrillana-chica',
      name: 'Chorrillana chica',
      description: 'Chorrillana en porción chica.',
      price: 11000,
      category: 'papas',
    },
    {
      id: 'chorrillana-grande',
      name: 'Chorrillana grande',
      description: 'Chorrillana en porción grande.',
      price: 15000,
      category: 'papas',
      featured: true,
    },
    {
      id: 'papas-mechadas',
      name: 'Papas mechadas',
      description: 'Papas fritas con carne mechada.',
      price: 7900,
      category: 'papas',
    },
    {
      id: 'porcion-pollo-krispy',
      name: 'Porción de pollo krispy',
      description: 'Porción de pollo krispy.',
      price: 3500,
      category: 'papas',
    },

    // Platos de papel: cada plato es un tamaño de porción y el precio es el que
    // está bajo el nombre. CONFIRMAR los nombres de los tamaños (se ordenaron
    // de menor a mayor: chica, mediana, grande y familiar).
    {
      id: 'salchi-papas-chica',
      name: 'Salchi papas (chica)',
      description: 'Papas fritas con salchicha. Porción chica.',
      price: 3500,
      category: 'papas',
    },
    {
      id: 'salchi-papas-mediana',
      name: 'Salchi papas (mediana)',
      description: 'Papas fritas con salchicha. Porción mediana.',
      price: 4500,
      category: 'papas',
    },
    {
      id: 'salchi-papas-grande',
      name: 'Salchi papas (grande)',
      description: 'Papas fritas con salchicha. Porción grande.',
      price: 5500,
      category: 'papas',
    },
    {
      id: 'salchi-papas-familiar',
      name: 'Salchi papas (familiar)',
      description: 'Papas fritas con salchicha. Porción familiar.',
      price: 8500,
      category: 'papas',
    },
    {
      id: 'papas-cheddar-tocino-chica',
      name: 'Papas cheddar y tocino (chica)',
      description: 'Papas fritas con queso cheddar y tocino. Porción chica.',
      price: 4500,
      category: 'papas',
    },
    {
      id: 'papas-cheddar-tocino-mediana',
      name: 'Papas cheddar y tocino (mediana)',
      description: 'Papas fritas con queso cheddar y tocino. Porción mediana.',
      price: 5500,
      category: 'papas',
    },
    {
      id: 'papas-cheddar-tocino-grande',
      name: 'Papas cheddar y tocino (grande)',
      description: 'Papas fritas con queso cheddar y tocino. Porción grande.',
      price: 6500,
      category: 'papas',
    },
    {
      id: 'pollo-krispy-papas-chica',
      name: 'Pollo krispy con papas (chica)',
      description: 'Papas fritas con pollo krispy. Porción chica.',
      price: 4500,
      category: 'papas',
    },
    {
      id: 'pollo-krispy-papas-mediana',
      name: 'Pollo krispy con papas (mediana)',
      description: 'Papas fritas con pollo krispy. Porción mediana.',
      price: 5500,
      category: 'papas',
    },
    {
      id: 'pollo-krispy-papas-grande',
      name: 'Pollo krispy con papas (grande)',
      description: 'Papas fritas con pollo krispy. Porción grande.',
      price: 6500,
      category: 'papas',
    },
    {
      id: 'pollo-krispy-papas-familiar',
      name: 'Pollo krispy con papas (familiar)',
      description: 'Papas fritas con pollo krispy. Porción familiar.',
      price: 9500,
      category: 'papas',
    },
    {
      id: 'pincho-chica',
      name: 'Pincho (chica)',
      description: 'Pincho con papas fritas. Porción chica.',
      price: 4500,
      category: 'papas',
    },
    {
      id: 'pincho-mediana',
      name: 'Pincho (mediana)',
      description: 'Pincho con papas fritas. Porción mediana.',
      price: 5500,
      category: 'papas',
    },
    {
      id: 'pincho-grande',
      name: 'Pincho (grande)',
      description: 'Pincho con papas fritas. Porción grande.',
      price: 6500,
      category: 'papas',
    },

    // Cajas de plumavit: porciones de papas fritas, cada una más grande.
    // CONFIRMAR los nombres de los tamaños (se ordenaron de menor a mayor).
    {
      id: 'papas-fritas-chica',
      name: 'Papas fritas (chica)',
      description: 'Porción chica de papas fritas.',
      price: 3000,
      category: 'papas',
    },
    {
      id: 'papas-fritas-mediana',
      name: 'Papas fritas (mediana)',
      description: 'Porción mediana de papas fritas.',
      price: 4000,
      category: 'papas',
    },
    {
      id: 'papas-fritas-grande',
      name: 'Papas fritas (grande)',
      description: 'Porción grande de papas fritas.',
      price: 5000,
      category: 'papas',
    },
    {
      id: 'papas-fritas-familiar',
      name: 'Papas fritas (familiar)',
      description: 'Porción familiar de papas fritas.',
      price: 6000,
      category: 'papas',
    },
    {
      id: 'papas-fritas-extra-grande',
      name: 'Papas fritas (extra grande)',
      description: 'Porción extra grande de papas fritas.',
      price: 9500,
      category: 'papas',
    },

    {
      id: 'sopaipilla',
      name: 'Sopaipilla (unidad)',
      description: 'Sopaipilla individual.',
      price: 400,
      category: 'papas',
    },

    // ── Sushi ──────────────────────────────────────────────────────────────
    // La línea «Sushi B = 5000 + salsa extra 500» del cuaderno corresponde a
    // la Sushi burger, no a un hand roll con bebida. La salsa extra se publica
    // como ítem aparte para que su precio quede visible.
    {
      id: 'hand-roll',
      name: 'Hand roll',
      description: 'Hand roll individual. Salsa extra disponible por $500.',
      price: 4000,
      category: 'sushi',
    },
    {
      id: 'sushi-burger',
      name: 'Sushi burger',
      description: 'Sushi burger. Salsa extra disponible por $500.',
      price: 5000,
      category: 'sushi',
    },
    {
      id: 'salsa-extra',
      name: 'Salsa extra',
      description: 'Porción adicional de salsa para hand roll o sushi burger.',
      price: 500,
      category: 'sushi',
    },

    // ── Bebidas ────────────────────────────────────────────────────────────
    // «BL» = bebida de 1 litro; «BL 1½» = bebida de litro y medio;
    // «1/2» = 500 ml. SCORE y Monster son bebidas energéticas.
    {
      id: 'bebida-lata',
      name: 'Bebida en lata',
      description: 'Bebida individual en lata.',
      price: 1400,
      category: 'bebidas',
    },
    {
      id: 'bebida-500-ml',
      name: 'Bebida 500 ml',
      description: 'Bebida individual de 500 ml (1/2 litro).',
      price: 1400,
      category: 'bebidas',
    },
    {
      id: 'bebida-1-litro',
      name: 'Bebida 1 litro (BL)',
      description: 'Bebida de 1 litro.',
      price: 2000,
      category: 'bebidas',
    },
    {
      id: 'bebida-1-5-litros',
      name: 'Bebida 1½ litros (BL 1½)',
      description: 'Bebida de litro y medio (1½ litros).',
      price: 2500,
      category: 'bebidas',
    },
    {
      id: 'score',
      name: 'Score',
      description: 'Bebida energética Score.',
      price: 2000,
      category: 'bebidas',
    },
    {
      id: 'monster',
      name: 'Monster',
      description: 'Bebida energética Monster.',
      price: 2500,
      category: 'bebidas',
    },
    {
      id: 'agua-chica',
      name: 'Agua chica',
      description: 'Botella de agua pequeña.',
      price: 1000,
      category: 'bebidas',
    },
    {
      id: 'agua-grande',
      name: 'Agua grande',
      description: 'Botella de agua grande.',
      price: 2000,
      category: 'bebidas',
    },
    {
      id: 'agua-con-sabor',
      name: 'Agua con sabor',
      description: 'Agua con sabor.',
      price: 1700,
      category: 'bebidas',
    },
    {
      id: 'jugo-en-caja',
      name: 'Jugo en caja',
      description: 'Jugo individual en caja.',
      price: 800,
      category: 'bebidas',
    },
    {
      id: 'vaso',
      name: 'Vaso',
      description: 'Vaso adicional.',
      price: 100,
      category: 'bebidas',
    },
    {
      id: 'te-o-cafe',
      name: 'Té o café',
      description: 'Té o café caliente.',
      price: 1000,
      category: 'bebidas',
    },
  ],

  // Sin alérgenos declarados por ahora: el pie muestra una nota general.
  // Cuando el local confirme ingredientes, añadir aquí los textos legibles y
  // referenciarlos en `allergens` de cada platillo.
  allergenLegend: {},
};
