const tripStart = new Date('2026-12-21T18:15:00-06:00');

const ids = ['days', 'hours', 'minutes', 'seconds'];
const nodes = Object.fromEntries(ids.map((id) => [id, document.getElementById(id)]));
const shareButton = document.getElementById('shareButton');
const kicker = document.getElementById('kicker');
const countdownEl = document.getElementById('countdown');
const departedNote = document.getElementById('departedNote');

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date();
  const distance = Math.max(tripStart - now, 0);
  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  nodes.days.textContent = days;
  nodes.hours.textContent = pad(hours);
  nodes.minutes.textContent = pad(minutes);
  nodes.seconds.textContent = pad(seconds);

  if (distance <= 0) {
    countdownEl.hidden = true;
    departedNote.hidden = !departedNote.textContent;
    kicker.textContent = 'Nuestra Navidad en Europa ya comenzó';
  }
}

const itinerary = [
  { day: '★', date: '21 al 26 dic · Londres', title: 'Christofer y Fabián se adelantan', text: 'Salen el 21 de diciembre (IB222 y IB721) y llegan a Londres el 22. Pasan la Navidad ahí y el 26 nos alcanzan en París.', free: true, plan: ['22 dic: llegan a Heathrow 17:15; hotel y cena tranquila.', '23 dic: Westminster, Big Ben, London Eye y cambio de guardia en Buckingham.', '24 dic: Torre de Londres y Tower Bridge; en la noche, luces de Regent Street y Covent Garden.', '25 dic: Navidad sin metro; caminar por Hyde Park y la zona del hotel.', '26 dic: viajan de Londres a París y nos juntamos todos (el Eurostar sí opera ese día; el 25 no).'] },
  { day: 1, date: 'Vie 25 dic · Guatemala → Madrid', title: 'Navidad en el aire', text: 'Vuelo IB222 desde La Aurora a las 18:15, con escala en San Salvador. Noche a bordo rumbo a Madrid.', plan: ['Comer bien antes de salir y llegar a La Aurora unas 3 horas antes.', 'Ropa cómoda y una muda en la mochila de mano; tratar de dormir en el vuelo.'] },
  { day: 2, date: 'Sáb 26 dic · Madrid → París', title: 'Llegamos a Europa', text: 'Llegada a Madrid (T4S) a las 14:05 y conexión IB589 a las 15:45. Llegada a París Charles de Gaulle (T2D) a las 17:55 y traslado a Les Villages Nature Paris, nuestro hotel de Disney. Christofer y Fabián también llegan a París este día: nos juntamos todos.', plan: ['Conexión corta en Madrid (1 h 40 min): ir directo a la puerta del IB589.', 'Llegando a CDG, traslado a Disney (unos 40 min en auto o el autobús Magical Shuttle).', 'Si llegan con energía, un rato en el Aqualagon del hotel; cena y a descansar: mañana empieza la magia.'] },
  { day: 3, date: 'Dom 27 dic · Disneyland Paris', title: 'Día de Disney', text: 'Primer día completo en los parques.', plan: ['Llegar a la apertura y empezar por Fantasyland: Peter Pan, Dumbo e It’s a Small World.', 'Adventureland: Piratas del Caribe. Frontierland: Big Thunder Mountain.', 'En la tarde, el desfile de Navidad por Main Street.', 'En la noche, el espectáculo de fuegos artificiales frente al castillo.'] },
  { day: 4, date: 'Lun 28 dic · Disneyland Paris', title: 'Día de Disney', text: 'Segundo día en los parques.', plan: ['Mañana en el segundo parque (Disney Adventure World, antes Walt Disney Studios): World of Frozen, Ratatouille, Avengers y Toy Story.', 'Tarde de regreso en Disneyland Park: Discoveryland (Buzz Lightyear, Star Wars Hyperspace Mountain) y repetir las favoritas.', 'Fotos con personajes y compras de recuerdos.'] },
  { day: 5, date: 'Mar 29 dic · Disney → París', title: 'Nos mudamos al centro', text: 'Última mañana en Disney y traslado al hotel en el centro de París.', plan: ['Última mañana en Disney o una comida con personajes.', 'Traslado al centro de París (el tren RER A llega directo en unos 40 min).', 'Al atardecer, subir a la Torre Eiffel (boletos comprados antes).', 'En la noche, ver el centelleo de la torre desde Trocadero y las luces de los Campos Elíseos.', 'Ojo: el Louvre cierra los martes.'] },
  { day: 6, date: 'Mié 30 dic · París', title: 'París en el centro', text: 'Día completo para recorrer la ciudad.', plan: ['Mañana: Louvre con entradas compradas y paseo por el Jardín de las Tullerías.', 'Mediodía: Notre-Dame, la Sainte-Chapelle y un crepe en la Île de la Cité.', 'Tarde: árbol de Navidad de las Galerías Lafayette y su terraza con vista.', 'Noche: paseo en barco por el Sena con la ciudad iluminada.', 'Dejar las maletas listas: mañana nos cambiamos al apartamento de los Campos Elíseos.'] },
  { day: 7, date: 'Jue 31 dic · París', title: 'Fin de año en París', text: 'Nos cambiamos al apartamento de los Campos Elíseos y recibimos el 2027 en París, junto al Arco del Triunfo.', plan: ['Salir del apartamento del Louvre antes de las 10:00; pedir que nos guarden las maletas hasta la tarde.', 'Entrada al apartamento de los Campos Elíseos entre las 15:00 y las 22:00.', 'Tarde: Arco del Triunfo y paseo por los Campos Elíseos con las luces de Navidad.', 'Cena temprano cerca del apartamento (reservar: esa noche muchos restaurantes tienen menú especial).', 'Medianoche: espectáculo de luces y fuegos en el Arco del Triunfo. Con los niños, mejor verlo desde una calle lateral, no en plena avenida.', 'Christofer: dejar la maleta lista y el taxi reservado; sale hacia las 4:00 de la madrugada al aeropuerto.'] },
  { day: 8, date: 'Vie 1 ene · París → Praga', title: '¡Feliz Año Nuevo!', text: 'Primer día del 2027. Christofer se despide de madrugada: vuela de París a Madrid (IB592, 06:50) y de ahí regresa a Guatemala (IB221, 11:50). Los demás salimos del apartamento antes de las 11:00 y volamos de París a Praga.', plan: ['Christofer: taxi a CDG hacia las 4:00 para el vuelo de las 06:50. Llega a Madrid T4 a las 09:05 y pasa a la T4S para el IB221 de las 11:50; llega a Guatemala a las 16:45.', 'Los demás: mañana tranquila y maletas listas antes de las 11:00.', 'Al aeropuerto CDG para el vuelo a Praga (por comprar).', 'Llegando, entrar al Mamaison y caminar a la Plaza de la Ciudad Vieja: Reloj Astronómico y mercado de Navidad.', 'Probar el trdelník y un chocolate caliente en el mercado.'] },
  { day: 9, date: 'Sáb 2 ene · Praga', title: 'Praga', text: 'Día en Praga.', plan: ['Castillo de Praga: Catedral de San Vito y el Callejón del Oro.', 'Cambio de guardia en la entrada del castillo al mediodía.', 'Bajar caminando por Malá Strana, cruzar el Puente de Carlos y subir en funicular al mirador de Petřín.', 'Cena checa: goulash o svíčková.'] },
  { day: 10, date: 'Dom 3 ene · Praga → Madrid', title: 'Último día en Praga', text: 'Mañana en Praga y vuelo en la tarde a Madrid.', plan: ['Puente de Carlos muy temprano, casi vacío, para las fotos.', 'Último paseo por el mercado de Navidad y compras de recuerdos.', 'En la tarde, al aeropuerto para el vuelo a Madrid.'] },
  { day: 11, date: 'Lun 4 ene · Madrid', title: 'Madrid', text: 'Primer día completo en Madrid.', plan: ['Parque del Retiro: botes en el lago y el Palacio de Cristal.', 'Puerta de Alcalá y la Plaza de Cibeles.', 'Tarde: Puerta del Sol, el oso y el madroño, y la Plaza Mayor.', 'Chocolate con churros en San Ginés.'] },
  { day: 12, date: 'Mar 5 ene · Madrid', title: 'Cabalgata de Reyes', text: 'Día en Madrid y, por la tarde, la Cabalgata de Reyes.', plan: ['Mañana: Palacio Real y la Catedral de la Almudena.', 'Mediodía: Mercado de San Miguel para comer de todo un poco.', 'Tarde: Cabalgata de Reyes; llegar temprano para encontrar buen lugar para los niños.'] },
  { day: 13, date: 'Mié 6 ene · Madrid', title: 'Día de Reyes', text: 'Día de Reyes en Madrid, con roscón. Es feriado y muchas tiendas cierran.', plan: ['Desayuno con roscón de Reyes.', 'Tour del estadio Santiago Bernabéu.', 'Tarde: Museo del Prado (revisar horario del feriado) o Templo de Debod al atardecer.', 'Muchas tiendas cierran: dejar las compras para el 4 o el 5.', 'En la noche, hacer las maletas.'] },
  { day: 14, date: 'Jue 7 ene · Madrid → Guatemala', title: 'De vuelta a casa', text: 'Regresamos desde Madrid (Christofer ya volvió el 1 de enero): vuelo IB221 desde la T4S a las 11:50, directo a Guatemala. Llegada a las 16:45.', plan: ['Salir del hotel hacia las 8:00 rumbo a la T4S (metro o taxi).', 'Estar en el aeropuerto unas 3 horas antes del vuelo de las 11:50.', '¡Llegada a Guatemala a las 16:45!'] }
];

const stays = [
  { from: '2026-12-22', to: '2026-12-26', place: 'Londres', city: 'Londres · Christofer y Fabián', dates: '22 al 26 dic', nights: '4 noches', name: 'London Marriott Hotel Kensington', addr: '147c Cromwell Road, Kensington y Chelsea, Londres SW5 0TH', tel: '+44 20 7973 1000', hours: 'Entrada desde las 15:00 · salida antes de las 12:00',
    q: 'London Marriott Hotel Kensington, 147c Cromwell Road, London SW5 0TH', taxi: { phrase: 'Hello, please take me to this address. Thank you.', lines: ['London Marriott Hotel Kensington', '147c Cromwell Road', 'London SW5 0TH'] } },
  { from: '2026-12-26', to: '2026-12-29', place: 'Disneyland Paris', city: 'Disneyland Paris', dates: '26 al 29 dic', nights: '3 noches', name: 'Les Villages Nature Paris', addr: 'Paquete hotel + entradas · 1 habitación para 6 (4 adultos y 2 niños) · Reserva n.º 37265270', hours: 'Entradas: 3 días, 2 parques (Disneyland Park y Disney Adventure World)',
    q: 'Villages Nature Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['Center Parcs Villages Nature Paris', 'Route de Villeneuve', '77700 Bailly-Romainvilliers'] } },
  { from: '2026-12-29', to: '2026-12-31', place: 'París', city: 'Centro de París', dates: '29 al 31 dic', nights: '2 noches', name: 'Apartments Du Louvre - Le Marais', addr: '4 Rue Etienne Marcel, 2º distrito, 75002 París', tel: '+33 1 88 40 13 85', hours: 'Entrada de 15:00 a 18:00 · salida antes de las 10:00',
    q: '4 Rue Étienne Marcel, 75002 Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['Apartments du Louvre – Le Marais', '4 rue Étienne Marcel', '75002 Paris'] } },
  { from: '2026-12-31', to: '2027-01-01', place: 'París', city: 'París · Año Nuevo', dates: '31 dic al 1 ene', nights: '1 noche', name: 'Champs Elysée Arc de Triomphe 2 Bedroom Apartment', addr: '5 Rue de Courcelles, 8º distrito, 75008 París', hours: 'Entrada de 15:00 a 22:00 · salida antes de las 11:00',
    q: '5 Rue de Courcelles, 75008 Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['5 rue de Courcelles', '75008 Paris', '(près des Champs-Élysées)'] } },
  { from: '2027-01-01', to: '2027-01-03', place: 'Praga', city: 'Praga', dates: '31 dic al 3 ene', nights: 'llegamos el 1 ene', name: 'Mamaison Residence Downtown Prague', addr: 'Na Rybníčku 5, 120 00 Praga', tel: '+420 221 022 102', hours: 'Entrada desde las 15:00 · salida antes de las 12:00',
    q: 'Mamaison Residence Downtown Prague, Na Rybníčku 5, Praha', taxi: { phrase: 'Dobrý den, prosím, odvezte nás na tuto adresu. Děkujeme.', lines: ['Mamaison Residence Downtown Prague', 'Na Rybníčku 1329/5', '120 00 Praha 2'] } },
  { from: '2027-01-03', to: '2027-01-07', place: 'Madrid', city: 'Madrid', dates: '3 al 7 ene', nights: '4 noches · regreso a casa', pending: 'Hotel por reservar' }
];

const recs = [
  {
    photo: 'assets/foto-londres.jpg',
    place: 'Londres', who: 'Christofer y Fabián · 22 al 26 dic',
    xmas: [
      '<b>Winter Wonderland en Hyde Park:</b> la villa navideña más grande de Londres, con juegos mecánicos, pista de hielo, circo, mercado y comida. Abre todos los días hasta el 3 de enero, menos el 25. Comprar entrada en línea.',
      '<b>Southbank Centre Winter Market:</b> casitas de madera junto al Támesis, al lado del London Eye, con comida y vino caliente. Queda perfecto después de Westminster el 23.',
      '<b>Leicester Square y Covent Garden:</b> mercadito navideño en Leicester Square y el árbol gigante con decoración en Covent Garden; ideales en la noche del 24.',
      '<b>Villancicos en Trafalgar Square:</b> en las tardes antes de Navidad cantan villancicos bajo el árbol que regala Noruega cada año.',
      '<b>Nochebuena (24):</b> servicio de villancicos o misa de medianoche en la Abadía de Westminster o en St Paul’s. La entrada es gratis pero se hace fila: lleguen con mucho tiempo.',
      '<b>Navidad (25):</b> todo cerrado y sin transporte. A las 15:00 se ve el mensaje del Rey en la tele, como los británicos, y en la tarde un paseo por Hyde Park (Winter Wonderland cierra ese día).',
      '<b>Boxing Day (26):</b> empiezan las grandes rebajas en Oxford Street y Harrods; ese mismo día viajan a París.'
    ],
    items: [
      '<b>Westminster:</b> Big Ben, el Parlamento y la Abadía de Westminster; cruzar el puente para ver el London Eye y, si quieren, subirse.',
      '<b>Buckingham:</b> cambio de guardia (ver el horario en la web de la Guardia Real) y caminar por St James’s Park hasta Trafalgar Square.',
      '<b>Torre de Londres:</b> las Joyas de la Corona y los Beefeaters; después cruzar el Tower Bridge y bajar a su mirador de piso de vidrio.',
      '<b>Museos gratis:</b> British Museum (la Piedra Rosetta), National Gallery en Trafalgar y el Museo de Historia Natural con la pista de hielo navideña.',
      '<b>Luces de Navidad:</b> Regent Street, Oxford Street, Carnaby Street y Covent Garden con su árbol gigante y mercado.',
      '<b>Camden Market:</b> puestos de comida de todo el mundo y tiendas alternativas; ideal para almorzar.',
      '<b>Notting Hill y Portobello Road:</b> casas de colores y el mercado (los sábados está completo).',
      '<b>Soho y Chinatown:</b> para cenar y salir en la noche; Leicester Square está al lado.',
      '<b>Harry Potter:</b> andén 9¾ en la estación de King’s Cross (gratis) o el tour de los estudios Warner Bros (reservar con mucha anticipación).',
      '<b>Fútbol:</b> tour del estadio de Chelsea (Stamford Bridge), Arsenal (Emirates) o Tottenham; el Boxing Day (26 dic) hay partidos de Premier League.',
      '<b>Qué comer:</b> fish & chips en un pub, un Sunday roast, el afternoon tea y el desayuno inglés completo.',
      '<b>Vistas:</b> Sky Garden (gratis, reservar en línea) o The Shard para ver toda la ciudad.'
    ],
    hotel: 'London Marriott Kensington · Cromwell Road',
    nearby: [
      '<b>Metro:</b> las estaciones Gloucester Road (líneas Piccadilly, District y Circle) y Earl’s Court están a 5 minutos caminando.',
      '<b>Desde Heathrow el 22:</b> la línea Piccadilly va directo de la T5 a Gloucester Road en unos 45 minutos, sin cambios. Mucho más barato que un taxi.',
      '<b>Caminando (10–12 min):</b> los tres museos gratis de South Kensington: Historia Natural (con la pista de hielo navideña), Ciencia y el V&A, todos sobre Cromwell Road.',
      '<b>Caminando (15–20 min):</b> Hyde Park y Kensington Gardens, el Palacio de Kensington y el Royal Albert Hall. Harrods está a 20 minutos o a una parada de metro (Knightsbridge).',
      '<b>Al centro:</b> la Piccadilly llega directo a Piccadilly Circus, Leicester Square y Covent Garden en 15 minutos; la District va a Westminster (Big Ben) en 10.',
      '<b>Día de Navidad sin metro:</b> todo lo de arriba (museos cerrados, pero parques y palacio sí) se hace caminando desde el hotel.',
      '<b>Al Eurostar el 26:</b> la Piccadilly va directo a King’s Cross St Pancras en unos 25 minutos. Lleguen a la estación al menos 1 hora antes por el control de pasaportes.'
    ],
    tip: 'El 25 de diciembre no hay metro, trenes ni autobuses en Londres y casi todo cierra, incluidos museos y restaurantes: reserven la cena de Navidad con tiempo y planeen ese día caminando cerca del hotel. El 26 (Boxing Day) hay transporte limitado y es día de rebajas en las tiendas. Compren una tarjeta Oyster o paguen con tarjeta sin contacto en el metro.'
  },
  {
    photo: 'assets/foto-disney.jpg',
    place: 'Disneyland Paris', who: 'Todos · 26 al 29 dic',
    xmas: [
      '<b>Navidad Encantada de Disney:</b> la temporada navideña dura hasta el 6 de enero, así que nos toca completa: Main Street decorada, el árbol gigante en Town Square y el castillo iluminado.',
      '<b>Desfile de Navidad de Mickey:</b> pasa por Main Street en la tarde, con los personajes vestidos de Navidad. Revisen la hora en la app y busquen lugar con tiempo.',
      '<b>Ojo con Santa:</b> Santa Claus está en el parque solo hasta el 25 de diciembre, porque sale a repartir regalos. Cuando lleguemos ya no estará, pero sí los personajes con ropa navideña.',
      '<b>World of Frozen (Arendelle):</b> este año celebra la Navidad por primera vez, con decoración y fiesta propia. Ideal para los niños.',
      '<b>Disney Village en la noche:</b> luces, música y tiendas navideñas junto al lago, buen plan para cenar después de los fuegos.'
    ],
    items: [
      '<b>Fantasyland (lo mejor para los niños):</b> Peter Pan’s Flight, Dumbo, It’s a Small World, el Carrusel de Lancelot y el laberinto de Alicia.',
      '<b>Castillo de la Bella Durmiente:</b> subir al castillo y bajar a la cueva del dragón que está debajo.',
      '<b>Adventureland:</b> Piratas del Caribe, la isla de Peter Pan con la casa del árbol de los Robinson y Indiana Jones (para los más grandes).',
      '<b>Frontierland:</b> Big Thunder Mountain, la mejor montaña rusa familiar, y la casa embrujada Phantom Manor.',
      '<b>Discoveryland:</b> Buzz Lightyear Laser Blast (compiten por puntos), Star Wars Hyperspace Mountain y Autopia para que los niños manejen.',
      '<b>Disney Adventure World (antes Walt Disney Studios):</b> el segundo parque cambió de nombre en 2026 y creció. Tiene World of Frozen, con el pueblo de Arendelle, el lago Adventure Bay, Ratatouille, Avengers Assemble: Flight Force, Spider-Man W.E.B. Adventure y Toy Story Playland.',
      '<b>Shows:</b> el desfile de Navidad en Main Street en la tarde y los fuegos artificiales frente al castillo en la noche; buscar lugar 30–45 min antes.',
      '<b>Personajes:</b> Meet Mickey Mouse en Fantasyland y las princesas en Princess Pavilion; ver horarios en la app.',
      '<b>Comidas:</b> una comida con personajes (Auberge de Cendrillon o Plaza Gardens) reservada con anticipación; para algo rápido, Disney Village.',
      '<b>Disney Village:</b> en la noche, cenar, ver tiendas y el lago.',
      '<b>Nuestro hotel, Les Villages Nature Paris:</b> queda a unos 15 minutos en carro de los parques, no dentro de Disney. Hay autobús gratis del hotel a los parques; revisen los horarios para llegar a la apertura.',
      '<b>Aqualagon:</b> el parque acuático bajo techo del hotel, con agua caliente e incluido en la estadía. Ideal para la tarde del 26 al llegar del vuelo, o en la noche después de los parques. Lleven trajes de baño.'
    ],
    hotel: 'Les Villages Nature Paris · Bailly-Romainvilliers',
    nearby: [
      '<b>Desde CDG el 26:</b> lo más rápido es el tren TGV de la terminal 2 a Marne-la-Vallée Chessy (10 minutos, hay que comprar boleto) y de ahí taxi o el autobús del hotel; también está el Magical Shuttle, un bus directo de unos 45 minutos.',
      '<b>A los parques:</b> autobús gratis del hotel, unos 20 minutos. Revisen la primera salida de la mañana para estar en la puerta a la apertura.',
      '<b>Las casitas tienen cocina:</b> hay supermercado en el complejo; comprar desayuno y meriendas ahorra bastante con 6 personas.',
      '<b>Cerca:</b> el outlet La Vallée Village y el centro comercial Val d’Europe, a 10 minutos en carro, por si necesitan algo.',
      '<b>Al centro de París el 29:</b> desde la estación Marne-la-Vallée Chessy el RER A va directo a Châtelet–Les Halles en 40 minutos, y de ahí el apartamento está a 5 minutos a pie.'
    ],
    tip: 'Son de las fechas más llenas del año: lleguen a la apertura y hagan primero lo más popular, usen la app de Disneyland Paris para ver tiempos de espera y reservar comidas, y consideren Premier Access para Peter Pan, Ratatouille y Big Thunder. Hace frío: gorro, guantes y capas de ropa para los niños.'
  },
  {
    photo: 'assets/foto-paris.jpg',
    place: 'París', who: 'Todos · 29 dic al 1 ene · Año Nuevo',
    xmas: [
      '<b>Mercado de Navidad de las Tullerías (La Magie de Noël):</b> la villa navideña más grande de París, entre el Louvre y la Concordia. Abre hasta el 3 de enero, más o menos de 11:00 a 23:30. Entrada gratis; los juegos (rueda de la fortuna, carruseles) se pagan aparte. Queda a 10 minutos del apartamento del Louvre.',
      '<b>Luces de los Campos Elíseos:</b> los árboles de toda la avenida iluminados hasta principios de enero; el mejor paseo es al anochecer del 31, antes de los fuegos.',
      '<b>Vitrinas animadas:</b> las de las Galerías Lafayette y las de Printemps, una al lado de la otra en el Boulevard Haussmann. A los niños les encantan.',
      '<b>Jardin d’Acclimatation:</b> parque de juegos para niños en el Bois de Boulogne; la línea 1 del metro llega a Les Sablons. Buena opción para la mañana del 31 desde los Campos Elíseos (revisar horario).',
      '<b>Año Nuevo (31):</b> luces proyectadas en el Arco del Triunfo y fuegos a medianoche. Reserven la cena con tiempo: esa noche muchos restaurantes solo tienen menú especial.',
      '<b>1 de enero:</b> museos, tiendas y la mayoría de los restaurantes cierran. Es día de descanso y de viajar a Praga.'
    ],
    items: [
      '<b>Torre Eiffel:</b> subir con boletos comprados en línea (se agotan); en la noche ver el centelleo de luces cada hora en punto desde Trocadero.',
      '<b>Louvre:</b> la Mona Lisa, la Venus de Milo y las antigüedades egipcias; entrada con horario reservada. Cierra los martes, así que el 30.',
      '<b>Jardín de las Tullerías:</b> entre el Louvre y la Plaza de la Concordia; en estas fechas tiene el mercado de Navidad (ver arriba).',
      '<b>Île de la Cité:</b> Notre-Dame, ya reabierta (entrada gratis, mejor con reserva), y los vitrales de la Sainte-Chapelle.',
      '<b>Barco por el Sena:</b> Bateaux Mouches o Vedettes du Pont Neuf, mejor al atardecer o de noche con la ciudad iluminada.',
      '<b>Año Nuevo en los Campos Elíseos:</b> la noche del 31 hay espectáculo de luces proyectadas en el Arco del Triunfo y fuegos artificiales a medianoche. Es gratis pero se llena muchísimo; con los niños, lleguen temprano y quédense en una orilla, cerca de la salida hacia el apartamento.',
      '<b>Campos Elíseos y Arco del Triunfo:</b> caminar con las luces de Navidad y subir al arco para ver la avenida y la Torre Eiffel.',
      '<b>Montmartre:</b> la basílica del Sacré-Cœur con vista a todo París, la Plaza del Tertre con los pintores y el funicular.',
      '<b>Galerías Lafayette:</b> el árbol de Navidad bajo la cúpula, las vitrinas animadas y la terraza gratis con vista.',
      '<b>Para los niños:</b> el Jardín de Luxemburgo con sus juegos y barquitos, o la Ciudad de las Ciencias.',
      '<b>Qué comer:</b> crepes en la calle, croissants de panadería, chocolate caliente en Angelina y macarons de Ladurée.'
    ],
    hotel: 'Apartments du Louvre Le Marais · Rue Étienne Marcel, 2º distrito',
    nearby: [
      '<b>Ubicación de lujo:</b> están en pleno centro, junto a Les Halles, entre el Louvre y el Marais. Casi todo lo importante queda caminando.',
      '<b>Caminando:</b> Centro Pompidou (5 min), Louvre y Tullerías (10 min), el Marais y la Plaza de los Vosgos (10 min), Notre-Dame y la Sainte-Chapelle (12 min), Pont Neuf y el Sena (8 min).',
      '<b>Rue Montorgueil:</b> a 2 minutos, la calle de mercado más rica de París: panaderías, quesos, crepes y la pastelería Stohrer, la más antigua de la ciudad. Perfecta para el desayuno.',
      '<b>Metro:</b> Châtelet–Les Halles es la estación más conectada de París. Línea 1 a los Campos Elíseos y el Arco del Triunfo; línea 4 a Montmartre; RER C desde Saint-Michel a la Torre Eiffel.',
      '<b>Galerías Lafayette:</b> 20 minutos caminando por la Ópera, o línea 7 (metro Chaussée d’Antin).',
      '<b>Al apartamento de los Campos Elíseos el 31:</b> con 6 personas y maletas, lo más cómodo es un taxi o van (unos 15–20 minutos). En metro, la línea 1 va de Châtelet a Franklin D. Roosevelt y de ahí son unos 10 minutos a pie.'
    ],
    hotel2: 'Champs Elysée Arc de Triomphe Apartment · 5 Rue de Courcelles, 8º distrito (31 dic)',
    nearby2: [
      '<b>Ubicación:</b> a pocas cuadras de los Campos Elíseos, perfecto para Año Nuevo: después de los fuegos se regresa caminando.',
      '<b>Caminando:</b> los Campos Elíseos (unos 10 min), el Arco del Triunfo (unos 20 min) y el Parque Monceau, con juegos para los niños (unos 10 min, subiendo por la misma Rue de Courcelles).',
      '<b>Metro:</b> Saint-Philippe-du-Roule (línea 9) y Miromesnil (líneas 9 y 13) quedan a pocos minutos. La noche del 31 cierran algunas estaciones cerca de los Campos Elíseos.',
      '<b>Galerías Lafayette:</b> unos 20 minutos caminando por el Boulevard Haussmann, por si quieren ir el 31 en la mañana.',
      '<b>A CDG el 1 de enero:</b> con 5 personas y maletas, un taxi o van (unos 55–65 € tarifa fija, 45 minutos). Salida del apartamento antes de las 11:00. Christofer sale aparte, hacia las 4:00: reserven su taxi con anticipación, porque en la madrugada de Año Nuevo casi no hay.'
    ],
    tip: 'El metro es la forma más rápida de moverse; compren boletos en las máquinas o usen la app de RATP. Cuidado con los carteristas en el metro, en la Torre Eiffel y en Montmartre. Muchos museos son gratis para menores de 18. El 1 de enero casi todos los museos y muchas tiendas cierran.'
  },
  {
    photo: 'assets/foto-praga.jpg',
    place: 'Praga', who: 'Todos menos Christofer · 1 al 3 ene',
    xmas: [
      '<b>Mercado de la Plaza de la Ciudad Vieja:</b> el más bonito de Europa para muchos, con el árbol gigante, el belén y las casitas de madera. Sigue abierto hasta el 6 de enero, así que nos toca.',
      '<b>Mercado de la Plaza de Wenceslao:</b> también hasta el 6 de enero, de 10:00 a 22:00. Más comida y menos gente que en la Ciudad Vieja.',
      '<b>Mariánské náměstí:</b> otro mercadito pequeño, al lado de la Ciudad Vieja, abierto hasta el 6 de enero.',
      '<b>Ojo:</b> los mercados más pequeños, como el de Náměstí Míru cerca del hotel, cierran antes de Navidad. Vayan directo a los del centro.',
      '<b>Qué probar en los mercados:</b> trdelník (el rollo de canela), salchichas, chocolate caliente o ponche sin alcohol para los niños y vino caliente (svařák) para los grandes.',
      '<b>Concierto navideño:</b> en la iglesia de San Nicolás de Malá Strana hay conciertos de música clásica casi todos los días; buena opción para la tarde del 2 después del castillo.'
    ],
    items: [
      '<b>Plaza de la Ciudad Vieja:</b> el Reloj Astronómico (show cada hora en punto), la iglesia de Týn y el mercado de Navidad con su árbol gigante.',
      '<b>Puente de Carlos:</b> el puente de las estatuas; ir muy temprano para las fotos sin gente y tocar la estatua de San Juan Nepomuceno para la suerte.',
      '<b>Castillo de Praga:</b> la Catedral de San Vito, el Antiguo Palacio Real y el Callejón del Oro, con casitas de colores que les encantan a los niños.',
      '<b>Cambio de guardia:</b> en la entrada del castillo cada hora, y el más vistoso al mediodía con fanfarria.',
      '<b>Malá Strana:</b> el barrio debajo del castillo, con la iglesia de San Nicolás y el muro de John Lennon.',
      '<b>Colina de Petřín:</b> subir en funicular, la torre mirador (como una mini Torre Eiffel) y el laberinto de espejos, ideal para los niños.',
      '<b>Plaza de Wenceslao:</b> la avenida principal, con otro mercado de Navidad y el Museo Nacional.',
      '<b>Barrio Judío (Josefov):</b> sinagogas y el antiguo cementerio judío.',
      '<b>Para los niños:</b> el Museo del Juguete en el castillo o el zoológico de Praga, de los mejores de Europa.',
      '<b>Qué comer:</b> trdelník, salchichas y vino caliente en los mercados, goulash en pan, svíčková (res en salsa con knedlíky) y el pastel medovník.'
    ],
    hotel: 'Mamaison Residence Downtown · Na Rybníčku, Ciudad Nueva',
    nearby: [
      '<b>Metro y tranvía:</b> la estación I. P. Pavlova (línea C) y la parada Karlovo náměstí están a 5 minutos. Compren boletos de 24 o 72 horas; sirven para metro, tranvía y bus.',
      '<b>Caminando:</b> Plaza de Wenceslao y su mercado de Navidad (10 min), Plaza de la Ciudad Vieja y el Reloj Astronómico (20 min), Puente de Carlos (25 min).',
      '<b>Al castillo:</b> el tranvía 22 desde Karlovo náměstí sube hasta la parada Pražský hrad; así se ahorran la cuesta y bajan caminando por Malá Strana.',
      '<b>Vyšehrad:</b> la fortaleza está a 15 minutos caminando al sur del hotel; un mirador alto y tranquilo sobre el río, con parque para los niños.',
      '<b>Para comer cerca:</b> la zona de Vinohrady, a 10 minutos, tiene muchos restaurantes y cafés buenos y menos turísticos que el centro.',
      '<b>Al aeropuerto el 3:</b> taxi o Uber, unos 30–40 minutos; con 5 personas y maletas, pidan una van. Dejen las maletas en el hotel por la mañana y paseen hasta la hora de salir.'
    ],
    tip: 'La moneda es la corona checa, no el euro: paguen con tarjeta o cambien en casas de cambio confiables, nunca en la calle. El 1 de enero, cuando llegamos, muchos lugares abren tarde o cierran, pero los mercados de Navidad siguen abiertos. Hace mucho frío: ropa térmica.'
  },
  {
    photo: 'assets/foto-madrid.jpg',
    place: 'Madrid', who: 'Todos menos Christofer · 3 al 7 ene',
    xmas: [
      '<b>Ojo:</b> el mercado de Navidad de la Plaza Mayor cierra el 31 de diciembre; cuando lleguemos ya no estará.',
      '<b>Belenes:</b> en Madrid lo típico son los nacimientos. El de la Real Casa de Correos en la Puerta del Sol, el de CentroCentro en Cibeles y el napolitano del Palacio Real. Son gratis; a veces hay fila.',
      '<b>Cortylandia:</b> la fachada animada de El Corte Inglés de la calle Preciados, junto a Sol, con muñecos que se mueven y canciones varias veces al día. Les va a encantar a los niños (revisar horario).',
      '<b>Naviluz:</b> un bus descubierto que recorre las luces de Navidad en la noche y sale de la Plaza de Colón. Cuesta unos 12–16 € por persona; revisen si sigue funcionando en enero.',
      '<b>Luces de Navidad:</b> siguen hasta el 6 de enero en la Gran Vía, Sol, la calle Alcalá y Cibeles, con el árbol gigante de la Puerta del Sol.',
      '<b>Carta a los Reyes:</b> antes del 5 de enero, los niños le pueden entregar su carta al Cartero Real de los Reyes Magos (revisar dónde está este año).',
      '<b>Reyes (5 y 6):</b> la Cabalgata en la tarde del 5 y el roscón el 6, el día que los niños españoles abren sus regalos.'
    ],
    items: [
      '<b>Cabalgata de Reyes (5 ene, en la tarde):</b> el gran desfile de los Reyes Magos por la Castellana y Cibeles, con carrozas y dulces para los niños. Lleguen temprano.',
      '<b>Roscón de Reyes (6 ene):</b> desayunarlo como los españoles; el que encuentra la figurita tiene suerte.',
      '<b>Parque del Retiro:</b> botes en el lago, el Palacio de Cristal y los titiriteros y artistas callejeros.',
      '<b>Puerta del Sol y Plaza Mayor:</b> el kilómetro cero, el oso y el madroño, y la plaza con sus arcos.',
      '<b>Palacio Real:</b> uno de los palacios más grandes de Europa, con la Catedral de la Almudena al lado y los jardines de Sabatini.',
      '<b>Estadio Santiago Bernabéu:</b> el tour por el museo, los vestidores y la cancha del Real Madrid; reservar en línea.',
      '<b>Museo del Prado:</b> Velázquez, Goya y El Bosco; con los niños, una visita corta a las obras principales.',
      '<b>Gran Vía:</b> la avenida de los edificios bonitos y las tiendas, con luces de Navidad.',
      '<b>Templo de Debod:</b> un templo egipcio de verdad, con el mejor atardecer de Madrid.',
      '<b>Para los niños:</b> el Parque Warner, el Zoo Aquarium o el Museo del Ferrocarril.',
      '<b>Qué comer:</b> chocolate con churros en San Ginés, bocadillo de calamares en la Plaza Mayor, tapas en el Mercado de San Miguel y jamón ibérico.'
    ],
    hotel: 'Hotel por reservar',
    nearby: [
      'Cuando reserven el hotel, mándenme la dirección y les armo esta parte: qué queda caminando, qué metro tomar y cómo ir a la T4 el 7 en la mañana.',
      '<b>Sugerencia para elegir zona:</b> entre Sol, Gran Vía, Ópera y el Retiro todo queda a pie, y desde Nuevos Ministerios o Sol hay tren directo a la T4 (Cercanías C-1, unos 25 minutos).'
    ],
    tip: 'El 6 de enero es feriado y muchas tiendas cierran: hagan las compras el 4 o el 5. Los españoles cenan tarde, muchos restaurantes abren para cenar a las 20:30 o 21:00. El 7 el vuelo sale a las 11:50 de la T4S: estén en el aeropuerto unas 3 horas antes.'
  }
];

// ---------- Fechas del viaje y modo "Hoy" ----------
const TRIP_FIRST = '2026-12-21';
const TRIP_LAST = '2027-01-07';
const dayPlace = { '★': 'Londres', 2: 'Disneyland Paris', 3: 'Disneyland Paris', 4: 'Disneyland Paris', 5: 'París', 6: 'París', 7: 'París', 8: 'Praga', 9: 'Praga', 10: 'Praga', 11: 'Madrid', 12: 'Madrid', 13: 'Madrid', 14: 'Madrid' };

function isoOf(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// El día 1 es el 25 de diciembre de 2026.
function dayIso(day) {
  return isoOf(new Date(2026, 11, 25 + (day - 1)));
}

// Para probar cómo se verá un día del viaje: agregar ?hoy=2026-12-30 al enlace.
function todayIso() {
  const q = new URLSearchParams(window.location.search).get('hoy');
  return q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : isoOf(new Date());
}

const slug = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');

// ---------- Guardado en este celular ----------
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (err) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* sin espacio o modo privado */ }
  }
};

// ---------- Listas con casillas ----------
// done: true = ya está hecho para todos (se cambia aquí en el código).
const pendientes = [
  { id: 'p-eta', title: 'Permiso ETA del Reino Unido para Christofer y Fabián', text: 'Con pasaporte guatemalteco se necesita un permiso electrónico (ETA) para entrar al Reino Unido. Se pide en la app «UK ETA» o en gov.uk, antes de volar el 21.', href: 'https://www.gov.uk/eta', link: 'Pedir el ETA' },
  { id: 'p-eurostar', title: 'Boletos Londres → París de Christofer y Fabián', text: 'Tren Eurostar del sábado 26 de diciembre, desde St Pancras.', href: 'https://www.eurostar.com', link: 'Eurostar' },
  { id: 'p-taxi-christofer', title: 'Reservar el taxi de Christofer al aeropuerto', text: 'Para el 1 de enero a las 4:00, del apartamento de los Campos Elíseos a CDG. Su vuelo sale a las 06:50.' },
  { id: 'p-cdg-prg', title: 'Vuelo París CDG → Praga', text: 'Viernes 1 de enero, después de las 11:00 · 5 boletos (3 adultos y 2 niños); Christofer ya no va.' },
  { id: 'p-prg-mad', title: 'Vuelo Praga → Madrid', text: 'Domingo 3 de enero en la tarde · 5 boletos (3 adultos y 2 niños).' },
  { id: 'p-madrid', title: 'Hotel de Madrid', text: 'Del 3 al 7 de enero, 4 noches, para 5 (3 adultos y 2 niños). Entre Sol, Gran Vía, Ópera y el Retiro todo queda a pie.' },
  { id: 'p-mamaison', title: 'Avisar al Mamaison de Praga que llegamos el 1 de enero', text: 'La reserva empieza el 31: que no la cancelen por no llegar esa noche. Avisar también que seremos 5 y no 6.', href: 'tel:+420221022102', link: 'Llamar al hotel' }
];

const entradas = [
  { group: 'Londres · Christofer y Fabián', items: [
    { id: 'e-wonderland', title: 'Winter Wonderland (Hyde Park)', text: 'Entrada con horario. Cierra el 25.', href: 'https://hydeparkwinterwonderland.com', link: 'Comprar' },
    { id: 'e-skygarden', title: 'Sky Garden', text: 'Gratis, pero solo con reserva.', href: 'https://skygarden.london', link: 'Reservar' },
    { id: 'e-tower', title: 'Torre de Londres', text: 'Para el 24 de diciembre.', href: 'https://www.hrp.org.uk/tower-of-london/', link: 'Comprar' },
    { id: 'e-xmas-dinner', title: 'Cena de Navidad del 25', text: 'Casi todo cierra: reservar en el hotel o en un restaurante cercano.' }
  ] },
  { group: 'Disneyland Paris', items: [
    { id: 'e-disney-food', title: 'Comida con personajes y restaurantes', text: 'Se reservan en la app de Disneyland Paris; en estas fechas se llenan.' }
  ] },
  { group: 'París', items: [
    { id: 'e-eiffel', title: 'Torre Eiffel', text: 'Martes 29 al atardecer. Se agotan con semanas de anticipación.', href: 'https://www.toureiffel.paris', link: 'Comprar' },
    { id: 'e-louvre', title: 'Museo del Louvre', text: 'Miércoles 30 en la mañana, entrada con horario. Menores de 18 gratis, pero también reservan.', href: 'https://www.louvre.fr', link: 'Comprar' },
    { id: 'e-notredame', title: 'Notre-Dame', text: 'Gratis; con reserva se evita la fila.', href: 'https://www.notredamedeparis.fr', link: 'Reservar' },
    { id: 'e-chapelle', title: 'Sainte-Chapelle', text: 'Miércoles 30, junto con Notre-Dame.', href: 'https://www.sainte-chapelle.fr', link: 'Comprar' },
    { id: 'e-sena', title: 'Barco por el Sena', text: 'Miércoles 30 en la noche.', href: 'https://www.vedettesdupontneuf.com', link: 'Comprar' },
    { id: 'e-nye-dinner', title: 'Cena del 31 de diciembre', text: 'Temprano y cerca del apartamento de los Campos Elíseos; esa noche casi todo es menú especial.' }
  ] },
  { group: 'Praga', items: [
    { id: 'e-castillo', title: 'Castillo de Praga', text: 'Sábado 2 de enero. Se puede comprar ahí mismo, pero en línea se ahorra la fila.', href: 'https://www.hrad.cz', link: 'Comprar' }
  ] },
  { group: 'Madrid', items: [
    { id: 'e-bernabeu', title: 'Tour del Bernabéu', text: 'Miércoles 6 de enero.', href: 'https://www.realmadrid.com/tour-bernabeu', link: 'Comprar' },
    { id: 'e-palacio', title: 'Palacio Real', text: 'Martes 5 de enero en la mañana.', href: 'https://www.patrimonionacional.es', link: 'Comprar' },
    { id: 'e-prado', title: 'Museo del Prado', text: 'Miércoles 6 en la tarde; revisar el horario del feriado.', href: 'https://www.museodelprado.es', link: 'Comprar' }
  ] }
];

const clima = [
  { place: 'Londres', temp: '3° a 8 °C', text: 'Lluvia frecuente y viento. Oscurece antes de las 16:00.' },
  { place: 'Disney y París', temp: '2° a 7 °C', text: 'Frío húmedo y llovizna; en Disney se pasa muchas horas afuera. Oscurece a las 17:00.' },
  { place: 'Praga', temp: '−3° a 2 °C', text: 'El lugar más frío del viaje, puede nevar. Oscurece a las 16:10.' },
  { place: 'Madrid', temp: '1° a 10 °C', text: 'Seco y con sol, pero helado en la mañana y en la noche. Oscurece a las 18:00.' }
];

const equipaje = [
  { id: 'q-pasaportes', title: 'Pasaportes de los 6', text: 'Vigentes al menos hasta abril de 2027, y una foto de cada uno en el celular.' },
  { id: 'q-abrigo', title: 'Abrigo grueso e impermeable', text: 'Llévenlo puesto en el avión, igual que las botas: no ocupa maleta.' },
  { id: 'q-termica', title: 'Ropa térmica', text: 'Camisa y pantalón térmicos para Praga y para las noches de Disney.' },
  { id: 'q-gorro', title: 'Gorro, guantes y bufanda', text: 'Para todos, sobre todo los niños.' },
  { id: 'q-zapatos', title: 'Zapatos cómodos e impermeables', text: 'Se camina mucho y llueve; calcetines gruesos.' },
  { id: 'q-bano', title: 'Trajes de baño', text: 'Para el Aqualagon del hotel de Disney.' },
  { id: 'q-adaptador', title: 'Adaptadores de enchufe', text: 'Europa usa clavija redonda de 2 patas (tipo C) y 230 V. Londres usa otra, de 3 patas (tipo G). Los cargadores de celular sirven; las secadoras de pelo de Guatemala no.' },
  { id: 'q-bateria', title: 'Batería portátil y cables', text: 'La batería va siempre en el equipaje de mano.' },
  { id: 'q-liquidos', title: 'Líquidos de menos de 100 ml', text: 'En una bolsa transparente; todo va en cabina.' },
  { id: 'q-medicinas', title: 'Medicinas', text: 'Las de siempre, algo para fiebre, gripe y estómago, y las recetas.' },
  { id: 'q-tarjetas', title: 'Tarjetas y efectivo', text: 'Avisar al banco del viaje. Algo de euros; en Praga se usan coronas y en Londres libras.' },
  { id: 'q-paraguas', title: 'Paraguas pequeño y mochila para el día', text: '' },
  { id: 'q-apps', title: 'Apps descargadas', text: 'Disneyland Paris, Iberia, Google Maps con los mapas sin conexión y esta app en la pantalla de inicio.' }
];

// Quetzales por cada unidad. Referencia de diciembre de 2026; se actualiza sola con internet.
const rateFallback = { GTQ: 1, EUR: 8.7, GBP: 10.1, CZK: 0.36 };
const currencies = [
  { code: 'EUR', name: 'Euros', sign: '€' },
  { code: 'GBP', name: 'Libras', sign: '£' },
  { code: 'CZK', name: 'Coronas checas', sign: 'Kč' },
  { code: 'GTQ', name: 'Quetzales', sign: 'Q' }
];

const ayuda = [
  { label: 'Emergencias en toda Europa', value: '112 · policía, ambulancia y bomberos. Gratis y desde cualquier celular. En Londres también sirve el 999.', href: 'tel:112', action: 'Llamar al 112' },
  { label: 'Embajada de Guatemala en Londres', value: '13A Fawcett Street, SW10 9HN.', href: 'tel:+442073513042', action: '+44 20 7351 3042' },
  { label: 'Embajada de Guatemala en París', value: '7 Avenue Niel, 75017. Confirmar la dirección por teléfono antes de ir.', href: 'tel:+33142277863', action: '+33 1 42 27 78 63' },
  { label: 'Embajada de Guatemala en Madrid', value: 'Llamar antes de ir: la dirección cambia según dónde se busque.', href: 'tel:+34913441417', action: '+34 913 441 417' },
  { label: 'En Praga', value: 'No aparece una embajada de Guatemala en Praga. En una emergencia, llamar al 112 y a la embajada de París o de Madrid.' },
  { label: 'Si se pierde un pasaporte', value: 'Poner la denuncia en la policía local y llamar a la embajada: ahí emiten un pase especial para regresar. Por eso sirve tener la foto del pasaporte en el celular.' },
  { label: 'Entrada a Europa (España, Francia y Praga)', value: 'Con pasaporte guatemalteco no se necesita visa para turismo. En Madrid, al llegar, toman foto y huellas (sistema EES): la conexión del 26 es corta, vayan directo al control de pasaportes. El permiso ETIAS todavía no se pide.' },
  { label: 'Entrada al Reino Unido', value: 'Con pasaporte guatemalteco, Christofer y Fabián necesitan el permiso electrónico ETA antes de volar. Dura 2 años.', href: 'https://www.gov.uk/eta', action: 'Pedir el ETA' },
  { label: 'Seguro de viaje', value: 'Mándenme el número de póliza y el teléfono de asistencia y los agrego aquí.' },
  { label: 'Tarjeta robada o perdida', value: 'Bloquearla de inmediato desde la app del banco y usar la de otro adulto.' }
];

// Mapas de cada lugar: hoteles (H) y lugares numerados.
// q = lo que se busca en Google Maps para la ruta (si no hay, se usa nombre + ciudad).
const maps = {
  'Londres': {
    city: 'London',
    label: 'Londres',
    hotels: [
      { name: 'London Marriott Hotel Kensington', lat: 51.4945, lng: -0.1915, q: 'London Marriott Hotel Kensington, 147c Cromwell Road, London SW5 0TH' }
    ],
    places: [
      { name: 'Big Ben y Parlamento', lat: 51.5007, lng: -0.1246, q: 'Big Ben, London' },
      { name: 'Abadía de Westminster', lat: 51.4993, lng: -0.1273, q: 'Westminster Abbey, London' },
      { name: 'London Eye', lat: 51.5033, lng: -0.1196 },
      { name: 'Southbank Centre Winter Market', lat: 51.5058, lng: -0.1166, q: 'Southbank Centre, London' },
      { name: 'Palacio de Buckingham', lat: 51.5014, lng: -0.1419, q: 'Buckingham Palace, London' },
      { name: 'Trafalgar Square y National Gallery', lat: 51.5080, lng: -0.1281, q: 'Trafalgar Square, London' },
      { name: 'Leicester Square', lat: 51.5103, lng: -0.1301 },
      { name: 'Covent Garden', lat: 51.5117, lng: -0.1240 },
      { name: 'Regent Street (luces de Navidad)', lat: 51.5115, lng: -0.1405, q: 'Regent Street, London' },
      { name: 'Winter Wonderland en Hyde Park', lat: 51.5070, lng: -0.1580, q: 'Hyde Park Winter Wonderland, London' },
      { name: 'Museo de Historia Natural (pista de hielo)', lat: 51.4967, lng: -0.1764, q: 'Natural History Museum, London' },
      { name: 'Palacio de Kensington', lat: 51.5058, lng: -0.1877, q: 'Kensington Palace, London' },
      { name: 'Harrods', lat: 51.4994, lng: -0.1632 },
      { name: 'British Museum', lat: 51.5194, lng: -0.1270 },
      { name: 'Catedral de St Paul’s', lat: 51.5138, lng: -0.0984, q: 'St Paul\'s Cathedral, London' },
      { name: 'Sky Garden', lat: 51.5112, lng: -0.0835 },
      { name: 'Torre de Londres', lat: 51.5081, lng: -0.0759, q: 'Tower of London' },
      { name: 'Tower Bridge', lat: 51.5055, lng: -0.0754 },
      { name: 'King’s Cross St Pancras (andén 9¾ y Eurostar)', lat: 51.5315, lng: -0.1250, q: 'St Pancras International, London' },
      { name: 'Camden Market', lat: 51.5415, lng: -0.1460 },
      { name: 'Notting Hill y Portobello Road', lat: 51.5155, lng: -0.2050, q: 'Portobello Road Market, London' },
      { name: 'Stamford Bridge (Chelsea)', lat: 51.4817, lng: -0.1910, q: 'Stamford Bridge, London' }
    ]
  },
  'Disneyland Paris': {
    city: 'Disneyland Paris',
    label: 'Disney',
    hotels: [
      { name: 'Les Villages Nature Paris', lat: 48.8290, lng: 2.8180, q: 'Villages Nature Paris' }
    ],
    places: [
      { name: 'Disneyland Park (entrada y castillo)', lat: 48.8708, lng: 2.7799, q: 'Disneyland Park, Chessy' },
      { name: 'Disney Adventure World (antes Walt Disney Studios)', lat: 48.8682, lng: 2.7805, q: 'Disney Adventure World, Chessy' },
      { name: 'Disney Village', lat: 48.8696, lng: 2.7845, q: 'Disney Village, Chessy' },
      { name: 'Estación Marne-la-Vallée Chessy (TGV y RER A)', lat: 48.8698, lng: 2.7826, q: 'Gare de Marne-la-Vallée Chessy' },
      { name: 'Val d’Europe (centro comercial)', lat: 48.8540, lng: 2.7760, q: 'Val d\'Europe, Serris' },
      { name: 'La Vallée Village (outlet)', lat: 48.8542, lng: 2.7830, q: 'La Vallée Village, Serris' }
    ]
  },
  'París': {
    city: 'Paris',
    label: 'París',
    hotels: [
      { name: 'Apartments du Louvre Le Marais (29–31 dic)', lat: 48.8636, lng: 2.3505, q: '4 Rue Étienne Marcel, 75002 Paris' },
      { name: 'Apartamento Campos Elíseos (31 dic)', lat: 48.8737, lng: 2.3100, q: '5 Rue de Courcelles, 75008 Paris' }
    ],
    places: [
      { name: 'Torre Eiffel', lat: 48.8584, lng: 2.2945, q: 'Tour Eiffel, Paris' },
      { name: 'Trocadero (vista de la torre)', lat: 48.8616, lng: 2.2893, q: 'Place du Trocadéro, Paris' },
      { name: 'Arco del Triunfo', lat: 48.8738, lng: 2.2950, q: 'Arc de Triomphe, Paris' },
      { name: 'Campos Elíseos', lat: 48.8698, lng: 2.3078, q: 'Champs-Élysées, Paris' },
      { name: 'Parque Monceau', lat: 48.8797, lng: 2.3091, q: 'Parc Monceau, Paris' },
      { name: 'Jardin d’Acclimatation', lat: 48.8786, lng: 2.2633, q: 'Jardin d\'Acclimatation, Paris' },
      { name: 'Galerías Lafayette y Printemps', lat: 48.8735, lng: 2.3300, q: 'Galeries Lafayette Haussmann, Paris' },
      { name: 'Mercado de Navidad de las Tullerías', lat: 48.8649, lng: 2.3245, q: 'Jardin des Tuileries, Paris' },
      { name: 'Angelina (chocolate caliente)', lat: 48.8650, lng: 2.3285, q: 'Angelina, 226 Rue de Rivoli, Paris' },
      { name: 'Museo del Louvre', lat: 48.8610, lng: 2.3358, q: 'Musée du Louvre, Paris' },
      { name: 'Rue Montorgueil', lat: 48.8650, lng: 2.3470, q: 'Rue Montorgueil, Paris' },
      { name: 'Centro Pompidou', lat: 48.8606, lng: 2.3522, q: 'Centre Pompidou, Paris' },
      { name: 'Barcos Vedettes du Pont Neuf', lat: 48.8576, lng: 2.3412, q: 'Vedettes du Pont Neuf, Paris' },
      { name: 'Sainte-Chapelle', lat: 48.8554, lng: 2.3450, q: 'Sainte-Chapelle, Paris' },
      { name: 'Notre-Dame', lat: 48.8530, lng: 2.3499, q: 'Cathédrale Notre-Dame de Paris' },
      { name: 'Jardín de Luxemburgo', lat: 48.8462, lng: 2.3372, q: 'Jardin du Luxembourg, Paris' },
      { name: 'Sacré-Cœur y Montmartre', lat: 48.8867, lng: 2.3431, q: 'Basilique du Sacré-Cœur, Paris' }
    ]
  },
  'Praga': {
    city: 'Praha',
    label: 'Praga',
    hotels: [
      { name: 'Mamaison Residence Downtown Prague', lat: 50.0765, lng: 14.4262, q: 'Mamaison Residence Downtown Prague, Na Rybníčku 5, Praha' }
    ],
    places: [
      { name: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', lat: 50.0873, lng: 14.4211, q: 'Staroměstské náměstí, Praha' },
      { name: 'Mercado de Mariánské náměstí', lat: 50.0873, lng: 14.4166, q: 'Mariánské náměstí, Praha' },
      { name: 'Plaza de Wenceslao y su mercado', lat: 50.0846, lng: 14.4233, q: 'Václavské náměstí, Praha' },
      { name: 'Barrio Judío (Josefov)', lat: 50.0902, lng: 14.4174, q: 'Starý židovský hřbitov, Praha' },
      { name: 'Puente de Carlos', lat: 50.0865, lng: 14.4114, q: 'Karlův most, Praha' },
      { name: 'Muro de John Lennon', lat: 50.0862, lng: 14.4067, q: 'Lennonova zeď, Praha' },
      { name: 'Iglesia de San Nicolás (Malá Strana)', lat: 50.0880, lng: 14.4034, q: 'Kostel svatého Mikuláše, Malostranské náměstí, Praha' },
      { name: 'Castillo de Praga y Catedral de San Vito', lat: 50.0909, lng: 14.4003, q: 'Pražský hrad, Praha' },
      { name: 'Callejón del Oro', lat: 50.0921, lng: 14.4035, q: 'Zlatá ulička, Praha' },
      { name: 'Funicular de Petřín (abajo)', lat: 50.0812, lng: 14.4053, q: 'Lanová dráha na Petřín, Újezd, Praha' },
      { name: 'Torre mirador de Petřín y laberinto', lat: 50.0835, lng: 14.3951, q: 'Petřínská rozhledna, Praha' },
      { name: 'Fortaleza de Vyšehrad', lat: 50.0645, lng: 14.4180, q: 'Vyšehrad, Praha' },
      { name: 'Zoológico de Praga', lat: 50.1170, lng: 14.4060, q: 'Zoo Praha' }
    ]
  },
  'Madrid': {
    city: 'Madrid',
    label: 'Madrid',
    hotels: [],
    note: 'El hotel de Madrid todavía no está reservado: cuando lo tengan, lo agrego al mapa.',
    places: [
      { name: 'Puerta del Sol y belén de la Real Casa de Correos', lat: 40.4167, lng: -3.7036, q: 'Puerta del Sol, Madrid' },
      { name: 'Cortylandia (El Corte Inglés de Preciados)', lat: 40.4185, lng: -3.7055, q: 'El Corte Inglés Preciados, Madrid' },
      { name: 'Chocolatería San Ginés', lat: 40.4170, lng: -3.7068, q: 'Chocolatería San Ginés, Madrid' },
      { name: 'Plaza Mayor', lat: 40.4155, lng: -3.7074 },
      { name: 'Mercado de San Miguel', lat: 40.4154, lng: -3.7090 },
      { name: 'Palacio Real', lat: 40.4180, lng: -3.7143 },
      { name: 'Catedral de la Almudena', lat: 40.4157, lng: -3.7146 },
      { name: 'Templo de Debod', lat: 40.4240, lng: -3.7178 },
      { name: 'Gran Vía (Callao)', lat: 40.4200, lng: -3.7058, q: 'Plaza del Callao, Madrid' },
      { name: 'Cibeles y belén de CentroCentro', lat: 40.4193, lng: -3.6920, q: 'CentroCentro, Plaza de Cibeles, Madrid' },
      { name: 'Puerta de Alcalá', lat: 40.4200, lng: -3.6887 },
      { name: 'Museo del Prado', lat: 40.4138, lng: -3.6921 },
      { name: 'Parque del Retiro y Palacio de Cristal', lat: 40.4150, lng: -3.6835, q: 'Palacio de Cristal, Parque del Retiro, Madrid' },
      { name: 'Plaza de Colón (sale el Naviluz)', lat: 40.4250, lng: -3.6905, q: 'Plaza de Colón, Madrid' },
      { name: 'Estadio Santiago Bernabéu', lat: 40.4531, lng: -3.6883 }
    ]
  }
};

const directionsUrl = (p, city) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.q || `${p.name}, ${city}`)}`;

// ---------- Lugares visitados y favoritos (se guardan en este celular) ----------
const marks = store.get('nv-marks', {});
const markKey = (place, p) => `${place}|${p.name}`;
const mapEntries = {};

function visitedText(place) {
  const m = maps[place];
  const n = m.places.filter((p) => (marks[markKey(place, p)] || {}).v).length;
  return `${n} de ${m.places.length} visitados`;
}

function mapListHtml(place) {
  const m = maps[place];
  const go = (p) => `<a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar</a>`;
  return [
    ...m.hotels.map((h) => `<li><span class="map-num hotel">H</span><span class="map-name">${h.name}</span><span class="map-actions">${go(h)}</span></li>`),
    ...m.places.map((p, i) => {
      const k = markKey(place, p);
      const st = marks[k] || {};
      return `<li data-key="${k}" data-place="${place}" data-index="${i}" class="${st.v ? 'visited' : ''}"><span class="map-num">${i + 1}</span><span class="map-name">${p.name}</span><span class="map-actions">
        <button type="button" class="mark-btn fav${st.f ? ' on' : ''}" data-mark="f" aria-pressed="${!!st.f}" aria-label="Favorito: ${p.name}">★</button>
        <button type="button" class="mark-btn${st.v ? ' on' : ''}" data-mark="v" aria-pressed="${!!st.v}" aria-label="Ya fuimos: ${p.name}">✓</button>
        ${go(p)}</span></li>`;
    })
  ].join('');
}

function placeIcon(place, i) {
  const st = marks[markKey(place, maps[place].places[i])] || {};
  return L.divIcon({ className: `map-pin${st.v ? ' visited' : ''}${st.f ? ' fav' : ''}`, html: st.v ? '✓' : `${i + 1}`, iconSize: [26, 26], iconAnchor: [13, 13] });
}

function toggleMark(btn) {
  const li = btn.closest('li');
  const { key, place, index } = li.dataset;
  const st = marks[key] || {};
  st[btn.dataset.mark] = !st[btn.dataset.mark];
  if (st.v || st.f) marks[key] = st; else delete marks[key];
  store.set('nv-marks', marks);
  btn.classList.toggle('on', !!st[btn.dataset.mark]);
  btn.setAttribute('aria-pressed', !!st[btn.dataset.mark]);
  li.classList.toggle('visited', !!st.v);
  const card = li.closest('.rec-card');
  card.querySelector('.map-count').textContent = visitedText(place);
  const entry = mapEntries[place];
  if (entry) entry.markers[index].setIcon(placeIcon(place, Number(index)));
}

// El mapa se crea la primera vez que se abre la tarjeta de la ciudad.
function initMap(el) {
  if (!el) return;
  const place = el.dataset.place;
  const m = maps[place];
  if (!window.L || !m) {
    el.hidden = true;
    return;
  }
  if (el.offsetParent === null) return; // pestaña oculta: se crea al mostrarla
  if (mapEntries[place]) {
    mapEntries[place].map.invalidateSize();
    return;
  }
  const map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  const popup = (p, label) => `<b>${label}. ${p.name}</b><br /><a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a>`;
  const points = [];
  m.hotels.forEach((h) => {
    L.marker([h.lat, h.lng], { icon: L.divIcon({ className: 'map-pin hotel', html: 'H', iconSize: [26, 26], iconAnchor: [13, 13] }), zIndexOffset: 1000 }).bindPopup(popup(h, 'H')).addTo(map);
    points.push([h.lat, h.lng]);
  });
  const markers = m.places.map((p, i) => {
    points.push([p.lat, p.lng]);
    return L.marker([p.lat, p.lng], { icon: placeIcon(place, i) }).bindPopup(popup(p, i + 1)).addTo(map);
  });
  map.fitBounds(points, { padding: [18, 18] });
  mapEntries[place] = { map, markers };
  addGpsButton(map, el, m, L.latLngBounds(points));
}

function openPlace(place, scroll) {
  const card = document.getElementById(`lugar-${slug(place)}`);
  if (!card) return;
  card.open = true;
  if (!scroll) return;
  setTab('lugares', true);
  initMap(card.querySelector('.rec-map'));
  card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// GPS: punto azul con la ubicación de quien tiene el celular, en todos los mapas.
const gps = { watchId: null, pos: null, acc: 0, maps: [] };

function gpsNote(entry, text) {
  entry.note.textContent = text || '';
  entry.note.hidden = !text;
}

function addGpsButton(map, el, m, bounds) {
  const note = el.parentElement.querySelector(`.map-gps-note[data-place="${el.dataset.place}"]`);
  const entry = { map, m, bounds, note, dot: null, ring: null, wantCenter: false };
  gps.maps.push(entry);

  const control = L.control({ position: 'topright' });
  control.onAdd = () => {
    const btn = L.DomUtil.create('button', 'map-gps-btn');
    btn.type = 'button';
    btn.title = 'Ver dónde estoy';
    btn.setAttribute('aria-label', 'Ver dónde estoy');
    btn.textContent = '📍';
    L.DomEvent.disableClickPropagation(btn);
    L.DomEvent.on(btn, 'click', () => {
      entry.wantCenter = true;
      if (gps.pos) {
        showPosition();
      } else {
        gpsNote(entry, 'Buscando tu ubicación…');
      }
      startGps();
    });
    return btn;
  };
  control.addTo(map);
}

function startGps() {
  if (gps.watchId !== null) return;
  if (!('geolocation' in navigator)) {
    gps.maps.forEach((e) => { if (e.wantCenter) gpsNote(e, 'Este celular no permite usar la ubicación en la página.'); });
    return;
  }
  gps.watchId = navigator.geolocation.watchPosition((p) => {
    gps.pos = [p.coords.latitude, p.coords.longitude];
    gps.acc = p.coords.accuracy || 0;
    showPosition();
  }, (err) => {
    gps.watchId !== null && navigator.geolocation.clearWatch(gps.watchId);
    gps.watchId = null;
    const msg = err.code === 1
      ? 'Para ver dónde estás, permite la ubicación. En iPhone: Ajustes → Privacidad y seguridad → Localización → Safari (o Sitios web de Safari) → Mientras se usa la app. Luego toca 📍 otra vez.'
      : 'No se pudo encontrar tu ubicación. Revisa que la localización esté encendida y toca 📍 otra vez.';
    gps.maps.forEach((e) => { if (e.wantCenter) { gpsNote(e, msg); e.wantCenter = false; } });
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
}

function showPosition() {
  if (!gps.pos) return;
  gps.maps.forEach((e) => {
    if (!e.dot) {
      e.ring = L.circle(gps.pos, { radius: gps.acc, color: '#2a7de1', weight: 1, fillColor: '#2a7de1', fillOpacity: 0.12, interactive: false }).addTo(e.map);
      e.dot = L.circleMarker(gps.pos, { radius: 8, color: 'white', weight: 3, fillColor: '#2a7de1', fillOpacity: 1 }).bindPopup('<b>Estás aquí</b>').addTo(e.map);
    } else {
      e.dot.setLatLng(gps.pos);
      e.ring.setLatLng(gps.pos).setRadius(gps.acc);
    }
    if (!e.wantCenter) return;
    e.wantCenter = false;
    const km = e.map.distance(gps.pos, e.bounds.getCenter()) / 1000;
    if (e.bounds.pad(0.5).contains(gps.pos) || km < 30) {
      gpsNote(e, '');
      e.map.setView(gps.pos, Math.max(e.map.getZoom(), 15));
    } else {
      const lejos = km >= 100 ? Math.round(km / 100) * 100 : Math.round(km);
      gpsNote(e, `Ahora estás a unos ${lejos.toLocaleString('es')} km de ${e.m.label || e.m.city}. Cuando estén allá, el punto azul te muestra dónde estás.`);
    }
  });
}

// Ahorrar batería: apagar el GPS cuando la app no está en pantalla.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && gps.watchId !== null) {
    navigator.geolocation.clearWatch(gps.watchId);
    gps.watchId = null;
    gps.resume = true;
  } else if (!document.hidden && gps.resume) {
    gps.resume = false;
    startGps();
  }
});

const info = [
  { label: 'Viajeros', value: '6 en total, 4 adultos y 2 niños. Adultos: Miguel, Krystel, Christofer y Fabián. Niños: Santiago y José Joaquín. Christofer y Fabián se adelantan a Londres el 21 de diciembre. Christofer regresa a Guatemala el 1 de enero; los demás, el 7.' },
  { label: 'Check-in', value: 'En línea en iberia.com, se abre 24 h antes de cada vuelo', href: 'https://www.iberia.com' },
  { label: 'Equipaje', value: 'Ida 25 dic: sin maleta facturada (0PC). Vuelta 7 ene: 1 maleta facturada por persona (1PC). Christofer, 1 ene: el vuelo París → Madrid no incluye maleta facturada (0PC) y es un boleto aparte del regreso a Guatemala' },
  { label: 'Agencia', value: 'Town Tkt Office · Av. La Reforma 8-60 zona 9, Edificio Galerías Reforma · Tel. 2202-4949', href: 'tel:+50222024949' }
];

const telHref = (tel) => `tel:${tel.replace(/[^+\d]/g, '')}`;

function stayActionsHtml(h) {
  if (!h.q) return '';
  const i = stays.indexOf(h);
  return `<div class="hotel-actions"><a class="chip-btn" href="${directionsUrl(h, '')}" target="_blank" rel="noopener">Cómo llegar</a><button type="button" class="chip-btn" data-taxi="${i}">Mostrar al taxista</button></div>`;
}

// ---------- "Hoy": antes del viaje, cómo vamos; durante el viaje, el plan del día ----------
function daysUntil(iso, fromIso) {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = iso.split('-').map(Number);
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
}

function progressHtml() {
  const rows = [
    { id: 'pendientes', label: 'Pendientes', items: pendientes },
    { id: 'entradas', label: 'Entradas por comprar', items: entradas.flatMap((g) => g.items) },
    { id: 'clima', label: 'Maleta', items: equipaje }
  ];
  return `<div class="progress-list">${rows.map((r) => {
    const done = r.items.filter(isChecked).length;
    return `<button type="button" class="progress-row" data-goto="${r.id}">
      <span class="progress-label">${r.label}</span><span class="progress-count">${done} de ${r.items.length}</span>
      <span class="progress-bar"><i style="width:${Math.round((done / r.items.length) * 100)}%"></i></span>
    </button>`;
  }).join('')}</div>`;
}

function renderToday() {
  const section = document.getElementById('hoy');
  const t = todayIso();
  const onTrip = t >= TRIP_FIRST && t <= TRIP_LAST;
  document.body.classList.toggle('on-trip', onTrip);

  const [y, mo, d] = t.split('-').map(Number);
  const longDate = new Date(y, mo - 1, d).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
  const plural = (n, one, many) => (n === 1 ? one : many);

  if (t > TRIP_LAST) {
    section.innerHTML = `
      <p class="section-label">Hoy · ${longDate}</p>
      <h2>¡Ya volvimos!</h2>
      <p class="muted trip-ref">El viaje terminó el 7 de enero. Aquí queda todo guardado de recuerdo.</p>`;
    return null;
  }

  if (!onTrip) {
    const first = daysUntil(TRIP_FIRST, t);
    const rest = daysUntil('2026-12-25', t);
    const next = pendientes.filter((it) => !isChecked(it)).slice(0, 3);
    section.innerHTML = `
      <p class="section-label">Hoy · ${longDate}</p>
      <h2>Preparando el viaje</h2>
      <div class="stat-row">
        <div class="stat"><strong>${first}</strong><span>${plural(first, 'día', 'días')} para que salgan Christofer y Fabián</span><em>Lun 21 dic · 6:15 PM</em></div>
        <div class="stat"><strong>${rest}</strong><span>${plural(rest, 'día', 'días')} para que salgamos los demás</span><em>Vie 25 dic · 6:15 PM</em></div>
      </div>
      <p class="rec-sub">Cómo vamos</p>
      ${progressHtml()}
      ${next.length ? `<p class="rec-sub">Lo próximo por hacer</p>
      <ul class="next-list">${next.map((it) => `<li><b>${it.title}</b><span>${it.text}</span></li>`).join('')}</ul>
      <button type="button" class="main-btn" data-goto="pendientes">Ver todos los pendientes</button>` : '<p class="rec-tip">¡Todos los pendientes están listos!</p>'}`;
    return null;
  }

  const todays = itinerary.filter((it) => (it.day === '★' ? t <= '2026-12-26' : dayIso(it.day) === t));
  const tomorrowIso = isoOf(new Date(y, mo - 1, d + 1));
  const tomorrow = itinerary.find((it) => it.day !== '★' && dayIso(it.day) === tomorrowIso);
  const tonight = stays.filter((h) => h.from <= t && t < h.to);
  const place = todays.map((it) => dayPlace[it.day]).filter(Boolean).pop() || null;
  const restDays = daysUntil('2026-12-25', t);

  // Nota de la portada durante el viaje.
  const note = document.getElementById('departedNote');
  const dayNumber = daysUntil(t, '2026-12-25') + 1;
  note.textContent = restDays > 0
    ? `Christofer y Fabián ya están de viaje. Los demás salimos en ${restDays} ${plural(restDays, 'día', 'días')}.`
    : `Día ${dayNumber} de 14${dayPlace[dayNumber] ? ` · ${dayPlace[dayNumber] === 'Disneyland Paris' ? 'Disney' : dayPlace[dayNumber]}` : ''}`;

  const dayHtml = (it) => {
    // La tarjeta de Londres trae una línea por día ("23 dic: ..."): mostrar solo la de hoy.
    let plan = it.plan || [];
    if (it.day === '★') plan = plan.filter((line) => line.startsWith(`${d} dic:`)).map((line) => line.replace(/^\d+ dic:\s*/, ''));
    return `<article class="day-card${it.free ? ' free' : ''}" data-day="${it.day}">
      <span class="day-date">${it.date}</span>
      <span class="day-title">${it.title}</span>
      ${it.day === '★' && plan.length ? '' : `<p class="day-text">${it.text}</p>`}
      ${plan.length ? `<ul class="day-plan">${plan.map((line) => `<li>${line}</li>`).join('')}</ul>` : ''}
    </article>`;
  };

  section.innerHTML = `
    <p class="section-label">Hoy · ${longDate}</p>
    <h2>${todays.length ? todays[todays.length - 1].title : 'Día de viaje'}</h2>
    <div class="day-list plain">${todays.map(dayHtml).join('')}</div>
    ${tonight.length ? `<p class="rec-sub">Esta noche dormimos en</p>
    <div class="hotel-list">${tonight.map((h) => `<article class="hotel-card${h.pending ? ' pending' : ''}">
      <span class="hotel-city">${h.city}</span>
      <span class="hotel-name">${h.name || h.pending}</span>
      ${h.addr && h.q ? `<p>${h.q}${h.tel ? `<br />Tel: <a href="${telHref(h.tel)}">${h.tel}</a>` : ''}</p>` : ''}
      ${stayActionsHtml(h)}
    </article>`).join('')}</div>` : ''}
    <div class="today-actions">
      ${place ? `<button type="button" class="main-btn" data-open-place="${place}">Mapa y lugares de ${place === 'Disneyland Paris' ? 'Disney' : place}</button>` : ''}
      ${tomorrow ? `<p class="today-next"><b>Mañana:</b> ${tomorrow.title} · ${tomorrow.date}</p>` : ''}
      ${restDays > 0 ? `<p class="today-next"><b>Los demás:</b> salimos en ${restDays} ${plural(restDays, 'día', 'días')}, el viernes 25.</p>` : ''}
    </div>`;
  return place;
}

// ---------- Pestañas ----------
const icon = (paths) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const tabs = [
  { id: 'hoy', label: 'Hoy', icon: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'), chips: [] },
  { id: 'viaje', label: 'Viaje', icon: icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), chips: [{ id: 'dias', label: 'Día a día' }, { id: 'hoteles', label: 'Hoteles' }, { id: 'vuelos', label: 'Vuelos' }] },
  { id: 'lugares', label: 'Lugares', icon: icon('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'), chips: recs.map((r) => ({ place: r.place, label: r.place === 'Disneyland Paris' ? 'Disney' : r.place })) },
  { id: 'listas', label: 'Listas', icon: icon('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'), chips: [{ id: 'pendientes', label: 'Pendientes' }, { id: 'entradas', label: 'Entradas' }, { id: 'clima', label: 'Clima y maleta' }] },
  { id: 'ayuda', label: 'Ayuda', icon: icon('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M14.83 9.17l4.24-4.24M4.93 19.07l4.24-4.24"/>'), chips: [{ id: 'moneda', label: 'Moneda' }, { id: 'ayuda', label: 'Emergencias' }, { id: 'datos', label: 'Datos útiles' }] }
];
let currentTab = null;

function updateBadge() {
  const badge = document.querySelector('#tabBar [data-badge="listas"]');
  if (!badge) return;
  const left = pendientes.filter((it) => !isChecked(it)).length;
  badge.textContent = left;
  badge.hidden = left === 0;
}

function renderTabBar() {
  document.getElementById('tabBar').innerHTML = tabs.map((tb) => `
    <button type="button" data-tab-btn="${tb.id}">${tb.icon}<span>${tb.label}</span>${tb.id === 'listas' ? '<b class="tab-badge" data-badge="listas" hidden></b>' : ''}</button>`).join('');
  updateBadge();
}

function setTab(id, keepScroll) {
  const tb = tabs.find((x) => x.id === id) || tabs[0];
  if (tb.id === currentTab) return;
  currentTab = tb.id;
  document.body.dataset.tab = tb.id;
  document.querySelectorAll('[data-tab]').forEach((el) => el.classList.toggle('tab-off', el.dataset.tab !== tb.id));
  document.querySelectorAll('#tabBar [data-tab-btn]').forEach((btn) => {
    if (btn.dataset.tabBtn === tb.id) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
  });
  const nav = document.getElementById('quickNav');
  nav.hidden = tb.chips.length === 0;
  nav.innerHTML = tb.chips.map((c) => `<button type="button" ${c.place ? `data-open-place="${c.place}"` : `data-goto="${c.id}"`}>${c.label}</button>`).join('');
  if (window.location.hash !== `#${tb.id}`) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${tb.id}`);
  if (!keepScroll) window.scrollTo(0, 0);
  // Los mapas de tarjetas ya abiertas se crean al mostrarse la pestaña.
  if (tb.id === 'lugares') document.querySelectorAll('details.rec-card[open] .rec-map').forEach(initMap);
}

function goTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  setTab(target.dataset.tab, true);
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initTabs() {
  renderTabBar();
  const fromHash = () => window.location.hash.slice(1);
  setTab(tabs.some((x) => x.id === fromHash()) ? fromHash() : 'hoy');
  window.addEventListener('hashchange', () => setTab(fromHash()));
}

// ---------- Listas con casillas ----------
const checks = store.get('nv-checks', {});
const isChecked = (it) => !!(it.done || checks[it.id]);

function checkListHtml(items) {
  return `<ul class="check-list">${items.map((it) => `
    <li class="check-item${isChecked(it) ? ' on' : ''}">
      <label><input type="checkbox" data-check="${it.id}"${isChecked(it) ? ' checked' : ''}${it.done ? ' disabled' : ''} /><span><b>${it.title}</b>${it.text ? `<br />${it.text}` : ''}</span></label>
      ${it.href ? `<a href="${it.href}"${it.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${it.link}</a>` : ''}
    </li>`).join('')}</ul>`;
}

const checkGroups = {
  pendientes: () => pendientes,
  entradas: () => entradas.flatMap((g) => g.items),
  equipaje: () => equipaje
};

function updateCheckCounts() {
  Object.entries(checkGroups).forEach(([name, items]) => {
    const el = document.querySelector(`[data-count="${name}"]`);
    if (!el) return;
    const all = items();
    el.textContent = `${all.filter(isChecked).length} de ${all.length} listos`;
  });
}

function renderLists() {
  document.getElementById('pendientesList').innerHTML = checkListHtml(pendientes);
  document.getElementById('entradasList').innerHTML = entradas.map((g) => `<p class="rec-sub">${g.group}</p>${checkListHtml(g.items)}`).join('');
  document.getElementById('equipajeList').innerHTML = checkListHtml(equipaje);
  document.getElementById('climaList').innerHTML = clima.map((c) => `
    <div class="info-row clima-row">
      <span class="info-label">${c.place}</span>
      <span class="info-value">${c.temp}</span>
      <span class="clima-text">${c.text}</span>
    </div>`).join('');
  document.getElementById('ayudaList').innerHTML = ayuda.map((i) => `
    <div class="info-row">
      <span class="info-label">${i.label}</span>
      <span class="info-value">${i.value}</span>
      ${i.href ? `<a class="chip-btn" href="${i.href}"${i.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${i.href.startsWith('tel:') ? '📞 ' : ''}${i.action}</a>` : ''}
    </div>`).join('');
  updateCheckCounts();
}

// ---------- Convertidor de moneda ----------
let rates = rateFallback;
let ratesDate = null;

function renderFx() {
  const amount = parseFloat(document.getElementById('fxAmount').value);
  const from = document.getElementById('fxFrom').value;
  const out = document.getElementById('fxOut');
  const fmt = (n) => n.toLocaleString('es-GT', { minimumFractionDigits: n < 100 ? 2 : 0, maximumFractionDigits: n < 100 ? 2 : 0 });
  if (!(amount >= 0)) {
    out.innerHTML = '<p class="muted">Escribe una cantidad.</p>';
  } else {
    const inQ = amount * rates[from];
    out.innerHTML = currencies.filter((c) => c.code !== from).map((c) => `
      <div class="fx-row${c.code === 'GTQ' ? ' main' : ''}"><span>${c.name}</span><strong>${c.sign} ${fmt(inQ / rates[c.code])}</strong></div>`).join('');
  }
  document.getElementById('fxNote').textContent = `Cambio aproximado${ratesDate ? `, actualizado el ${ratesDate.split('-').reverse().join('/')}` : ' (referencia de diciembre de 2026)'}: €1 ≈ Q${fmt(rates.EUR)} · £1 ≈ Q${fmt(rates.GBP)} · 100 Kč ≈ Q${fmt(rates.CZK * 100)}. El banco cobra un poco más por comisión.`;
}

async function refreshRates() {
  const saved = store.get('nv-rates', null);
  if (saved && saved.r && saved.at) {
    rates = saved.r;
    ratesDate = saved.at;
    renderFx();
    if (saved.at === isoOf(new Date())) return;
  }
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/GTQ');
    const data = await res.json();
    if (data.result !== 'success') return;
    const fresh = { GTQ: 1 };
    for (const code of ['EUR', 'GBP', 'CZK']) {
      if (!(data.rates[code] > 0)) return;
      fresh[code] = 1 / data.rates[code];
    }
    rates = fresh;
    ratesDate = isoOf(new Date());
    store.set('nv-rates', { r: rates, at: ratesDate });
    renderFx();
  } catch (err) { /* sin internet: se queda el cambio guardado */ }
}

function initFx(place) {
  const select = document.getElementById('fxFrom');
  select.innerHTML = currencies.map((c) => `<option value="${c.code}">${c.name} (${c.sign})</option>`).join('');
  select.value = place === 'Londres' ? 'GBP' : place === 'Praga' ? 'CZK' : 'EUR';
  select.addEventListener('change', renderFx);
  document.getElementById('fxAmount').addEventListener('input', renderFx);
  renderFx();
  refreshRates();
}

// ---------- Tarjeta para el taxista ----------
function showTaxi(h) {
  const dialog = document.getElementById('taxiDialog');
  dialog.querySelector('.taxi-phrase').textContent = h.taxi.phrase;
  dialog.querySelector('.taxi-lines').innerHTML = h.taxi.lines.map((line, i) => `<span class="${i === 0 ? 'first' : ''}">${line}</span>`).join('');
  const tel = dialog.querySelector('.taxi-tel');
  tel.hidden = !h.tel;
  if (h.tel) { tel.href = telHref(h.tel); tel.textContent = h.tel; }
  if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
}

// ---------- Clave de acceso ----------
// Es una cortina contra curiosos, no seguridad fuerte. Para cambiar la clave, cambiar PIN_HASH.
const PIN_HASH = 2617186019;
const pinHash = (text) => {
  let x = 2166136261;
  for (const ch of text) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619) >>> 0; }
  return x;
};

function initLock() {
  const root = document.documentElement;
  if (!root.classList.contains('locked')) return;
  const form = document.getElementById('lockForm');
  const input = document.getElementById('lockInput');
  const error = document.getElementById('lockError');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (pinHash(input.value.trim()) === PIN_HASH) {
      try { localStorage.setItem('nv-ok', '1'); } catch (err) { /* modo privado: se pedirá de nuevo */ }
      root.classList.remove('locked');
      window.scrollTo(0, 0);
    } else {
      error.hidden = false;
      input.value = '';
      input.focus();
    }
  });
}

function renderTrip() {
  const dayList = document.getElementById('dayList');
  const infoList = document.getElementById('infoList');
  const stayList = document.getElementById('stayList');
  if (!dayList || !infoList || !stayList) return;

  const today = todayIso();
  const todayPlace = renderToday();

  stayList.innerHTML = stays.map((h) => `
    <article class="hotel-card${h.pending ? ' pending' : ''}">
      <span class="hotel-city">${h.city} · ${h.dates} · ${h.nights}</span>
      <span class="hotel-name">${h.name || h.pending}</span>
      ${h.addr ? `<p>${h.addr}${h.tel ? `<br />Tel: <a href="${telHref(h.tel)}">${h.tel}</a>` : ''}<br />${h.hours}</p>` : ''}
      ${stayActionsHtml(h)}
    </article>`).join('');

  dayList.innerHTML = itinerary.map((d) => {
    const isToday = d.day !== '★' && dayIso(d.day) === today;
    const isPast = today <= TRIP_LAST && (d.day === '★' ? today > '2026-12-26' : dayIso(d.day) < today);
    return `
    <article class="day-card${d.free ? ' free' : ''}${isToday ? ' today' : ''}${isPast ? ' past' : ''}" data-day="${d.day}">
      <span class="day-date">${d.date}${isToday ? ' <b class="today-badge">Hoy</b>' : ''}</span>
      <span class="day-title">${d.title}</span>
      <p class="day-text">${d.text}</p>
      ${d.plan ? `<ul class="day-plan">${d.plan.map((it) => `<li>${it}</li>`).join('')}</ul>` : ''}
    </article>`;
  }).join('');

  const recList = document.getElementById('recList');
  if (recList) {
    recList.innerHTML = recs.map((r) => `
      <details class="rec-card" id="lugar-${slug(r.place)}" data-place="${r.place}">
        <summary class="rec-head">
          ${r.photo ? `<img class="rec-photo" src="${r.photo}" alt="" />` : ''}
          <span class="hotel-city">${r.who}</span>
          <span class="hotel-name">${r.place}</span>
          <span class="rec-toggle"><span class="when-closed">Ver mapa y recomendaciones</span><span class="when-open">Ocultar</span></span>
        </summary>
        <div class="rec-body">
        ${maps[r.place] ? `<p class="rec-sub">Mapa · toca un número para ver cómo llegar, o 📍 para ver dónde estás</p>
        <div class="rec-map" data-place="${r.place}"></div>
        <p class="map-gps-note" data-place="${r.place}" hidden></p>
        ${maps[r.place].note ? `<p class="map-note">${maps[r.place].note}</p>` : ''}
        <details class="map-details"><summary>Lista de lugares del mapa · <span class="map-count">${visitedText(r.place)}</span></summary>
        <p class="map-help">★ favorito · ✓ ya fuimos. Se guarda solo en este celular.</p>
        <ul class="map-list">${mapListHtml(r.place)}</ul></details>` : ''}
        ${r.nearby ? `<p class="rec-sub">Desde nuestro hotel · ${r.hotel}</p><ul class="rec-nearby">${r.nearby.map((it) => `<li>${it}</li>`).join('')}</ul>` : ''}
        ${r.nearby2 ? `<p class="rec-sub">Desde nuestro hotel · ${r.hotel2}</p><ul class="rec-nearby">${r.nearby2.map((it) => `<li>${it}</li>`).join('')}</ul>` : ''}
        ${r.xmas ? `<p class="rec-sub rec-sub-xmas">🎄 Villas navideñas y qué hacer en estas fechas</p><ul class="rec-xmas">${r.xmas.map((it) => `<li>${it}</li>`).join('')}</ul>` : ''}
        <p class="rec-sub">Qué ver y hacer</p>
        <ul>${r.items.map((it) => `<li>${it}</li>`).join('')}</ul>
        <p class="rec-tip"><b>Ojo:</b> ${r.tip}</p>
        </div>
      </details>`).join('');
    recList.querySelectorAll('details.rec-card').forEach((card) => {
      card.addEventListener('toggle', () => { if (card.open) initMap(card.querySelector('.rec-map')); });
    });
  }

  infoList.innerHTML = info.map((i) => `
    <div class="info-row">
      <span class="info-label">${i.label}</span>
      <span class="info-value">${i.href ? `<a href="${i.href}">${i.value}</a>` : i.value}</span>
    </div>`).join('');

  renderLists();
  initFx(todayPlace);
  // Durante el viaje, la ciudad de hoy queda abierta.
  if (todayPlace) openPlace(todayPlace, false);
  initTabs();
}

// Toques en botones de toda la página.
document.addEventListener('click', (ev) => {
  const tabBtn = ev.target.closest('[data-tab-btn]');
  if (tabBtn) {
    // Tocar la pestaña en la que ya se está sube al inicio.
    if (tabBtn.dataset.tabBtn === currentTab) window.scrollTo({ top: 0, behavior: 'smooth' }); else setTab(tabBtn.dataset.tabBtn);
    return;
  }
  const goto = ev.target.closest('[data-goto]');
  if (goto) { goTo(goto.dataset.goto); return; }
  const place = ev.target.closest('[data-open-place]');
  if (place) { openPlace(place.dataset.openPlace, true); return; }
  const taxi = ev.target.closest('[data-taxi]');
  if (taxi) { showTaxi(stays[Number(taxi.dataset.taxi)]); return; }
  const mark = ev.target.closest('.mark-btn');
  if (mark) { toggleMark(mark); return; }
  if (ev.target.closest('[data-close-dialog]')) ev.target.closest('dialog').close();
});

document.addEventListener('change', (ev) => {
  const box = ev.target.closest('[data-check]');
  if (!box) return;
  if (box.checked) checks[box.dataset.check] = true; else delete checks[box.dataset.check];
  store.set('nv-checks', checks);
  box.closest('.check-item').classList.toggle('on', box.checked);
  updateCheckCounts();
  updateBadge();
  renderToday();
});

shareButton.addEventListener('click', async () => {
  const data = {
    title: 'Nuestro Viaje',
    text: 'Mira cuanto falta para nuestro viaje.',
    url: window.location.href
  };

  if (navigator.share) {
    await navigator.share(data);
    return;
  }

  await navigator.clipboard.writeText(window.location.href);
  shareButton.textContent = 'Enlace copiado';
  setTimeout(() => { shareButton.textContent = 'Compartir'; }, 1800);
});

initLock();
renderTrip();
updateCountdown();
setInterval(updateCountdown, 1000);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
