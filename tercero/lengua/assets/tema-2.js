'use strict';
window.LenguaTema2 = (() => {
  const q = (prompt, options, answer, explanation) => ({prompt, options, answer, explanation});
  const game = (id, title, icon, skill, desc, rule, questions, extra = {}) => ({
    id, title, icon, skill, desc, rule, questions, theme: 2, ...extra
  });

  const interview = {
    title: 'Luces de papel',
    paragraphs: [
      'Entrevista imaginaria. Joel habla con Nora sobre una costumbre de su familia en Molina de Segura.',
      'Joel: ¿Qué hacéis en casa para despedir el año?\nNora: Antes de cenar, dibujamos en farolillos de papel algo bonito que nos pasó durante el año.',
      'Joel: ¿Dónde los ponéis?\nNora: Los colgamos junto a la ventana. Así, mi abuelo puede verlos desde el patio cuando llega.',
      'Joel: ¿Qué dibujaste el año pasado?\nNora: Un renacuajo. Me recordó una excursión con mi clase.',
      'Joel: ¿Qué es lo que más te gusta de la costumbre?\nNora: Escuchar por qué los demás eligieron sus dibujos. Siempre descubro algo nuevo.'
    ]
  };
  const traditions = {
    title: 'Cinco fichas para dar la vuelta al mundo',
    paragraphs: [
      'España. El 31 de diciembre, una tradición de Nochevieja es comer doce uvas al ritmo de las campanadas de medianoche.',
      'Italia. En algunas mesas se sirven lentejas al despedir el año. Las lentejas se asocian con la buena suerte.',
      'Japón. En muchos templos budistas se toca la campana 108 veces para despedir el año y recibir el nuevo.',
      'Etiopía. El Año Nuevo etíope se conoce como Enkutatash. En nuestro calendario, esa fecha cae en septiembre.',
      'Hong Kong. Muchas familias se reúnen para cenar en la víspera del Año Nuevo lunar. Durante la fiesta se regalan sobres rojos con dinero para desear buena suerte.'
    ],
    links: [
      ['España · Turespaña', 'https://www.spain.info/es/descubrir-espana/nochevieja-espana/'],
      ['Italia · Turismo oficial', 'https://www.italia.it/en/italy/things-to-do/new-year-traditions-in-italy'],
      ['Japón · Oficina Nacional de Turismo', 'https://www.japan.travel/en/uk/inspiration/japanese-new-year/'],
      ['Etiopía · Guía oficial de festividades', 'https://www.evisa.gov.et/ethiopianfestival'],
      ['Hong Kong · Oficina de Turismo', 'https://www.discoverhongkong.com/eng/culture/the-ultimate-guide-to-chinese-new-year-in-hong-kong.html']
    ]
  };
  const verse = {
    title: 'Dos coplas junto al río',
    paragraphs: [
      'Sobre el puente de mi huerta\nva saltando un gorrión.\nCuando se asoma la luna,\ncanta con el corazón.',
      'En el patio de mi casa\ntengo un farol encendido.\nSi sopla el viento de noche,\nbaila sin hacer ruido.'
    ],
    numbered: true
  };
  const poetry = {
    terms: [
      ['Poema', 'Texto literario que puede expresar emociones, contar algo o jugar con el ritmo y los sonidos. A menudo está escrito en versos.'],
      ['Verso', 'Una línea del poema. En el ejemplo, «Canta el agua del río» es un verso.'],
      ['Estrofa', 'Grupo de versos. En muchos poemas, un espacio separa unas estrofas de otras.']
    ],
    example: ['Canta el agua del río.\nLa luna mira el puente.', 'Se enciende un farol.\nLa noche cambia de color.']
  };
  const story = {
    title: 'El farol de los deseos',
    audio: 'farol-deseos.wav',
    paragraphs: [
      'En la última tarde del año, Vera llevó un farol de papel a casa de su primo Leo, en Molina de Segura. Querían llenar el farol de deseos para el año nuevo.',
      'Al abrir la puerta del patio, una ráfaga de viento se llevó el papel de Vera. Leo lo encontró entre las ramas de un limonero, pero el papel se había roto.',
      'Vera estaba triste. Leo le dio un papel nuevo y los dos dibujaron un puente. Vera quería aprender a montar en bici y cruzarlo con su primo.',
      'Cuando llegaron los abuelos, encendieron una luz pequeña a pilas dentro del farol. Al verlo brillar, Vera se sonrió. Su deseo ya tenía compañía.'
    ]
  };
  const dictionary = {
    title: 'Diccionario de la aventura',
    paragraphs: [
      'banco. 1. Asiento para varias personas. 2. Lugar donde se guarda dinero.',
      'copa. 1. Vaso con pie. 2. Parte alta de un árbol, formada por sus ramas y hojas.',
      'hoja. 1. Parte de una planta, normalmente verde y plana. 2. Trozo de papel fino.',
      'Palabras guía de una página imaginaria: fábula — farol. Son la primera y la última palabra de esa página.'
    ],
    links: [['Diccionario de la lengua española · RAE y ASALE', 'https://dle.rae.es/']]
  };
  const library = {
    title: 'Biblioteca de la aventura',
    paragraphs: [
      'Historia: cómo vivían las personas en el pasado.\nGeografía: países, paisajes y mapas.\nArte: pintura, escultura y otras obras.\nLiteratura: cuentos, novelas, poemas y teatro.',
      'En una biblioteca puedes consultar libros, pedirlos prestados o pedir ayuda para encontrarlos. El catálogo te ayuda a buscar por título, autor o tema.',
      'Reto en familia. Con el enlace, localiza la biblioteca más cercana a tu colegio. Anota una sección que quieras visitar y pregunta cuánto dura el préstamo.'
    ],
    links: [['Red de Bibliotecas de Molina de Segura', 'https://biblioteca.molinadesegura.es/']]
  };

  const games = [
    game('entrevista', 'Micrófono en mano', '🎙️', 'Entrevista', 'Lee la entrevista de Nora y elige buenas preguntas.',
      'Busca quién pregunta, quién responde y qué quiere averiguar la persona que entrevista.', [
        q('¿Quién hace las preguntas?', ['Joel', 'Nora', 'El abuelo'], 'Joel', 'Joel es el entrevistador. Su nombre aparece antes de cada pregunta.'),
        q('¿Para qué hace Joel la entrevista?', ['Para conocer una costumbre de la familia de Nora', 'Para enseñar a dibujar renacuajos', 'Para invitar al abuelo a cenar'], 'Para conocer una costumbre de la familia de Nora', 'Sus preguntas buscan saber cómo celebra esa familia el final del año.'),
        q('¿Cuándo dibujan en los farolillos?', ['Antes de cenar', 'Después de desayunar', 'Justo a medianoche'], 'Antes de cenar', 'Nora cuenta que lo hacen antes de cenar.'),
        q('¿Por qué ponen los farolillos cerca de la ventana?', ['Para que el abuelo los vea desde el patio', 'Para que se sequen al sol', 'Para que el viento se los lleve'], 'Para que el abuelo los vea desde el patio', 'La respuesta de Nora a «¿Dónde los ponéis?» cuenta el lugar y también el motivo.'),
        q('¿Qué pregunta ayuda a conocer esta tradición con más detalle?', ['¿Quién os enseñó esta costumbre?', '¿Cuántos dientes tiene un tiburón?', '¿Cuál es la capital de Canadá?'], '¿Quién os enseñó esta costumbre?', 'La pregunta encaja con el tema y permite descubrir cómo empezó la costumbre.'),
        q('Nora acaba de contar lo del renacuajo. ¿Cómo puedes demostrar que has escuchado?', ['¿Qué pasó en aquella excursión?', 'Vuelve a decir tu nombre, por favor.', 'Es mejor que deje de responder.'], '¿Qué pasó en aquella excursión?', 'Una buena pregunta de seguimiento retoma algo que la persona acaba de contar.'),
        q('¿Qué respuesta cuenta una opinión de Nora?', ['Le encanta descubrir por qué los demás eligen sus dibujos.', 'El año pasado hizo un dibujo de un renacuajo.', 'Los farolillos se cuelgan junto a la ventana.'], 'Le encanta descubrir por qué los demás eligen sus dibujos.', 'Lo que más le gusta es una opinión personal. Los otros enunciados cuentan hechos de la historia.'),
        q('¿Cómo puedes terminar la entrevista con cortesía?', ['Gracias por contarme vuestra tradición.', '¡Ahora te toca hacer lo que yo digo!', 'Me voy.'], 'Gracias por contarme vuestra tradición.', 'Dar las gracias reconoce el tiempo y la ayuda de la persona entrevistada.')
      ], {context: interview}),

    game('tradiciones', 'Pasaporte de Año Nuevo', '🌍', 'Tradiciones y fuentes', 'Compara costumbres y descubre de dónde sale cada dato.',
      'Lee las fichas. Para comprobar un dato, busca la fuente que lo explica.', [
        q('¿En qué ficha se habla de lentejas?', ['Italia', 'Japón', 'España'], 'Italia', 'La ficha de Italia menciona las lentejas y la buena suerte.'),
        q('¿En qué país se sitúa la tradición de las 108 campanadas?', ['Japón', 'España', 'Italia'], 'Japón', 'La ficha cuenta que muchos templos budistas de Japón hacen sonar la campana 108 veces.'),
        q('Según la ficha de España, ¿qué marca el ritmo de las doce uvas?', ['Las campanadas de medianoche', 'Una canción de la radio', 'Las palmas de quien cocina'], 'Las campanadas de medianoche', 'El texto relaciona cada uva con una campanada.'),
        q('¿Qué tienen en común las celebraciones de las fichas?', ['Sirven para despedir el año o recibir el nuevo.', 'En todas se comen lentejas.', 'En todas se toca la campana 108 veces.'], 'Sirven para despedir el año o recibir el nuevo.', 'Las acciones son diferentes y todas señalan el cambio de año.'),
        q('¿En qué mes se celebra el Año Nuevo etíope?', ['Septiembre', 'Diciembre', 'Marzo'], 'Septiembre', 'El Enkutatash se celebra en septiembre. Los calendarios pueden marcar el comienzo del año en fechas distintas.'),
        q('Según la ficha de Hong Kong, ¿qué expresan los sobres rojos?', ['Un deseo de buena suerte', 'Una invitación a la biblioteca', 'El resultado de una carrera'], 'Un deseo de buena suerte', 'Regalar un sobre rojo en el Año Nuevo lunar es una forma de desearle buena suerte a alguien.'),
        q('¿Qué comparten las lentejas de Italia y los sobres rojos de Hong Kong?', ['Se relacionan con la buena suerte.', 'Son postres para después de cenar.', 'Se usan para contar las campanadas.'], 'Se relacionan con la buena suerte.', 'Son objetos distintos y en las fichas los dos aparecen ligados a la buena suerte.'),
        q('¿Qué fuente abrirías para comprobar lo de las lentejas?', ['El portal oficial de turismo de Italia', 'Un diccionario de sinónimos', 'El catálogo de mapas de Murcia'], 'El portal oficial de turismo de Italia', 'El enlace de Italia lleva a la página oficial de turismo sobre sus costumbres de Año Nuevo.'),
        q('¿Cuál es la mejor forma de contar qué has averiguado?', ['En algunas mesas de Italia se sirven lentejas, según su portal de turismo.', 'Todo el mundo en Italia cena lentejas siempre.', 'En Italia y Japón todas las familias hacen lo mismo.'], 'En algunas mesas de Italia se sirven lentejas, según su portal de turismo.', 'La ficha habla de una costumbre. La respuesta dice de dónde sale el dato y respeta que cada familia puede celebrar de manera distinta.')
      ], {context: traditions}),

    game('coplas', 'Coplas con ritmo', '🎵', 'Literatura', 'Lee los versos en voz alta y encuentra sus ecos.',
      'Lee las coplas en voz alta. Para oír la rima, fíjate en cómo terminan los versos.', [
        q('¿Cuántos versos tiene la primera copla?', ['4', '2', '8'], '4', 'Cada fila del poema es un verso. La primera copla tiene cuatro filas.'),
        q('¿Cuántas estrofas ves?', ['2', '4', '8'], '2', 'Hay dos grupos de versos, separados por un espacio.'),
        q('¿Qué palabras riman en la primera copla?', ['gorrión y corazón', 'huerta y luna', 'puente y canta'], 'gorrión y corazón', '«Gorrión» y «corazón» suenan igual desde la vocal tónica: -ón.'),
        q('¿Qué dos versos riman en la segunda copla?', ['El segundo y el cuarto', 'El primero y el tercero', 'El primero y el segundo'], 'El segundo y el cuarto', '«Encendido» y «ruido» comparten el final -ido.'),
        q('¿Qué palabra rima con «cantor»?', ['flor', 'hoja', 'viento'], 'flor', '«Cantor» y «flor» comparten el sonido final -or.'),
        q('¿Qué verso habla del farol como si pudiera bailar?', ['baila sin hacer ruido.', 'tengo un farol encendido.', 'En el patio de mi casa'], 'baila sin hacer ruido.', 'El farol se mueve con el viento. La copla imagina ese movimiento como un baile.')
      ], {context: verse, poetry}),

    game('sinonimos', 'Palabras que hacen equipo', '🤝', 'Sinónimos', 'Cambia una palabra y conserva el sentido de la frase.',
      'Los sinónimos tienen un significado igual o parecido. Lee toda la frase para elegir una palabra que encaje.', [
        q('«La película fue divertida». Cambia «divertida».', ['entretenida', 'aburrida', 'silenciosa'], 'entretenida', 'Una película divertida nos entretiene.'),
        q('«El sendero es estrecho». Cambia «estrecho».', ['angosto', 'ancho', 'lejano'], 'angosto', 'Un sendero angosto tiene poca anchura.'),
        q('«La lámpara ilumina la sala». Cambia «ilumina».', ['alumbra', 'apaga', 'cierra'], 'alumbra', 'Alumbrar e iluminar significan dar luz.'),
        q('«El bizcocho está rico». ¿Qué significa «rico» aquí?', ['sabroso', 'adinerado', 'pequeño'], 'sabroso', 'Aquí «rico» habla del sabor del bizcocho.'),
        q('«El perro veloz ganó la carrera». Cambia «veloz».', ['rápido', 'lento', 'fuerte'], 'rápido', 'Un perro veloz corre rápido.'),
        q('«La función va a comenzar». Cambia «comenzar».', ['empezar', 'terminar', 'aplaudir'], 'empezar', 'Empezar y comenzar indican el inicio de algo.'),
        q('«Inés miró el dibujo con atención». Cambia «miró».', ['observó', 'borró', 'dibujó'], 'observó', 'Observar sirve para decir que miramos algo con atención.'),
        q('«El patio estaba en silencio. Nos quedamos allí en silencio». ¿Cómo evitas repetir la expresión?', ['Nos quedamos allí sin hacer ruido.', 'Nos quedamos allí cantando.', 'Nos quedamos allí dando voces.'], 'Nos quedamos allí sin hacer ruido.', '«Sin hacer ruido» mantiene la idea de silencio.')
      ]),

    game('coma-punto', 'Pausa en la plaza', '🚦', 'Coma y punto', 'Pon cada signo donde toca, también en una postal.',
      'La coma separa los elementos de una lista. El punto cierra un enunciado. Después del punto, empieza con mayúscula.', [
        q('¿En qué frase están bien colocadas las comas?', ['Traje papel, cinta y tijeras.', 'Traje papel cinta, y tijeras.', 'Traje, papel cinta y tijeras.'], 'Traje papel, cinta y tijeras.', 'Pon una coma entre «papel» y «cinta». En esta lista sencilla, la «y» une los dos últimos elementos.'),
        q('¿Qué frase termina con el signo adecuado?', ['El paseo termina aquí.', 'El paseo termina aquí,', 'El paseo termina aquí'], 'El paseo termina aquí.', 'El punto cierra este enunciado.'),
        q('Divide el mensaje en dos oraciones.', ['Cae la noche. Encendemos el farol.', 'Cae la noche. encendemos el farol.', 'Cae la noche Encendemos el farol.'], 'Cae la noche. Encendemos el farol.', 'Pon punto tras «noche» y escribe «Encendemos» con mayúscula.'),
        q('¿Qué versión de la postal está bien puntuada?', ['Vimos murales, puentes y jardines. Mañana volveremos al río.', 'Vimos murales puentes y jardines, mañana volveremos al río.', 'Vimos murales, puentes, y jardines. mañana volveremos al río.'], 'Vimos murales, puentes y jardines. Mañana volveremos al río.', 'La coma separa la lista. El punto la cierra y la oración siguiente empieza con mayúscula.'),
        q('¿Dónde va la coma antes de «pero»?', ['Hacía frío, pero salimos a pasear.', 'Hacía, frío pero salimos a pasear.', 'Hacía frío pero, salimos a pasear.'], 'Hacía frío, pero salimos a pasear.', 'Aquí «pero» une dos ideas que contrastan. La coma va justo antes.'),
        q('Elige la lista que está bien puntuada.', ['Había peras, naranjas, uvas y limones.', 'Había, peras, naranjas uvas y limones.', 'Había peras. naranjas, uvas y limones.'], 'Había peras, naranjas, uvas y limones.', 'Las comas separan «peras» de «naranjas» y «naranjas» de «uvas». El punto va al final.'),
        q('¿Qué despedida de postal tiene dos oraciones bien escritas?', ['Me acuerdo mucho de ti. Nos vemos el lunes.', 'Me acuerdo mucho de ti, Nos vemos el lunes.', 'Me acuerdo mucho de ti. nos vemos el lunes.'], 'Me acuerdo mucho de ti. Nos vemos el lunes.', 'El punto separa las dos oraciones. «Nos» empieza con mayúscula.'),
        q('¿En qué frase está bien escrita la lista y el final?', ['Pinté una estrella, una luna y un sol.', 'Pinté una estrella una luna y un sol,', 'Pinté una estrella, una luna. y un sol.'], 'Pinté una estrella, una luna y un sol.', 'La lista lleva coma después de «estrella» y un punto al final de la oración.')
      ]),

    game('orden-alfabetico', 'Orden en el diccionario', '🔤', 'Orden alfabético', 'Toca las tarjetas en el orden del abecedario.',
      'Compara la primera letra. Si es la misma, mira la siguiente. Recuerda que la ñ va después de la n.', [
        ['pera, manzana, ciruela', 'ciruela, manzana, pera', 'C va antes de m, y m va antes de p.'],
        ['marzo, enero, abril', 'abril, enero, marzo', 'Compara las letras a, e y m.'],
        ['cupo, copa, capa', 'capa, copa, cupo', 'Todas empiezan con c. Después van a, o y u.'],
        ['farol, faro, faldón', 'faldón, faro, farol', 'En «fal» y «far», l va antes de r. «Faro» va antes de «farol» porque acaba primero.'],
        ['o, ñ, n, m', 'm, n, ñ, o', 'En el abecedario español, después de m van n, ñ y o.'],
        ['churro, cielo, casa', 'casa, churro, cielo', 'Las tres empiezan por c. Las segundas letras son a, h e i.'],
        ['ramo, rana, rama', 'rama, ramo, rana', 'M va antes de n. En «ram-», a va antes de o.'],
        ['vela, vaso, valle', 'valle, vaso, vela', 'Empieza por «va-» y compara l con s. «Ve-» va después de «va-».']
      ].map(([pieces, answer, detail]) => q('Ordena de la A a la Z.', pieces.split(', '), answer, `El orden es ${answer}. ${detail}`)),
      {type: 'order'}),

    game('pistas-diccionario', 'Exploradores del significado', '🔎', 'Diccionario', 'Busca palabras guía y el significado que encaja.',
      'Una palabra puede tener varios significados. Las palabras guía te ayudan a localizarla.', [
        q('«Me senté en el banco del parque». ¿Qué significado tiene «banco»?', ['Un asiento', 'Un lugar donde guardar dinero', 'Una parte de un árbol'], 'Un asiento', 'La pista «me senté» nos lleva al significado de asiento.'),
        q('«El nido está en la copa del árbol». ¿Qué significa «copa» aquí?', ['La parte alta del árbol', 'Un vaso con pie', 'Un trozo de papel'], 'La parte alta del árbol', 'La frase dice «del árbol». Ahí está la pista para elegir el segundo significado.'),
        q('«Escribe tu deseo en una hoja». ¿Qué significa «hoja»?', ['Un trozo de papel', 'La parte verde de una planta', 'Un tipo de vaso'], 'Un trozo de papel', 'En esta frase escribes en papel. La entrada de «hoja» recoge ese significado.'),
        q('¿Qué palabra podría estar en la página «fábula — farol»?', ['familia', 'fiesta', 'espuma'], 'familia', '«Familia» está entre «fábula» y «farol» en orden alfabético.'),
        q('¿Qué par podría rodear a «copa» en un diccionario breve?', ['coche — corcho', 'cuna — dado', 'cabra — celo'], 'coche — corcho', '«Coc-» va antes de «cop-» y «cor-» va después.'),
        q('¿Qué palabra buscarías para conocer el significado de «faroles»?', ['farol', 'farola', 'faroleses'], 'farol', 'Para buscar un sustantivo que está en plural, prueba primero con el singular.')
      ], {context: dictionary}),

    game('biblioteca', 'La biblioteca secreta', '📚', 'Biblioteca y catálogo', 'Encuentra la estantería adecuada para cada búsqueda.',
      'Piensa en el tema del libro. Si tienes dudas, consulta el catálogo o pregunta al personal de la biblioteca.', [
        q('¿Dónde buscarías un atlas de ríos y montañas?', ['Geografía', 'Arte', 'Literatura'], 'Geografía', 'Los atlas reúnen mapas. Los ríos y montañas son elementos del paisaje.'),
        q('Buscas un libro sobre cómo vivían los romanos. ¿Qué sección visitas?', ['Historia', 'Literatura', 'Arte'], 'Historia', 'Historia estudia cómo vivían las personas en el pasado.'),
        q('¿En qué sección buscarías un libro sobre las pinturas de Velázquez?', ['Arte', 'Geografía', 'Literatura'], 'Arte', 'Un libro sobre las pinturas de un artista encaja en la sección de Arte.'),
        q('¿Dónde buscarías un libro de poemas para leer en voz alta?', ['Literatura', 'Historia', 'Geografía'], 'Literatura', 'Los poemas, cuentos y obras de teatro forman parte de la literatura.'),
        q('Quieres llevarte un libro prestado. ¿Qué compruebas antes de marcharte?', ['Cuándo hay que devolverlo', 'Cuánto costó en la librería', 'Qué color tiene la estantería'], 'Cuándo hay que devolverlo', 'La fecha de devolución te indica hasta cuándo puedes disfrutar del préstamo.'),
        q('Sabes el título del cuento que buscas. ¿Cuál es el mejor primer paso?', ['Buscar el título en el catálogo', 'Elegir una estantería al azar', 'Mirar solo los libros con portada azul'], 'Buscar el título en el catálogo', 'El catálogo te ayuda a comprobar si el libro está y dónde encontrarlo.'),
        q('¿Dónde consultarías si hay un cuentacuentos en una biblioteca municipal de Molina?', ['En su web o preguntando al personal de la biblioteca', 'En un atlas de España', 'En la caja de devolución de libros'], 'En su web o preguntando al personal de la biblioteca', 'La web de la Red de Bibliotecas y su personal pueden orientarte sobre las actividades.')
      ], {context: library}),

    game('final-d-z', 'El taller de los plurales', '🪄', 'Terminaciones en -d y -z', 'Escribe la letra que falta o transforma una palabra al plural.',
      'El plural puede darte una pista. En «paredes» se mantiene la d de «pared». En «luces» la z de «luz» cambia a c delante de e.', [
        ['pare__ (paredes)', 'd', '«Paredes» conserva la d de «pared».'],
        ['nari__ (narices)', 'z', 'El singular es «nariz». En «narices», la z cambia a c.'],
        ['mita__ (mitades)', 'd', '«Mitades» conserva la d de «mitad».'],
        ['vo__ (voces)', 'z', 'El singular es «voz». En «voces», la z cambia a c.'],
        ['red → varias…', 'redes', '«Red» conserva la d al añadir -es: «redes».'],
        ['nuez → varias…', 'nueces', 'En el plural de «nuez», la z se convierte en c: «nueces».'],
        ['disfraz → varios…', 'disfraces', 'En el plural de «disfraz» escribimos c delante de e: «disfraces».'],
        ['Raúl llevó dos __ de colores. (lápiz)', 'lápices', '«Lápices» se escribe con c y lleva tilde en la á.'],
        ['Visitamos tres __ junto al río. (ciudad)', 'ciudades', '«Ciudades» conserva la d del singular «ciudad».']
      ].map(([display, answer, detail]) => ({
        prompt: answer.length === 1 ? 'Escribe la letra que falta, d o z.' : 'Escribe el plural de la palabra.',
        display, answer, explanation: detail
      })), {type: 'text'}),

    game('final-y-i', 'La última letra', '🏁', 'Terminaciones en -y y -i', 'Completa las palabras y descubre algunas excepciones.',
      'Muchas palabras acaban en -ay, -ey, -oy o -uy con y, como «hay» y «rey». Algunas se escriben con i, como «fui».', [
        q('«Ho__ visitamos la biblioteca». ¿Qué palabra completa la frase?', ['Hoy', 'Hoi'], 'Hoy', '«Hoy» se escribe con y final.'),
        q('«En el cuento hay un re__». ¿Qué palabra completa la frase?', ['rei', 'rey'], 'rey', '«Rey» acaba en -ey, con y.'),
        q('«Ayer fu__ al parque». ¿Qué palabra completa la frase?', ['fui', 'fuy'], 'fui', '«Fui» es una excepción. Se escribe con i final y sin tilde.'),
        q('«El camino es mu__ largo». ¿Qué palabra completa la frase?', ['muy', 'mui'], 'muy', '«Muy» acaba en -uy, con y.'),
        q('¿Cómo se escribe el nombre de este país?', ['Paraguay', 'Paraguai'], 'Paraguay', '«Paraguay» acaba en -ay, con y.'),
        q('«El farol es de papel. Esto__ preparando otro».', ['Estoy', 'Estoi'], 'Estoy', '«Estoy» acaba en -oy, con y.'),
        q('«Sara leyó un cuento ambientado en Hawá__».', ['Hawái', 'Hawáy'], 'Hawái', 'En español, «Hawái» se escribe con i final y tilde en la a.'),
        q('¿Qué pareja contiene dos grafías válidas para un árbol en miniatura?', ['bonsái y bonsay', 'bonsai y bonsáy', 'bonsaí y bonsáy'], 'bonsái y bonsay', 'Se admiten «bonsái», que es la forma más habitual, y «bonsay», con y y sin tilde.')
      ]),

    game('silabas-tema-2', 'Separa y sigue el ritmo', '🪘', 'Separación en sílabas', 'Marca los cortes de cada palabra con un toque.',
      'Di la palabra despacio y da una palmada por sílaba. Toca entre las letras para poner un guion.', [
        ['mar', 'mar'], ['farol', 'fa-rol'], ['flores', 'flo-res'], ['paloma', 'pa-lo-ma'],
        ['música', 'mú-si-ca'], ['biblioteca', 'bi-blio-te-ca'], ['campanadas', 'cam-pa-na-das'], ['rinoceronte', 'ri-no-ce-ron-te']
      ].map(([word, answer]) => ({word, answer, prompt: 'Separa en sílabas.', explanation: `${word} se divide así: ${answer}.`})), {type: 'split'}),

    game('silaba-tonica', 'La sílaba que suena fuerte', '🥁', 'Tónica y número de sílabas', 'Detecta la sílaba tónica y cuenta los golpes de voz.',
      'La sílaba tónica es la que suena con más fuerza. Una sílaba forma una palabra monosílaba, dos una bisílaba, tres una trisílaba y cuatro o más una polisílaba.', [
        q('¿Qué sílaba suena más fuerte en «ca-mi-no»?', ['ca', 'mi', 'no'], 'mi', 'Pronúnciala como al decir «voy por el camino»: ca-MI-no. La sílaba tónica puede ir sin tilde.'),
        q('¿Qué sílaba es tónica en «fa-rol»?', ['fa', 'rol'], 'rol', 'La voz destaca la última sílaba: fa-ROL.'),
        q('¿Qué sílaba es tónica en «brú-ju-la»?', ['brú', 'ju', 'la'], 'brú', 'La voz destaca «brú»: BRÚ-ju-la.'),
        q('¿Qué sílaba es tónica en «ma-ri-po-sa»?', ['ma', 'ri', 'po', 'sa'], 'po', 'La voz destaca la sílaba «po»: ma-ri-PO-sa.'),
        q('¿Cómo se clasifica «luz» por su número de sílabas?', ['Monosílaba', 'Bisílaba', 'Trisílaba', 'Polisílaba'], 'Monosílaba', '«Luz» se dice con un solo golpe de voz.'),
        q('¿Cómo se clasifica «puente» por su número de sílabas?', ['Monosílaba', 'Bisílaba', 'Trisílaba', 'Polisílaba'], 'Bisílaba', '«Puen-te» tiene dos sílabas.'),
        q('¿Cómo se clasifica «limones» por su número de sílabas?', ['Monosílaba', 'Bisílaba', 'Trisílaba', 'Polisílaba'], 'Trisílaba', '«Li-mo-nes» tiene tres sílabas.'),
        q('¿Cómo se clasifica «celebración» por su número de sílabas?', ['Monosílaba', 'Bisílaba', 'Trisílaba', 'Polisílaba'], 'Polisílaba', '«Ce-le-bra-ción» tiene cuatro sílabas.')
      ]),

    game('farol-deseos', 'El farol de los deseos', '🏮', 'Comprensión oral y lectora', 'Escucha un cuento de Molina y desvela sus pistas.',
      'Antes de escuchar o leer, imagina qué puede guardar el farol. Después, fíjate en lo que pasa primero y en cómo se sienten los personajes.', [
        q('¿Dónde se sitúa el cuento?', ['En Molina de Segura', 'En Roma', 'En un pueblo de Japón'], 'En Molina de Segura', 'El lugar aparece en el primer párrafo: la casa de Leo está en Molina de Segura.'),
        q('¿Qué querían guardar Vera y Leo en el farol?', ['Deseos para el año nuevo', 'Semillas de limonero', 'Monedas para comprar una bici'], 'Deseos para el año nuevo', 'En el comienzo del cuento se explica el propósito del farol.'),
        q('¿Qué se llevó el papel de Vera?', ['Una ráfaga de viento', 'Un pájaro', 'El abuelo de Leo'], 'Una ráfaga de viento', 'El viento se llevó el papel cuando se abrió la puerta del patio.'),
        q('¿Qué pasó antes de que Vera y Leo dibujaran el puente?', ['Leo encontró el papel entre las ramas.', 'Los abuelos encendieron el farol.', 'Vera cruzó el puente en bicicleta.'], 'Leo encontró el papel entre las ramas.', 'Primero aparece el papel roto. Después, los primos hacen juntos un dibujo nuevo.'),
        q('¿Cómo ayudó Leo a Vera cuando ella se puso triste?', ['Le dio otro papel y dibujó con ella.', 'Le escondió el farol en el jardín.', 'Le dijo que tenía que irse pronto.'], 'Le dio otro papel y dibujó con ella.', 'Leo le ofrece otro papel y la acompaña. Así, Vera puede expresar su deseo de nuevo.'),
        q('¿Qué significa aquí «Su deseo ya tenía compañía»?', ['Vera compartió su deseo con Leo.', 'El farol habló con Vera.', 'El abuelo trajo más papeles.'], 'Vera compartió su deseo con Leo.', 'Dibujaron juntos el puente que les gustaría cruzar. El deseo incluye a su primo.'),
        q('¿Qué resumen recoge lo más importante del cuento?', ['Vera pierde su primer papel y, con ayuda de Leo, encuentra otra forma de guardar su deseo.', 'Los abuelos compran una bicicleta y salen de paseo.', 'Leo cultiva limones para venderlos en la plaza.'], 'Vera pierde su primer papel y, con ayuda de Leo, encuentra otra forma de guardar su deseo.', 'El problema es el papel perdido. La solución llega cuando los primos dibujan juntos.')
      ], {context: story})
  ];

  const dictations = [
    {
      id: 'dictado-faroles', title: 'Dictado · Faroles de colores', icon: '🎧', theme: 2,
      desc: 'Comas en listas, puntos y palabras terminadas en -d, -z y -y.',
      review: 'He revisado las comas de la lista y las letras finales de «Hoy», «pared» y «luz».',
      sentences: [
        ['Hoy colgamos faroles', 'en la pared.'],
        ['Hay faroles verdes,', 'rojos y dorados.'],
        ['La luz del patio', 'es suave.'],
        ['Estoy feliz con', 'el resultado.']
      ]
    },
    {
      id: 'dictado-maleta', title: 'Dictado · La maleta de Leo', icon: '✏️', theme: 2,
      desc: 'Singular y plural, terminaciones en -y e -i y comas en una lista.',
      review: 'He revisado las comas de la lista, «fui», «hay» y los plurales de «lápiz», «disfraz», «nuez» y «ciudad».',
      sentences: [
        ['Ayer fui al', 'teatro con Leo.'],
        ['En su maleta', 'hay lápices,', 'disfraces y nueces.'],
        ['Leo dibuja dos', 'ciudades junto al mar.'],
        ['Hoy lleva un', 'disfraz de rey.']
      ]
    }
  ];
  for (const d of dictations) {
    d.chunks = d.sentences.flat();
    d.text = d.chunks.join(' ');
  }

  const workshops = [
    {
      id: 'taller-entrevista', title: 'Reporteros en familia', icon: '🎤', theme: 2, skill: 'Entrevista oral',
      desc: 'Prepara preguntas y entrevista a alguien sobre una costumbre.',
      steps: ['Elige con quién hablar y acordad el tema. Puede ser una celebración, una comida especial o una costumbre familiar.', 'Escribe tres preguntas que empiecen por «qué», «cómo» o «por qué».', 'Saluda, escucha sin interrumpir, haz una pregunta sobre algo que te haya contado y da las gracias. Resume lo que aprendiste en dos frases.'],
      label: 'Mis preguntas y lo que descubrí',
      model: '¿Cómo empezó esa costumbre en vuestra familia?\n¿Qué es lo que más te gusta de ese día?\n¿Por qué has elegido seguir con esa tradición?\n\nResumen de ejemplo: Mi tía aprendió de su abuela a hacer pan para la fiesta. Ahora lo prepara con sus hermanos porque les gusta cocinar juntos.',
      checklist: ['He preparado tres preguntas sobre el tema.', 'He escuchado, hecho una pregunta de seguimiento y dado las gracias.', 'He resumido con mis palabras lo que aprendí.']
    },
    {
      id: 'taller-fiesta', title: 'Inventa una celebración', icon: '🎉', theme: 2, skill: 'Expresión escrita',
      desc: 'Combina ideas de dos tradiciones y describe tu propia fiesta.',
      steps: ['Elige dos ideas de las fichas del Pasaporte de Año Nuevo y anota de dónde vienen.', 'Inventa una celebración. Ponle nombre y decide dónde y cuándo se hará, quién podrá ir y qué ocurrirá primero y después.', 'Redacta cuatro o cinco oraciones. Incluye una lista con comas. Lee el texto a otra persona y revisa si ha entendido el orden.'],
      related: ['tradiciones', 'Abrir las fichas de tradiciones'],
      label: 'Mi celebración',
      model: 'El último día de diciembre celebramos la Fiesta de las Luces en el patio. Primero colgamos estrellas, lunas y faroles de papel. Después regalamos sobres con deseos, inspirados en los sobres rojos de Hong Kong. Al final contamos doce campanadas, como en la Nochevieja de España.',
      checklist: ['He combinado ideas de dos tradiciones y he indicado su origen.', 'Se entiende dónde, cuándo y cómo celebramos la fiesta.', 'He revisado las comas, los puntos y las mayúsculas.']
    },
    {
      id: 'taller-propositos', title: 'Una postal para mi futuro', icon: '💌', theme: 2, skill: 'Expresión escrita',
      desc: 'Recuerda algo de este año e imagina un propósito para el siguiente.',
      steps: ['Recuerda algo que aprendiste o disfrutaste este año. Puedes inventar el recuerdo si lo prefieres.', 'Piensa en algo que te gustaría hacer el año próximo y en un primer paso para conseguirlo.', 'Escribe una postal breve con saludo, recuerdo, propósito y despedida. Léela en voz alta para comprobar si se entiende.'],
      label: 'Mi postal',
      model: 'Hola, yo del futuro:\nEste año aprendí a plantar tomates. El próximo quiero cuidar un pequeño huerto. Empezaré por buscar semillas y preparar una maceta.\n¡Hasta pronto!',
      checklist: ['Mi postal tiene un saludo y una despedida.', 'He contado un recuerdo, un propósito y un primer paso.', 'He comprobado cómo empiezan y terminan mis oraciones.']
    },
    {
      id: 'taller-copla', title: 'Tu primera copla', icon: '🎼', theme: 2, skill: 'Creación literaria',
      desc: 'Escribe cuatro versos y pruébalos en voz alta.',
      poetry,
      steps: ['Elige un lugar cercano, una fiesta o un rincón que te guste.', 'Escribe cuatro versos. Puedes usar los finales «flor» y «color» en el segundo y el cuarto verso.', 'Lee tu copla en voz alta. Ajusta las palabras para que te guste cómo suena. Si quieres, recítala a alguien.'],
      related: ['coplas', 'Abrir las coplas del juego'],
      label: 'Mi copla',
      model: 'En mi balcón de colores\nya se despierta una flor.\nCuando la mira la luna,\npinta la noche de color.',
      checklist: ['He escrito cuatro versos sobre una misma idea.', 'El segundo y el cuarto verso riman.', 'He leído la copla en voz alta para escuchar cómo suena.']
    }
  ];
  return {games, dictations, workshops};
})();
