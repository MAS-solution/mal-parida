// Contenido inicial de la página. Lo que Charo cambie en el panel se guarda en Supabase
// (tienda_sitios.contenido) y pisa esto. Fotos: rutas img/... o direcciones completas.
// En los títulos, lo que va entre *asteriscos* sale en dorado y cursiva.
var CONTENIDO_BASE = {
  marca: { nombre: 'MAL PARIDA', sigla: 'MP', bajada: 'Lencería de Diseño' },
  contacto: { whatsapp: '', instagram: 'mal.paridda', envios: 'Envíos a todo el país' },
  aviso: 'Todo por pedido · Hecho a mano y a tu medida',
  portada: {
    eyebrow: '♧ Lencería de diseño',
    titulo: 'Conjuntos únicos, hechos *para tu cuerpo*.',
    texto: 'Con amor creamos conjuntos a medida para cuerpos reales. Elegís el modelo, la tela y el color, nos pasás tus medidas y lo cosemos para vos.',
    boton: 'Ver colecciones',
    fotos: ['img/hero.jpg', 'img/col-1.jpg', 'img/banda.jpg', 'img/col-3.jpg', 'img/col-4.jpg', 'img/banda2.jpg']
  },
  sellos: [
    { t: 'A medida', s: 'Cada pieza' },
    { t: 'Hecho a mano', s: 'En nuestro taller' },
    { t: 'Telas a elección', s: 'Catálogo propio' },
    { t: 'Cuerpos reales', s: 'Todos los talles' }
  ],
  colecciones: {
    eyebrow: 'Colecciones', titulo: 'Elegí tu modelo',
    modelos: [
      { nombre: 'Rojo pasión', desc: 'Encaje rojo con portaligas y tiras.', precio: 'Desde $ 00.000', foto: 'img/col-1.jpg' },
      { nombre: 'Noche esmeralda', desc: 'Negro con encaje verde y portaligas.', precio: 'Desde $ 00.000', foto: 'img/col-2.jpg' },
      { nombre: 'Blanco satén', desc: 'Encaje blanco con aro, ideal novias.', precio: 'Desde $ 00.000', foto: 'img/col-3.jpg' },
      { nombre: 'Salvia', desc: 'Corpiño de encaje verde con detalle negro.', precio: 'Desde $ 00.000', foto: 'img/col-4.jpg' }
    ]
  },
  proceso: {
    eyebrow: 'Todo por pedido', titulo: 'Cómo funciona',
    pasos: [
      { t: 'Elegís', s: 'El modelo que te guste de nuestras colecciones.' },
      { t: 'Te medís', s: 'Con nuestra guía, en casa y con un centímetro.' },
      { t: 'Personalizás', s: 'Tela y color del catálogo, y cualquier detalle que quieras.' },
      { t: 'Lo cosemos', s: 'Lo hacemos a mano para vos y te avisamos cuando está listo.' }
    ]
  },
  banda: { frase: 'Cada conjunto es único, como el cuerpo que lo lleva.', boton: 'Pedí el tuyo', foto1: 'img/banda.jpg', foto2: 'img/banda3.jpg' },
  medidas: {
    titulo: 'Cómo medirte',
    texto: 'Solo necesitás un centímetro de costura y un espejo. Tocá cada medida para ver dónde va.',
    items: [
      { t: 'Contorno de busto', s: 'Pasá el centímetro por la parte más saliente del busto, sin apretar y paralelo al piso. Medilo con un corpiño sin relleno puesto.' },
      { t: 'Bajo busto', s: 'Justo debajo del pecho, donde apoya la banda del corpiño. Este sí, bien ajustado: es el que sostiene.' },
      { t: 'Cintura', s: 'En la parte más angosta, por arriba del ombligo. Relajada, sin meter panza.' },
      { t: 'Cadera', s: 'Por la parte más ancha de la cola, con los pies juntos.' },
      { t: 'Largo de tiro (opcional)', s: 'Desde el hombro, pasando por el centro del pecho, hasta la cintura. Nos ayuda con bodies y modelos de tiro alto.' }
    ],
    consejos: [
      'Medite parada, derecha y respirando normal.',
      'Que el centímetro no quede torcido por la espalda: usá el espejo.',
      'Si dudás entre dos medidas, pasanos las dos y te ayudamos.'
    ],
    talles: [
      { talle: 'S', busto: '82–88', bajo: '68–72', cintura: '62–68', cadera: '88–94' },
      { talle: 'M', busto: '88–94', bajo: '73–77', cintura: '69–75', cadera: '95–101' },
      { talle: 'L', busto: '95–101', bajo: '78–82', cintura: '76–82', cadera: '102–108' },
      { talle: 'XL', busto: '102–110', bajo: '83–90', cintura: '83–92', cadera: '109–116' }
    ],
    talleExtra: 'XXL+: a medida, como todo lo nuestro',
    nota: 'Tabla orientativa en cm. Igual cosemos con tus medidas exactas.'
  },
  taller: {
    eyebrow: 'Del taller', titulo: 'Hecho a mano, pieza por pieza', texto: 'Tocá una foto para verla grande.',
    fotos: ['img/g01.jpg', 'img/g02.jpg', 'img/g03.jpg', 'img/g04.jpg', 'img/g05.jpg', 'img/g06.jpg', 'img/g07.jpg', 'img/g08.jpg', 'img/g09.jpg', 'img/g10.jpg', 'img/g11.jpg', 'img/g12.jpg']
  },
  telas: {
    eyebrow: 'Catálogo', titulo: 'Telas y colores',
    texto: 'Cada modelo se puede hacer en cualquiera de nuestras telas. Preguntanos por las que van entrando.',
    items: [
      { nombre: 'Encaje rojo', foto: 'img/t-rojo.jpg' }, { nombre: 'Encaje bordó', foto: 'img/t-bordo.jpg' },
      { nombre: 'Encaje negro', foto: 'img/t-negro.jpg' }, { nombre: 'Encaje crema', foto: 'img/t-crema.jpg' },
      { nombre: 'Encaje rosa', foto: 'img/t-rosa.jpg' }, { nombre: 'Encaje lila', foto: 'img/t-lila.jpg' },
      { nombre: 'Encaje verde agua', foto: 'img/t-verdeagua.jpg' }, { nombre: 'Encaje dorado', foto: 'img/t-dorado.jpg' }
    ]
  },
  pedido: {
    eyebrow: 'Pedí el tuyo', titulo: 'Contanos qué querés',
    texto: 'Completá tus datos y medidas. Te armamos el mensaje para mandarnos por Instagram o WhatsApp.',
    opciones: ['Conjunto completo', 'Solo corpiño', 'Solo bombacha', 'Body'],
    ayudaNotas: 'Con aro o sin aro, tiro alto, un detalle especial, para cuándo lo necesitás...'
  },
  pie: { texto: 'Lencería de diseño. Conjuntos únicos a medida para cuerpos reales. Todo por pedido.' }
};
