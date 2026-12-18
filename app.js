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
  { day: 1, free: true, date: 'Lun 21 dic · Guatemala → Madrid', title: 'Christofer y Fabián salen primero', text: 'Vuelo IB222 desde La Aurora a las 18:15, con escala en San Salvador. Noche a bordo rumbo a Madrid.', plan: ['Llevar el mismo pasaporte con el que sacaron el ETA del Reino Unido (ya aprobado).', 'Llegar a La Aurora unas 3 horas antes.'] },
  { day: 2, free: true, date: 'Mar 22 dic · Madrid → Londres', title: 'Christofer y Fabián llegan a Londres', text: 'Llegada a Madrid (T4S) a las 14:05 y conexión IB721 a las 15:50. Llegada a Heathrow (T5) a las 17:15.', plan: ['Conexión en Madrid de 1 h 45 min: ir directo a la puerta del IB721.', 'De Heathrow al hotel: línea Piccadilly directa de la T5 a Gloucester Road, unos 45 minutos.', 'Entrada al London Marriott Kensington y cena tranquila.'] },
  { day: 3, free: true, date: 'Mié 23 dic · Londres', title: 'Christofer y Fabián: Torre de Londres', text: 'Primer día completo en Londres.', plan: ['Torre de Londres (cierra del 24 al 26) y Tower Bridge.', 'En la noche, luces de Regent Street y Covent Garden.'] },
  { day: 4, free: true, date: 'Jue 24 dic · Londres', title: 'Christofer y Fabián: Nochebuena', text: 'Nochebuena en Londres. Varios lugares cierran temprano.', plan: ['Westminster, Big Ben y London Eye.', 'Cambio de guardia en Buckingham (revisar el horario).', 'Villancicos o misa de medianoche en la Abadía de Westminster o en St Paul’s: gratis, llegar con tiempo.'] },
  { day: 5, free: true, date: 'Vie 25 dic · Londres', title: 'Christofer y Fabián: Navidad', text: 'Navidad en Londres. No hay metro y casi todo cierra.', plan: ['Caminar por Hyde Park y la zona del hotel.', 'Cena de Navidad en el hotel o en un restaurante cercano, con reserva.', 'Dejar las maletas listas: mañana viajan a París.'] },
  { day: 5, date: 'Vie 25 dic · Guatemala → Madrid', title: 'Navidad en el aire', text: 'Vuelo IB222 desde La Aurora a las 18:15, con escala en San Salvador. Noche a bordo rumbo a Madrid.', plan: ['Comer bien antes de salir y llegar a La Aurora unas 3 horas antes.', 'Ropa cómoda y una muda en la mochila de mano; tratar de dormir en el vuelo.'] },
  { day: 6, free: true, date: 'Sáb 26 dic · Londres → París', title: 'Christofer y Fabián nos alcanzan', text: 'Viajan de Londres a París y por fin nos juntamos los seis.', plan: ['Salir del hotel antes de las 12:00.', 'Tren Eurostar desde St Pancras (el 26 sí opera; el 25 no).', 'De Gare du Nord a Disney: RER B o D hasta Châtelet–Les Halles y RER A hasta Marne-la-Vallée Chessy, unos 55 minutos.', 'Nos encontramos en Les Villages Nature Paris.'] },
  { day: 6, date: 'Sáb 26 dic · Madrid → París', title: 'Llegamos a Europa', text: 'Llegada a Madrid (T4S) a las 14:05 y conexión IB589 a las 15:45. Llegada a París Charles de Gaulle (T2D) a las 17:55 y traslado a Les Villages Nature Paris, nuestro hotel de Disney. Christofer y Fabián también llegan a París este día: nos juntamos todos.', plan: ['Conexión corta en Madrid (1 h 40 min): ir directo a la puerta del IB589.', 'Llegando a CDG, traslado a Disney (unos 40 min en auto o el autobús Magical Shuttle).', 'Si llegan con energía, un rato en el Aqualagon del hotel; cena y a descansar: mañana empieza la magia.'] },
  { day: 7, date: 'Dom 27 dic · Disneyland Paris', title: 'Día de Disney', text: 'Primer día completo en los parques.', plan: ['Llegar a la apertura y empezar por Fantasyland: Peter Pan, Dumbo e It’s a Small World.', 'Adventureland: Piratas del Caribe. Frontierland: Big Thunder Mountain.', 'En la tarde, el desfile de Navidad por Main Street.', 'En la noche, el espectáculo de fuegos artificiales frente al castillo.'] },
  { day: 8, date: 'Lun 28 dic · Disneyland Paris', title: 'Día de Disney', text: 'Segundo día en los parques.', plan: ['Mañana en el segundo parque (Disney Adventure World, antes Walt Disney Studios): World of Frozen, Ratatouille, Avengers y Toy Story.', 'Tarde de regreso en Disneyland Park: Discoveryland (Buzz Lightyear, Star Wars Hyperspace Mountain) y repetir las favoritas.', 'Fotos con personajes y compras de recuerdos.'] },
  { day: 9, date: 'Mar 29 dic · Disney → París', title: 'Nos mudamos al centro', text: 'Última mañana en Disney y traslado al hotel en el centro de París.', plan: ['Última mañana en Disney o una comida con personajes.', 'Traslado al centro de París (el tren RER A llega directo en unos 40 min).', 'Al atardecer, subir a la Torre Eiffel (boletos comprados antes).', 'En la noche, ver el centelleo de la torre desde Trocadero y las luces de los Campos Elíseos.', 'Ojo: el Louvre cierra los martes.'] },
  { day: 10, date: 'Mié 30 dic · París', title: 'París en el centro', text: 'Día completo para recorrer la ciudad.', plan: ['Mañana: Louvre con entradas compradas y paseo por el Jardín de las Tullerías.', 'Mediodía: Notre-Dame, la Sainte-Chapelle y un crepe en la Île de la Cité.', 'Tarde: árbol de Navidad de las Galerías Lafayette y su terraza con vista.', 'Noche: paseo en barco por el Sena con la ciudad iluminada.', 'Dejar las maletas listas: mañana nos cambiamos al apartamento de los Campos Elíseos.'] },
  { day: 11, date: 'Jue 31 dic · París', title: 'Fin de año en París', text: 'Nos cambiamos al apartamento de los Campos Elíseos y recibimos el 2027 en París, junto al Arco del Triunfo.', plan: ['Salir del apartamento del Louvre antes de las 10:00; pedir que nos guarden las maletas hasta la tarde.', 'Entrada al apartamento de los Campos Elíseos entre las 15:00 y las 22:00.', 'Tarde: Arco del Triunfo y paseo por los Campos Elíseos con las luces de Navidad.', 'Cena temprano cerca del apartamento (reservar: esa noche muchos restaurantes tienen menú especial).', 'Medianoche: espectáculo de luces y fuegos en el Arco del Triunfo. Con los niños, mejor verlo desde una calle lateral, no en plena avenida.', 'Todos: maletas listas antes de salir a ver los fuegos y la van reservada para las 4:00. Mañana salimos todos juntos al aeropuerto: Christofer vuela a las 06:50 y los demás a las 07:10.', 'Una siesta en la tarde ayuda: esta noche se duerme muy poco.'] },
  { day: 12, date: 'Vie 1 ene · París → Praga', title: '¡Feliz Año Nuevo!', text: 'Primer día del 2027 y madrugón: salimos todos juntos del apartamento hacia las 4:00. Christofer vuela de París a Madrid (IB592, 06:50) y de ahí regresa a Guatemala (IB221, 11:50). Los demás volamos a Praga con Air France (AF1182, 07:10) y llegamos a las 09:05.', plan: ['4:00 · Van reservada al aeropuerto CDG para los seis. Los dos vuelos salen de la terminal 2: el de Air France, de la 2F; el de Iberia, revisarlo en la tarjeta de embarque.', 'Christofer: vuelo IB592 a las 06:50. Llega a Madrid T4 a las 09:05 y pasa a la T4S para el IB221 de las 11:50; llega a Guatemala a las 16:45.', 'Los demás: vuelo AF1182 a las 07:10 desde la terminal 2F. Estar en el aeropuerto a las 5:00 con el check-in en línea ya hecho.', '09:05 · Llegada a Praga, terminal 2. Al Mamaison en Bolt, Uber o taxi (pedir una van).', 'La habitación del Mamaison está pagada desde el 31: podemos entrar al llegar y descansar un rato.', 'Tarde: caminar a la Plaza de la Ciudad Vieja: Reloj Astronómico y mercado de Navidad.', 'Probar el trdelník y un chocolate caliente en el mercado.'] },
  { day: 13, date: 'Sáb 2 ene · Praga', title: 'Praga', text: 'Día en Praga.', plan: ['Castillo de Praga: Catedral de San Vito y el Callejón del Oro.', 'Cambio de guardia en la entrada del castillo al mediodía.', 'Bajar caminando por Malá Strana, cruzar el Puente de Carlos y subir en funicular al mirador de Petřín.', 'Cena checa: goulash o svíčková.'] },
  { day: 14, date: 'Dom 3 ene · Praga → Madrid', title: 'Último día en Praga', text: 'Mañana en Praga y vuelo a Madrid a las 18:00, con escala en Palma de Mallorca. Llegamos a Madrid a las 23:20 y al hotel pasada la medianoche.', plan: ['Puente de Carlos muy temprano, casi vacío, para las fotos.', 'Salir del Mamaison antes de las 12:00 y pedir que nos guarden las maletas.', 'Último paseo por el mercado de Navidad, compras de recuerdos y almuerzo.', '15:00 · Salir al aeropuerto de Praga. Llevar las tarjetas de embarque de los dos vuelos en el celular.', '18:00 · Vuelo de Smartwings (QS1164) a Palma de Mallorca; llega a las 20:35. Cenar en el aeropuerto de Praga o llevar algo: en la escala no hay tiempo.', 'Escala en Palma de 1 h 20 min con trasbordo propio: ir directo a la puerta del siguiente vuelo, sin detenerse. Si el primer vuelo se atrasa, avisar de inmediato a Kiwi.com: la conexión está cubierta por su garantía.', '21:55 · Vuelo de Iberia Express (IB1672) a Madrid; llega a las 23:20 a la terminal 4.', 'Taxi al Mola Suites (33 € por carro; para 5 con maletas, dos taxis o una van). Llegamos hacia las 00:30.'] },
  { day: 15, date: 'Lun 4 ene · Madrid', title: 'Madrid', text: 'Primer día completo en Madrid. Anoche llegamos tarde: hoy se empieza sin prisa.', plan: ['Desayuno tranquilo cerca del hotel.', 'Parque del Retiro: botes en el lago y el Palacio de Cristal.', 'Puerta de Alcalá y la Plaza de Cibeles.', 'Tarde: Puerta del Sol, el oso y el madroño, y la Plaza Mayor.', 'Chocolate con churros en San Ginés.'] },
  { day: 16, date: 'Mar 5 ene · Madrid', title: 'Cabalgata de Reyes', text: 'Día en Madrid y, por la tarde, la Cabalgata de Reyes.', plan: ['Mañana: Palacio Real y la Catedral de la Almudena.', 'Mediodía: Mercado de San Miguel para comer de todo un poco.', 'Tarde: Cabalgata de Reyes; llegar temprano para encontrar buen lugar para los niños.'] },
  { day: 17, date: 'Mié 6 ene · Madrid', title: 'Día de Reyes', text: 'Día de Reyes en Madrid, con roscón. Es feriado y muchas tiendas cierran.', plan: ['Desayuno con roscón de Reyes.', 'Tour del estadio Santiago Bernabéu.', 'Tarde: Museo del Prado (revisar horario del feriado) o Templo de Debod al atardecer.', 'Muchas tiendas cierran: dejar las compras para el 4 o el 5.', 'En la noche, hacer las maletas.'] },
  { day: 18, date: 'Jue 7 ene · Madrid → Guatemala', title: 'De vuelta a casa', text: 'Regresamos desde Madrid (Christofer ya volvió el 1 de enero): vuelo IB221 desde la T4S a las 11:50, directo a Guatemala. Llegada a las 16:45.', plan: ['Salir del Mola Suites a las 8:00 en taxi a la terminal 4 (33 € por carro, unos 30 minutos).', 'Estar en el aeropuerto unas 3 horas antes del vuelo de las 11:50.', '¡Llegada a Guatemala a las 16:45!'] }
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
  { from: '2027-01-01', to: '2027-01-03', place: 'Praga', city: 'Praga', dates: '31 dic al 3 ene', nights: 'llegamos el 1 ene', name: 'Mamaison Residence Downtown Prague', addr: 'Na Rybníčku 5, 120 00 Praga', tel: '+420 221 022 102', hours: 'Entrada desde las 15:00 · salida antes de las 12:00', book: 'Reserva confirmada · no reembolsable',
    q: 'Mamaison Residence Downtown Prague, Na Rybníčku 5, Praha', taxi: { phrase: 'Dobrý den, prosím, odvezte nás na tuto adresu. Děkujeme.', lines: ['Mamaison Residence Downtown Prague', 'Na Rybníčku 1329/5', '120 00 Praha 2'] } },
  { from: '2027-01-03', to: '2027-01-07', place: 'Madrid', city: 'Madrid', dates: '3 al 7 ene', nights: '4 noches · regreso a casa', name: 'Mola Suites', addr: 'Calle de Atocha 16, 28012 Madrid · Plaza de Jacinto Benavente, a 5 minutos de Sol', hours: 'Entrada desde las 15:00 · salida antes de las 11:00 (confirmar con el hotel)', book: 'Reserva confirmada · cancelación gratis',
    q: 'Mola Suites, Calle de Atocha 16, 28012 Madrid', taxi: { phrase: 'Buenas noches. A esta dirección, por favor. Gracias.', lines: ['Mola Suites', 'Calle de Atocha 16', '28012 Madrid', '(Plaza de Jacinto Benavente)'] } }
];

const recs = [
  {
    photo: 'assets/foto-londres.jpg',
    place: 'Londres', who: 'Christofer y Fabián · 22 al 26 dic',
    xmas: [
      '<b>Winter Wonderland en Hyde Park:</b> la villa navideña más grande de Londres, con juegos mecánicos, pista de hielo, circo, mercado y comida. Abre todos los días hasta el 3 de enero, menos el 25. Comprar entrada en línea.',
      '<b>Southbank Centre Winter Market:</b> casitas de madera junto al Támesis, al lado del London Eye, con comida y vino caliente. Queda perfecto después de Westminster el 24.',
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
      '<b>Museos gratis:</b> British Museum (la Piedra Rosetta), National Gallery en Trafalgar y el Museo de Historia Natural (su pista de hielo navideña ya no se pone).',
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
      '<b>Caminando (10–12 min):</b> los tres museos gratis de South Kensington: Historia Natural, Ciencia y el V&A, todos sobre Cromwell Road.',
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
      '<b>Nuestro hotel, Les Villages Nature Paris:</b> queda a unos 15 minutos en carro de los parques, no dentro de Disney. Hay un bus público del hotel a los parques (se paga, unos 2 € por persona); revisen los horarios para llegar a la apertura.',
      '<b>Aqualagon:</b> el parque acuático bajo techo del hotel, con agua caliente e incluido en la estadía. Ideal para la tarde del 26 al llegar del vuelo, o en la noche después de los parques. Lleven trajes de baño.'
    ],
    hotel: 'Les Villages Nature Paris · Bailly-Romainvilliers',
    nearby: [
      '<b>Desde CDG el 26:</b> lo más rápido es el tren TGV de la terminal 2 a Marne-la-Vallée Chessy (10 minutos, hay que comprar boleto) y de ahí taxi o el autobús del hotel; también está el Magical Shuttle, un bus directo de unos 45 minutos.',
      '<b>A los parques:</b> bus público desde el hotel, unos 20 minutos y unos 2 € por persona. Revisen la primera salida de la mañana para estar en la puerta a la apertura.',
      '<b>Las casitas tienen cocina:</b> hay supermercado en el complejo; comprar desayuno y meriendas ahorra bastante con 6 personas.',
      '<b>Cerca:</b> el outlet La Vallée Village y el centro comercial Val d’Europe, a 10 minutos en carro, por si necesitan algo.',
      '<b>Al centro de París el 29:</b> desde la estación Marne-la-Vallée Chessy el RER A va directo a Châtelet–Les Halles en 40 minutos, y de ahí el apartamento está a unos 7 minutos a pie.'
    ],
    tip: 'Son de las fechas más llenas del año: lleguen a la apertura y hagan primero lo más popular, usen la app de Disneyland Paris para ver tiempos de espera y reservar comidas, y consideren Premier Access para Peter Pan, Ratatouille y Big Thunder. Hace frío: gorro, guantes y capas de ropa para los niños.'
  },
  {
    photo: 'assets/foto-paris.jpg',
    place: 'París', who: 'Todos · 29 dic al 1 ene · Año Nuevo',
    xmas: [
      '<b>Mercado de Navidad de las Tullerías (La Magie de Noël):</b> la villa navideña más grande de París, entre el Louvre y la Concordia. Abre hasta el 3 de enero, más o menos de 11:00 a 23:30. Entrada gratis; los juegos (rueda de la fortuna, carruseles) se pagan aparte. Queda a 10 minutos del apartamento del Louvre.',
      '<b>Luces de los Campos Elíseos:</b> los árboles de toda la avenida iluminados hasta principios de enero; el mejor paseo es al anochecer del 31, antes de los fuegos.',
      '<b>Otros mercados:</b> el de La Défense (línea 1 del metro, hasta el 31 de diciembre según las guías) y el de la plaza Saint-Michel, junto a Notre-Dame (hasta el 4 de enero según una guía). El de Notre-Dame cierra el 27 de diciembre, antes de que lleguemos al centro.',
      '<b>Vitrinas animadas:</b> las de las Galerías Lafayette y las de Printemps, una al lado de la otra en el Boulevard Haussmann. A los niños les encantan.',
      '<b>Jardin d’Acclimatation:</b> parque de juegos para niños en el Bois de Boulogne; la línea 1 del metro llega a Les Sablons. Buena opción para la mañana del 31 desde los Campos Elíseos (revisar horario).',
      '<b>Año Nuevo (31):</b> luces proyectadas en el Arco del Triunfo y fuegos a medianoche. Reserven la cena con tiempo: esa noche muchos restaurantes solo tienen menú especial.',
      '<b>1 de enero:</b> salimos al aeropuerto a las 4:00 de la madrugada; el vuelo a Praga es a las 07:10.'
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
    hotel: 'H1 · Apartments du Louvre Le Marais · Rue Étienne Marcel, 2º distrito (29 al 31 dic)',
    nearby: [
      '<b>Ubicación de lujo:</b> están en pleno centro, junto a Les Halles, entre el Louvre y el Marais. Casi todo lo importante queda caminando.',
      '<b>Caminando:</b> Centro Pompidou (5 min), Louvre y Tullerías (10 min), el Marais y la Plaza de los Vosgos (10 min), Notre-Dame y la Sainte-Chapelle (12 min), Pont Neuf y el Sena (8 min).',
      '<b>Rue Montorgueil:</b> a 2 minutos, la calle de mercado más rica de París: panaderías, quesos, crepes y la pastelería Stohrer, la más antigua de la ciudad. Perfecta para el desayuno.',
      '<b>Metro:</b> Étienne Marcel (línea 4) está a 2 minutos y Châtelet–Les Halles, la estación más conectada de París, a 7. Las rutas a cada lugar están arriba, en «En metro y tren».',
      '<b>Galerías Lafayette:</b> 20 minutos caminando por la Ópera, o línea 7 (metro Chaussée d’Antin).',
      '<b>Al apartamento de los Campos Elíseos el 31:</b> con 6 personas y maletas, lo más cómodo es un taxi o van (unos 15–20 minutos). En metro, línea 4 hasta Strasbourg–Saint-Denis y línea 9 hasta Saint-Philippe-du-Roule, a 3 minutos del apartamento.'
    ],
    hotel2: 'H2 · Champs Elysée Arc de Triomphe Apartment · 5 Rue de Courcelles, 8º distrito (31 dic)',
    nearby2: [
      '<b>Ubicación:</b> a pocas cuadras de los Campos Elíseos, perfecto para Año Nuevo: después de los fuegos se regresa caminando.',
      '<b>Caminando:</b> los Campos Elíseos (unos 10 min), el Arco del Triunfo (unos 20 min) y el Parque Monceau, con juegos para los niños (unos 10 min, subiendo por la misma Rue de Courcelles).',
      '<b>Metro:</b> Saint-Philippe-du-Roule (línea 9) y Miromesnil (líneas 9 y 13) quedan a pocos minutos. La noche del 31 cierran algunas estaciones cerca de los Campos Elíseos.',
      '<b>Galerías Lafayette:</b> unos 20 minutos caminando por el Boulevard Haussmann, por si quieren ir el 31 en la mañana.',
      '<b>A CDG el 1 de enero:</b> salimos todos juntos a las 4:00. Christofer vuela a las 06:50 y los demás a las 07:10, los dos desde la terminal 2. Somos 6 con maletas: hace falta una van (tarifa fija de unos 56–65 € más suplementos, 35–45 minutos). Resérvenla con días de anticipación, porque en la madrugada de Año Nuevo casi no hay taxis.'
    ],
    tip: 'El metro es la forma más rápida de moverse; cada persona necesita su tarjeta Navigo Easy o los boletos en el celular. Cuidado con los carteristas en el metro, en la Torre Eiffel y en Montmartre. Muchos museos son gratis para menores de 18. El 1 de enero casi todos los museos y muchas tiendas cierran.'
  },
  {
    photo: 'assets/foto-praga.jpg',
    place: 'Praga', who: '1 al 3 ene',
    xmas: [
      '<b>Mercado de la Plaza de la Ciudad Vieja:</b> el más bonito de Europa para muchos, con el árbol gigante, el belén y las casitas de madera. Sigue abierto hasta el 6 de enero, así que nos toca.',
      '<b>Mercado de la Plaza de Wenceslao:</b> también hasta el 6 de enero, de 10:00 a 22:00. Más comida y menos gente que en la Ciudad Vieja.',
      '<b>Mariánské náměstí:</b> otro mercadito pequeño, al lado de la Ciudad Vieja, abierto hasta el 6 de enero.',
      '<b>Mercado de Havel (Havelské tržiště):</b> mercado tradicional a medio camino entre la Ciudad Vieja y Wenceslao, también con puestos hasta el 6 de enero.',
      '<b>Castillo de Praga:</b> no tiene mercado con puestos, pero hasta el 3 de enero hay un recorrido navideño gratis.',
      '<b>Ojo:</b> los mercados de Náměstí Míru (cerca del hotel) y de Náměstí Republiky cierran el 24 de diciembre. Vayan directo a los del centro.',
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
      '<b>Metro y tranvía:</b> la estación I. P. Pavlova (línea C) y la parada de tranvía Štěpánská están a 3–5 minutos. Compren boletos de 24 o 72 horas; sirven para metro, tranvía y bus.',
      '<b>Caminando:</b> Plaza de Wenceslao y su mercado de Navidad (10 min), Plaza de la Ciudad Vieja y el Reloj Astronómico (20 min), Puente de Carlos (25 min).',
      '<b>Al castillo:</b> el tranvía 22 desde Štěpánská o I. P. Pavlova sube hasta la parada Pražský hrad; así se ahorran la cuesta y bajan caminando por Malá Strana.',
      '<b>Vyšehrad:</b> la fortaleza está a 15 minutos caminando al sur del hotel; un mirador alto y tranquilo sobre el río, con parque para los niños.',
      '<b>Para comer cerca:</b> la zona de Vinohrady, a 10 minutos, tiene muchos restaurantes y cafés buenos y menos turísticos que el centro.',
      '<b>Al aeropuerto el 3:</b> taxi o Uber, unos 30–40 minutos; con 5 personas y maletas, pidan una van. Dejen las maletas en el hotel por la mañana y paseen hasta la hora de salir.'
    ],
    tip: 'La moneda es la corona checa, no el euro: paguen con tarjeta o cambien en casas de cambio confiables, nunca en la calle. El 1 de enero, cuando llegamos, muchos lugares abren tarde o cierran, pero los mercados de Navidad siguen abiertos. Hace mucho frío: ropa térmica.'
  },
  {
    photo: 'assets/foto-madrid.jpg',
    place: 'Madrid', who: '3 al 7 ene',
    xmas: [
      '<b>Ojo:</b> el mercado de Navidad de la Plaza Mayor cierra el 31 de diciembre; cuando lleguemos ya no estará.',
      '<b>Belenes:</b> en Madrid lo típico son los nacimientos. El de la Real Casa de Correos en la Puerta del Sol (hasta el 6 de enero, de 10:00 a 22:00), el de CentroCentro en Cibeles (hasta el 5; cierra los lunes, así que el 4 no abre, y el 5 solo de 10:30 a 13:00) y el napolitano del Palacio Real. Son gratis; a veces hay fila.',
      '<b>La Navideña en la Plaza de España:</b> villa navideña con mercadillo, pista de hielo y un árbol de 14 metros, a 10 min a pie de la Gran Vía. Según la Guía del Ocio abre hasta el 7 de enero (confirmar).',
      '<b>Cortylandia:</b> la fachada animada de El Corte Inglés de la calle Preciados, junto a Sol, con muñecos que se mueven y canciones varias veces al día. Les va a encantar a los niños (revisar horario).',
      '<b>Naviluz:</b> un bus descubierto que recorre las luces de Navidad en la noche y sale de la Plaza de Colón. Este año se llama City Tour Navidad: 20 € adultos y 17 € niños de 7 a 11 años, solo en línea. No funciona el 5 de enero.',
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
    hotel: 'Mola Suites · Calle de Atocha 16, junto a Sol',
    nearby: [
      '<b>Ubicación:</b> en la Plaza de Jacinto Benavente, al lado del Teatro Calderón. Es pleno centro: casi todo se hace caminando.',
      '<b>Caminando:</b> Puerta del Sol y Plaza Mayor (5 min), San Ginés y Mercado de San Miguel (7 min), Gran Vía (11 min), Palacio Real y Museo del Prado (unos 15 min cada uno, en direcciones opuestas).',
      '<b>Metro:</b> Tirso de Molina (línea 1) a 4 minutos y Sol (líneas 1, 2 y 3) a 5.',
      '<b>Llegada el 3 de enero:</b> el vuelo aterriza a las 23:20 en la terminal 4. A esa hora, taxi: tarifa fija de 33 € por carro; para 5 con maletas, dos taxis o una van. Unos 30 minutos.',
      '<b>Al aeropuerto el 7:</b> taxi a la terminal 4 saliendo a las 8:00. En tren también se puede: línea 1 de Tirso de Molina a Atocha (3 paradas) y ahí el Cercanías C-1 o C-10 directo a la T4.'
    ],
    tip: 'El 6 de enero es feriado y muchas tiendas cierran: hagan las compras el 4 o el 5. Los españoles cenan tarde, muchos restaurantes abren para cenar a las 20:30 o 21:00. El hotel queda junto a Sol, la zona con más carteristas: lo de valor, en la habitación. El 7 el vuelo sale a las 11:50 de la T4S: estén en el aeropuerto unas 3 horas antes.'
  }
];

// ---------- Fechas del viaje y modo "Hoy" ----------
// El viaje de un vistazo (pestaña Viaje) y nombres de los aeropuertos.
const legs = [
  { day: 1, free: true, icon: '🇬🇧', place: 'Londres', dates: '22 al 26 dic', who: 'Solo Christofer y Fabián' },
  { day: 6, icon: '🏰', place: 'Disneyland Paris', dates: '26 al 29 dic', who: 'Aquí nos juntamos los seis' },
  { day: 9, icon: '🇫🇷', place: 'París', dates: '29 dic al 1 ene', who: 'Los seis · Año Nuevo' },
  { day: 12, icon: '🇨🇿', place: 'Praga', dates: '1 al 3 ene', who: 'Cinco: Christofer regresa a Guatemala' },
  { day: 15, icon: '🇪🇸', place: 'Madrid', dates: '3 al 7 ene', who: 'Cinco · el 7 volvemos a casa' }
];
const airports = { GUA: 'Guatemala', MAD: 'Madrid', LHR: 'Londres', CDG: 'París', PRG: 'Praga', PMI: 'Palma' };

const TRIP_FIRST = '2026-12-21';
const TRIP_LAST = '2027-01-07';
// Ciudad de cada día para la familia; las tarjetas de Christofer y Fabián (free) son de Londres.
const dayPlace = { 6: 'Disneyland Paris', 7: 'Disneyland Paris', 8: 'Disneyland Paris', 9: 'París', 10: 'París', 11: 'París', 12: 'Praga', 13: 'Praga', 14: 'Praga', 15: 'Madrid', 16: 'Madrid', 17: 'Madrid', 18: 'Madrid' };
const placeOf = (it) => (it.free ? 'Londres' : dayPlace[it.day]);

function isoOf(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// El día 1 es el 21 de diciembre de 2026, cuando salen Christofer y Fabián.
function dayIso(day) {
  return isoOf(new Date(2026, 11, 21 + (day - 1)));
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
  { id: 'p-eta', done: true, title: 'Permiso ETA del Reino Unido para Christofer y Fabián', text: 'Con pasaporte guatemalteco se necesita un permiso electrónico (ETA) para entrar al Reino Unido. Se pide en la app «UK ETA» o en gov.uk, antes de volar el 21.', href: 'https://www.gov.uk/eta', link: 'Pedir el ETA' },
  { id: 'p-eurostar', title: 'Boletos Londres → París de Christofer y Fabián', text: 'Tren Eurostar del sábado 26 de diciembre, desde St Pancras.', href: 'https://www.eurostar.com', link: 'Eurostar' },
  { id: 'p-van-cdg', title: 'Reservar la van al aeropuerto para el 1 de enero a las 4:00', text: 'Para los seis con maletas, del apartamento de los Campos Elíseos a CDG terminal 2. Christofer vuela a las 06:50 y los demás a las 07:10. Reservar con días de anticipación: en la madrugada de Año Nuevo casi no hay taxis.' },
  { id: 'p-mamaison', title: 'Avisar al Mamaison de Praga que llegamos el 1 de enero', text: 'La reserva empieza el 31 y no es reembolsable: que no la cancelen por no llegar esa noche. Llegamos el 1 hacia las 10:30 de la mañana; pedir que la habitación esté lista. Avisar también que seremos 5 y no 6.', href: 'tel:+420221022102', link: 'Llamar al hotel' },
  { id: 'p-kiwi-equipaje', title: 'Revisar el equipaje del vuelo Praga → Madrid', text: 'La reserva de Kiwi.com dice «trasbordo propio: solo puedes llevar un accesorio personal». Revisar en Kiwi qué maletas incluye cada vuelo (Smartwings e Iberia Express) y cómo pasan en Palma: la escala es de solo 1 h 20 min.', href: 'https://www.kiwi.com/es/manage', link: 'Mi reserva en Kiwi' },
  { id: 'p-mola', title: 'Avisar al Mola Suites que llegamos pasada la medianoche', text: 'El vuelo llega a Madrid a las 23:20 del 3 de enero; estaremos en el hotel hacia las 00:30. Confirmar que hay quien nos reciba a esa hora y que somos 5 (3 adultos y 2 niños).' },
  { id: 'p-checkin-ene', title: 'Check-in en línea de los vuelos de enero', text: 'Air France (1 ene, París → Praga) y Smartwings e Iberia Express (3 ene, Praga → Palma → Madrid). Guardar las tarjetas de embarque en el celular: en la escala de Palma no hay tiempo para mostradores.' }
];

const entradas = [
  { group: 'Londres · Christofer y Fabián', items: [
    { id: 'e-wonderland', title: 'Winter Wonderland (Hyde Park)', text: 'Entrada con horario. Cierra el 25.', href: 'https://hydeparkwinterwonderland.com', link: 'Comprar' },
    { id: 'e-skygarden', title: 'Sky Garden', text: 'Gratis, pero solo con reserva.', href: 'https://skygarden.london', link: 'Reservar' },
    { id: 'e-tower', title: 'Torre de Londres', text: 'Para el 23 de diciembre: cierra del 24 al 26.', href: 'https://www.hrp.org.uk/tower-of-london/', link: 'Comprar' },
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
      { name: 'Southbank Centre Winter Market', xmas: 'Casitas de madera junto al Támesis, con comida y vino caliente. Abre hasta principios de enero; cierra el 25.', lat: 51.5058, lng: -0.1166, q: 'Southbank Centre, London' },
      { name: 'Palacio de Buckingham', lat: 51.5014, lng: -0.1419, q: 'Buckingham Palace, London' },
      { name: 'Trafalgar Square y National Gallery', xmas: 'Árbol que regala Noruega, villancicos en las tardes y mercadito de Navidad hasta el 2 de enero.', lat: 51.5080, lng: -0.1281, q: 'Trafalgar Square, London' },
      { name: 'Leicester Square', xmas: 'Mercado de Navidad en la plaza, de 10:00 a 22:00, hasta el 3 de enero. Cierra el 25.', lat: 51.5103, lng: -0.1301 },
      { name: 'Covent Garden', xmas: 'Árbol gigante y decoración navideña; lo más bonito es de noche.', lat: 51.5117, lng: -0.1240 },
      { name: 'Regent Street (luces de Navidad)', xmas: 'Ángeles de luces sobre toda la calle; se ven mejor al anochecer.', lat: 51.5115, lng: -0.1405, q: 'Regent Street, London' },
      { name: 'Winter Wonderland en Hyde Park', xmas: 'La villa navideña más grande de Londres: juegos, pista de hielo, circo y mercado. Hasta el 3 de enero; cierra el 25.', lat: 51.5070, lng: -0.1580, q: 'Hyde Park Winter Wonderland, London' },
      { name: 'Museo de Historia Natural', lat: 51.4967, lng: -0.1764, q: 'Natural History Museum, London' },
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
      { name: 'Stamford Bridge (Chelsea)', lat: 51.4817, lng: -0.1910, q: 'Stamford Bridge, London' },
      { name: 'Dishoom Kensington', food: 'r', cost: 'unas £25–35 por persona', eat: 'Comida india estilo café de Bombay, de lo más querido de Londres. Pidan el black daal, el chicken ruby y el naan con queso. A 15 min a pie del hotel; hay otro en Covent Garden. Reserven o vayan temprano: se hace fila.', lat: 51.50124, lng: -0.19119, q: 'Dishoom Kensington, 4 Derry St, London' },
      { name: 'Flat Iron (Covent Garden)', food: 'r', cost: 'unas £20–25 por persona', eat: 'Casi un solo plato: carne a la plancha con ensalada por unas £15, y al salir regalan un helado. No reservan: uno se anota y avisan.', lat: 51.51083, lng: -0.12410, q: 'Flat Iron, 17-18 Henrietta St, London' },
      { name: 'The Churchill Arms', food: 'r', cost: 'unas £12–16 por plato', eat: 'Pub de 1750 que en Navidad se cubre de arbolitos y luces por fuera: de los más fotografiados de Londres. Adentro sirven comida tailandesa. A 20 min a pie del hotel.', lat: 51.50691, lng: -0.19470, q: 'The Churchill Arms, 119 Kensington Church St, London' },
      { name: 'Rock & Sole Plaice (fish and chips)', food: 'r', cost: 'unas £20–25 por persona', eat: 'Uno de los locales de fish and chips más antiguos de Londres, a 5 min de Covent Garden. Las porciones son grandes: se puede compartir.', lat: 51.51482, lng: -0.12511, q: 'Rock and Sole Plaice, 47 Endell St, London' },
      { name: 'Borough Market', food: 'r', cost: 'unas £8–14 por plato', eat: 'El mercado de comida más famoso de Londres: puestos de todo el mundo para comer de pie. Queda a 15 min a pie de Tower Bridge, perfecto para el almuerzo del 23. Cierra el 25 y el 26; revisar el horario del 24.', lat: 51.50550, lng: -0.09100, q: 'Borough Market, London' },
      { name: 'Bread Ahead (donas rellenas)', food: 'd', cost: 'unas £5 cada una', eat: 'Las donas rellenas más famosas de Londres, dentro de Borough Market. La clásica es la de crema de vainilla.', lat: 51.50578, lng: -0.09043, q: 'Bread Ahead Bakery, Borough Market, London' },
      { name: 'Humble Crumble (Covent Garden)', food: 'd', cost: 'unas £7–10', eat: 'Crumble de manzana caliente con natilla y merengue tostado encima; se hizo famoso en redes. También hay puesto en Borough Market.', lat: 51.51382, lng: -0.12561, q: 'Humble Crumble, 50A Earlham St, London' },
      { name: 'Ben’s Cookies (Covent Garden)', food: 'd', cost: 'unas £3 cada una', eat: 'Galletas grandes recién horneadas, tibias y con trozos de chocolate. Hay otra tienda a 10 min del hotel, junto al metro South Kensington.', lat: 51.51225, lng: -0.12221, q: 'Bens Cookies, 13A The Piazza, Covent Garden, London' },
      { name: 'Peggy Porschen (Belgravia)', food: 'd', cost: 'unas £6–9 por pastel', eat: 'La pastelería rosada más fotografiada de Londres, decorada de Navidad. Cupcakes y pasteles por porción.', lat: 51.49326, lng: -0.15045, q: 'Peggy Porschen, 116 Ebury St, London' },
      { name: 'Primark (Oxford Street)', shop: true, tag: 'muy barato', buy: 'La tienda más grande de Primark en Londres, junto al metro Marble Arch: ropa, pijamas y abrigos baratísimos. Hay otra junto al metro Tottenham Court Road.', lat: 51.51352, lng: -0.15598, q: 'Primark, 499 Oxford St, London' },
      { name: 'Uniqlo (Oxford Street)', shop: true, tag: 'buen precio', buy: 'Ropa básica, térmica (Heattech) y chaquetas livianas de pluma: lo mejor para el frío del viaje. Hay otra en Kensington High Street, a 15 min a pie del hotel.', lat: 51.51466, lng: -0.14543, q: 'Uniqlo, 311 Oxford St, London' },
      { name: 'TK Maxx (Kensington High Street)', shop: true, tag: 'marcas con descuento', buy: 'Ropa y zapatos de marcas conocidas con descuentos de hasta 60 %, tipo outlet: hay que buscar entre los percheros. A 15 min a pie del hotel.', lat: 51.50243, lng: -0.18925, q: 'TK Maxx, 26-40 Kensington High Street, London' },
      { name: 'Lillywhites (Piccadilly Circus)', shop: true, tag: 'deportes con descuento', buy: 'Seis pisos de ropa y zapatos deportivos (Nike, Adidas, Puma) y camisolas de fútbol rebajadas, en plena Piccadilly Circus.', lat: 51.50954, lng: -0.13423, q: 'Lillywhites, 24-36 Regent Street, London' }
    ]
  },
  'Disneyland Paris': {
    city: 'Disneyland Paris',
    label: 'Disney',
    hotels: [
      { name: 'Les Villages Nature Paris', lat: 48.8290, lng: 2.8180, q: 'Villages Nature Paris' }
    ],
    places: [
      { name: 'Disneyland Park (entrada y castillo)', xmas: 'Árbol gigante en Town Square, Main Street decorada y desfile de Navidad. La temporada dura hasta el 6 de enero.', lat: 48.8708, lng: 2.7799, q: 'Disneyland Park, Chessy' },
      { name: 'Disney Adventure World (antes Walt Disney Studios)', xmas: 'World of Frozen celebra su primera Navidad, con decoración y fiesta propia.', lat: 48.8682, lng: 2.7805, q: 'Disney Adventure World, Chessy' },
      { name: 'Disney Village', xmas: 'Luces, música y tiendas navideñas junto al lago; entrada libre.', lat: 48.8696, lng: 2.7845, q: 'Disney Village, Chessy' },
      { name: 'Estación Marne-la-Vallée Chessy (TGV y RER A)', lat: 48.8698, lng: 2.7826, q: 'Gare de Marne-la-Vallée Chessy' },
      { name: 'Val d’Europe (centro comercial)', shop: true, tag: 'centro comercial', buy: 'Centro comercial pegado al outlet, con Primark, Uniqlo, Zara y H&M. Buen lugar para comprar abrigos, guantes y gorros baratos al llegar.', lat: 48.8540, lng: 2.7760, q: 'Val d\'Europe, Serris' },
      { name: 'La Vallée Village (outlet)', shop: true, tag: 'outlet de marcas', buy: 'Más de 100 tiendas de marca con descuentos todo el año: Polo Ralph Lauren, Tommy Hilfiger, Calvin Klein, Lacoste y más. Está a una parada de RER de Disney (estación Val d’Europe). Revisar el horario: suele cerrar el 25 de diciembre y el 1 de enero.', lat: 48.8542, lng: 2.7830, q: 'La Vallée Village, Serris' },
      { name: 'Earl of Sandwich', food: 'r', cost: 'unos 8–15 € por persona', eat: 'Sándwiches calientes recién hechos: lo más barato y rápido de Disney Village. Ideal para cenar al salir del parque.', lat: 48.86892, lng: 2.78617, q: 'Earl of Sandwich, Disney Village, Chessy' },
      { name: 'Annette’s Diner', food: 'r', cost: 'unos 25–40 € por adulto', eat: 'Restaurante estilo años 50 con rocola, hamburguesas y malteadas; a veces los meseros andan en patines. A los niños les encanta. Reserven en la app de Disney.', lat: 48.86969, lng: 2.78365, q: 'Annettes Diner, Disney Village, Chessy' },
      { name: 'Rainforest Cafe', food: 'r', cost: 'unos 25–40 € por adulto', eat: 'Se come dentro de una selva con animales que se mueven y tormentas cada rato. Vale más por la experiencia que por la comida.', lat: 48.86893, lng: 2.78563, q: 'Rainforest Cafe, Disney Village, Chessy' },
      { name: 'Cable Car Bake Shop (Main Street)', food: 'd', cost: 'unos 4–7 €', eat: 'Pastelería de Main Street, dentro de Disneyland Park: muffins, galletas y pasteles con forma de Mickey. Buen lugar para sentarse a media tarde.', lat: 48.87197, lng: 2.77773, q: 'Cable Car Bake Shop, Disneyland Park, Chessy' }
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
      { name: 'Campos Elíseos', xmas: 'Los árboles de toda la avenida iluminados, hasta principios de enero.', lat: 48.8698, lng: 2.3078, q: 'Champs-Élysées, Paris' },
      { name: 'Parque Monceau', lat: 48.8797, lng: 2.3091, q: 'Parc Monceau, Paris' },
      { name: 'Jardin d’Acclimatation', lat: 48.8786, lng: 2.2633, q: 'Jardin d\'Acclimatation, Paris' },
      { name: 'Galerías Lafayette y Printemps', xmas: 'Árbol gigante bajo la cúpula de las Galerías Lafayette y vitrinas animadas en las dos tiendas.', lat: 48.8735, lng: 2.3300, q: 'Galeries Lafayette Haussmann, Paris' },
      { name: 'Mercado de Navidad de las Tullerías', xmas: 'La villa navideña más grande de París. Del 14 de noviembre al 3 de enero, de 11:00 a 23:30. Entrada gratis; los juegos se pagan.', lat: 48.8649, lng: 2.3245, q: 'Jardin des Tuileries, Paris' },
      { name: 'Angelina (chocolate caliente)', food: 'd', cost: 'unos 10 €', eat: 'El chocolate caliente más famoso de París (se llama L’Africain) y el pastel Mont-Blanc. Suele haber fila; hay mostrador para llevar.', lat: 48.8650, lng: 2.3285, q: 'Angelina, 226 Rue de Rivoli, Paris' },
      { name: 'Museo del Louvre', lat: 48.8610, lng: 2.3358, q: 'Musée du Louvre, Paris' },
      { name: 'Rue Montorgueil', lat: 48.8650, lng: 2.3470, q: 'Rue Montorgueil, Paris' },
      { name: 'Centro Pompidou', lat: 48.8606, lng: 2.3522, q: 'Centre Pompidou, Paris' },
      { name: 'Barcos Vedettes du Pont Neuf', lat: 48.8576, lng: 2.3412, q: 'Vedettes du Pont Neuf, Paris' },
      { name: 'Sainte-Chapelle', lat: 48.8554, lng: 2.3450, q: 'Sainte-Chapelle, Paris' },
      { name: 'Notre-Dame', lat: 48.8530, lng: 2.3499, q: 'Cathédrale Notre-Dame de Paris' },
      { name: 'Jardín de Luxemburgo', lat: 48.8462, lng: 2.3372, q: 'Jardin du Luxembourg, Paris' },
      { name: 'Sacré-Cœur y Montmartre', lat: 48.8867, lng: 2.3431, q: 'Basilique du Sacré-Cœur, Paris' },
      { name: 'Mercado de Navidad de La Défense', xmas: 'El mercado con más casitas de la región, al pie del Gran Arco. Según las guías abre hasta el 31 de diciembre (confirmar). La línea 1 del metro llega directo.', lat: 48.8920, lng: 2.2380, q: 'Marché de Noël de La Défense, Parvis de La Défense' },
      { name: 'Mercado de Navidad de Saint-Michel', xmas: 'Mercadito a 5 min de Notre-Dame y la Sainte-Chapelle. Una guía lo da abierto hasta el 4 de enero (confirmar). El de Notre-Dame cierra el 27 de diciembre.', lat: 48.8533, lng: 2.3437, q: 'Place Saint-Michel, Paris' },
      { name: 'Bouillon Chartier', food: 'r', cost: 'unos 20–25 € por persona', eat: 'Comedor de 1896 donde los meseros de chaleco anotan la cuenta en el mantel. Comida francesa clásica muy barata: entradas desde 2 € y platos de 9 a 15 €. No reservan: lleguen antes de las 12:00 o de las 19:00. Abre todos los días.', lat: 48.87191, lng: 2.34304, q: 'Bouillon Chartier, 7 Rue du Faubourg Montmartre, Paris' },
      { name: 'Le Relais de l’Entrecôte', food: 'r', cost: 'unos 30–35 € por persona', eat: 'Solo sirven un plato: ensalada y carne con papas fritas y su salsa secreta, y repiten las papas. A 10 min a pie del H2. No reservan: lleguen a la apertura.', lat: 48.86809, lng: 2.30284, q: 'Le Relais de l Entrecote, 15 Rue Marbeuf, Paris' },
      { name: 'L’As du Fallafel', food: 'r', cost: 'unos 9–12 € por persona', eat: 'El falafel más famoso de París, en el barrio del Marais. Se pide para llevar en la ventanilla y se come caminando. A 15 min a pie del H1. Cierra el viernes en la noche y el sábado.', lat: 48.85742, lng: 2.35906, q: 'L As du Fallafel, 34 Rue des Rosiers, Paris' },
      { name: 'Breizh Café (Montorgueil)', food: 'r', cost: 'unos 15–25 € por persona', eat: 'Las crepas más famosas de París: saladas de trigo sarraceno (galettes) y dulces con caramelo salado. A 4 min a pie del H1. Conviene reservar.', lat: 48.86693, lng: 2.34738, q: 'Breizh Café Montorgueil, 14 Rue des Petits Carreaux, Paris' },
      { name: 'Stohrer (pastelería de 1730)', food: 'd', cost: 'unos 5–8 € por pastel', eat: 'La pastelería más antigua de París, a 3 min a pie del H1. Aquí se inventó el baba al ron; prueben también el éclair de chocolate.', lat: 48.86491, lng: 2.34676, q: 'Stohrer, 51 Rue Montorgueil, Paris' },
      { name: 'Ladurée (Campos Elíseos)', food: 'd', cost: 'unos 3 € cada macaron', eat: 'Los macarons más famosos de París, en su salón de los Campos Elíseos, a 10 min a pie del H2. Una cajita de 6 es buen recuerdo.', lat: 48.87087, lng: 2.30319, q: 'Ladurée, 75 Avenue des Champs-Élysées, Paris' },
      { name: 'Berthillon (helados)', food: 'd', cost: 'unos 4–7 €', eat: 'Los helados más famosos de París, en la Isla de San Luis, detrás de Notre-Dame. Cierra lunes y martes; revisar el horario de fin de año.', lat: 48.85171, lng: 2.35673, q: 'Berthillon, 31 Rue Saint-Louis en l Île, Paris' },
      { name: 'Carette (Trocadero)', food: 'd', cost: 'unos 9–12 €', eat: 'Chocolate caliente espeso con crema batida, frente a la vista de la Torre Eiffel. Perfecto la noche del 29. Para llevar sale más barato que sentados.', lat: 48.86369, lng: 2.28730, q: 'Carette, 4 Place du Trocadéro, Paris' },
      { name: 'Westfield Forum des Halles', shop: true, tag: 'centro comercial', buy: 'Centro comercial bajo tierra con H&M, Zara, Bershka, Pull&Bear, Nike y Lego, a 5 min a pie del H1. Abre también los domingos.', lat: 48.86196, lng: 2.34726, q: 'Westfield Forum des Halles, Paris' },
      { name: 'Uniqlo (Rue de Rivoli)', shop: true, tag: 'buen precio', buy: 'Ropa térmica y chaquetas de pluma, a 8 min a pie del H1. La tienda grande de París está en Ópera (17 Rue Scribe).', lat: 48.85969, lng: 2.34424, q: 'Uniqlo, 67 Rue de Rivoli, Paris' },
      { name: 'Decathlon (La Madeleine)', shop: true, tag: 'deportes, muy barato', buy: 'Marca francesa de ropa deportiva y de frío muy barata: guantes, gorros, térmicas y chaquetas impermeables.', lat: 48.86930, lng: 2.32552, q: 'Decathlon Paris La Madeleine, 23 Boulevard de la Madeleine, Paris' },
      { name: 'Monoprix (Campos Elíseos)', shop: true, tag: 'buen precio', buy: 'Supermercado francés con ropa de marca propia, de buena calidad y precio, sobre todo para niños. A 8 min a pie del H2 y abre hasta tarde.', lat: 48.87054, lng: 2.30639, q: 'Monoprix, 52 Avenue des Champs-Élysées, Paris' }
    ]
  },
  'Praga': {
    city: 'Praha',
    label: 'Praga',
    hotels: [
      { name: 'Mamaison Residence Downtown Prague', lat: 50.0765, lng: 14.4262, q: 'Mamaison Residence Downtown Prague, Na Rybníčku 5, Praha' }
    ],
    places: [
      { name: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', xmas: 'El mercado más grande de Praga, con el árbol gigante y el belén. Hasta el 6 de enero, de 10:00 a 22:00.', lat: 50.0873, lng: 14.4211, q: 'Staroměstské náměstí, Praha' },
      { name: 'Mercado de Mariánské náměstí', xmas: 'Mercadito pequeño al lado de la Ciudad Vieja; según lo que encontramos, hasta el 6 de enero (revisar).', lat: 50.0873, lng: 14.4166, q: 'Mariánské náměstí, Praha' },
      { name: 'Plaza de Wenceslao y su mercado', xmas: 'Mercado en la parte baja de la plaza, hasta el 6 de enero, de 10:00 a 22:00. La parte alta está en obras.', lat: 50.0846, lng: 14.4233, q: 'Václavské náměstí, Praha' },
      { name: 'Barrio Judío (Josefov)', lat: 50.0902, lng: 14.4174, q: 'Starý židovský hřbitov, Praha' },
      { name: 'Puente de Carlos', lat: 50.0865, lng: 14.4114, q: 'Karlův most, Praha' },
      { name: 'Muro de John Lennon', lat: 50.0862, lng: 14.4067, q: 'Lennonova zeď, Praha' },
      { name: 'Iglesia de San Nicolás (Malá Strana)', lat: 50.0880, lng: 14.4034, q: 'Kostel svatého Mikuláše, Malostranské náměstí, Praha' },
      { name: 'Castillo de Praga y Catedral de San Vito', lat: 50.0909, lng: 14.4003, q: 'Pražský hrad, Praha' },
      { name: 'Callejón del Oro', lat: 50.0921, lng: 14.4035, q: 'Zlatá ulička, Praha' },
      { name: 'Funicular de Petřín (abajo)', lat: 50.0812, lng: 14.4053, q: 'Lanová dráha na Petřín, Újezd, Praha' },
      { name: 'Torre mirador de Petřín y laberinto', lat: 50.0835, lng: 14.3951, q: 'Petřínská rozhledna, Praha' },
      { name: 'Fortaleza de Vyšehrad', lat: 50.0645, lng: 14.4180, q: 'Vyšehrad, Praha' },
      { name: 'Zoológico de Praga', lat: 50.1170, lng: 14.4060, q: 'Zoo Praha' },
      { name: 'Mercado de Havel (Havelské tržiště)', xmas: 'Mercado tradicional entre la Ciudad Vieja y la Plaza de Wenceslao, con puestos navideños hasta el 6 de enero.', lat: 50.0848, lng: 14.4203, q: 'Havelské tržiště, Praha' },
      { name: 'Lokál Dlouhááá', food: 'r', cost: 'unas 250–350 Kč por plato (10–14 €)', eat: 'Cervecería checa adonde van los praguenses: svíčková (carne en salsa de crema, unas 295 Kč), goulash y queso frito. A 5 min de la Plaza de la Ciudad Vieja. Reserven.', lat: 50.09066, lng: 14.42577, q: 'Lokál Dlouhááá, Dlouhá 33, Praha' },
      { name: 'Havelská Koruna', food: 'r', cost: 'unas 130–200 Kč por plato (5–8 €)', eat: 'Comedor de autoservicio con comida checa casera, de lo más barato del centro. Se toma bandeja, se escoge y se paga al salir. Cierra temprano en la noche (revisar horario).', lat: 50.08548, lng: 14.42169, q: 'Havelská Koruna, Havelská 21, Praha' },
      { name: 'Café Louvre', food: 'r', cost: 'unas 250–400 Kč por plato (10–16 €)', eat: 'Café histórico de 1902 adonde iban Kafka y Einstein. Desayunos, comida checa y un chocolate caliente espeso. A 12 min a pie del hotel.', lat: 50.08210, lng: 14.41855, q: 'Café Louvre, Národní 22, Praha' },
      { name: 'Cukrárna Myšák (pastelería)', food: 'd', cost: 'unas 100–170 Kč (4–7 €)', eat: 'Pastelería histórica de 1911, a 8 min a pie del hotel. Prueben el větrník (profiterol de caramelo) y la copa de helado Myšák.', lat: 50.08123, lng: 14.42474, q: 'Cukrárna Myšák, Vodičkova 31, Praha' },
      { name: 'Ovocný Světozor (helados y pasteles)', food: 'd', cost: 'desde 45 Kč (2 €)', eat: 'La heladería y pastelería popular de los praguenses, en el pasaje Světozor, junto a la Plaza de Wenceslao. Helado, pasteles y pancitos checos (chlebíčky) baratos.', lat: 50.08175, lng: 14.42513, q: 'Ovocný Světozor, Vodičkova 39, Praha' },
      { name: 'Good Food (trdelník)', food: 'd', cost: 'unas 120–200 Kč (5–8 €)', eat: 'El trdelník (rollo de canela a la brasa) relleno de helado o chocolate, camino al Puente de Carlos. En los mercados de Navidad sale más barato.', lat: 50.08614, lng: 14.41804, q: 'Good Food Coffee and Bakery, Karlova, Praha' },
      { name: 'Primark (Plaza de Wenceslao)', shop: true, tag: 'muy barato', buy: 'Primark de varios pisos en la parte alta de la Plaza de Wenceslao, a 8 min a pie del hotel.', lat: 50.08091, lng: 14.42875, q: 'Primark, Václavské náměstí 47, Praha' },
      { name: 'Calle Na Příkopě (Zara, H&M, New Yorker)', shop: true, tag: 'marcas conocidas', buy: 'La calle de tiendas entre la Plaza de Wenceslao y Náměstí Republiky: Zara, H&M, New Yorker y Reserved, una junto a la otra.', lat: 50.08528, lng: 14.42480, q: 'Na Příkopě 15, Praha' },
      { name: 'Palladium', shop: true, tag: 'centro comercial', buy: 'El centro comercial del centro, con unas 170 tiendas: H&M, Reserved, Marks & Spencer y más. Junto al metro Náměstí Republiky.', lat: 50.08924, lng: 14.42904, q: 'Palladium, Náměstí Republiky 1, Praha' },
      { name: 'Fashion Arena Prague Outlet', shop: true, tag: 'outlet', buy: 'El outlet más grande del país: Nike, Adidas, Puma, Levi’s y más de 100 marcas con descuento. Metro A hasta Depo Hostivař y de ahí el bus gratis del outlet (unos 35 min en total). Queda lejos del centro: solo si les sobra medio día.', lat: 50.07495, lng: 14.53901, q: 'Fashion Arena Prague Outlet, Zamenhofova 440, Praha', far: true }
    ]
  },
  'Madrid': {
    city: 'Madrid',
    label: 'Madrid',
    hotels: [
      { name: 'Mola Suites', lat: 40.4142, lng: -3.7038, q: 'Mola Suites, Calle de Atocha 16, Madrid' }
    ],
    places: [
      { name: 'Puerta del Sol y belén de la Real Casa de Correos', xmas: 'Árbol gigante de luces en la plaza y belén gratis en la Real Casa de Correos, de 10:00 a 22:00, hasta el 6 de enero.', lat: 40.4167, lng: -3.7036, q: 'Puerta del Sol, Madrid' },
      { name: 'Cortylandia (El Corte Inglés de Preciados)', xmas: 'Fachada animada con muñecos y canciones varias veces al día (revisar horario).', lat: 40.4185, lng: -3.7055, q: 'El Corte Inglés Preciados, Madrid' },
      { name: 'Chocolatería San Ginés', food: 'd', cost: 'unos 6 €', eat: 'El chocolate con churros más famoso de Madrid, desde 1894. Abre casi a toda hora; en la tarde hay fila, pero avanza rápido.', lat: 40.4170, lng: -3.7068, q: 'Chocolatería San Ginés, Madrid' },
      { name: 'Plaza Mayor', lat: 40.4155, lng: -3.7074 },
      { name: 'Mercado de San Miguel', food: 'r', cost: 'unos 4–12 € por tapa', eat: 'Mercado de 1916 con puestos de tapas, mariscos y dulces. Es bonito pero es lo más caro de la lista: mejor para picar algo que para llenarse.', lat: 40.4154, lng: -3.7090 },
      { name: 'Palacio Real', lat: 40.4180, lng: -3.7143 },
      { name: 'Catedral de la Almudena', lat: 40.4157, lng: -3.7146 },
      { name: 'Templo de Debod', lat: 40.4240, lng: -3.7178 },
      { name: 'Gran Vía (Callao)', lat: 40.4200, lng: -3.7058, q: 'Plaza del Callao, Madrid' },
      { name: 'Cibeles y belén de CentroCentro', xmas: 'Belén gratis dentro del Palacio de Cibeles, hasta el 5 de enero. Cierra los lunes (el 4 no abre) y el 5 solo abre de 10:30 a 13:00.', lat: 40.4193, lng: -3.6920, q: 'CentroCentro, Plaza de Cibeles, Madrid' },
      { name: 'Puerta de Alcalá', lat: 40.4200, lng: -3.6887 },
      { name: 'Museo del Prado', lat: 40.4138, lng: -3.6921 },
      { name: 'Parque del Retiro y Palacio de Cristal', lat: 40.4150, lng: -3.6835, q: 'Palacio de Cristal, Parque del Retiro, Madrid' },
      { name: 'Plaza de Colón (sale el Naviluz)', xmas: 'De aquí sale el bus de las luces de Navidad. No funciona el 5 de enero.', lat: 40.4250, lng: -3.6905, q: 'Plaza de Colón, Madrid' },
      { name: 'Estadio Santiago Bernabéu', lat: 40.4531, lng: -3.6883 },
      { name: 'La Navideña (Plaza de España)', xmas: 'Villa navideña con más de 35 casetas, pista de hielo y un árbol de 14 metros. Según la Guía del Ocio abre hasta el 7 de enero (confirmar).', lat: 40.4233, lng: -3.7122, q: 'Plaza de España, Madrid' },
      { name: 'Casa Labra', food: 'r', cost: 'unos 8–10 € por persona', eat: 'Taberna de 1860 a un paso de Sol. Se pide en la barra: croquetas y tajada de bacalao rebozado, a unos 2 € la pieza. Se come de pie.', lat: 40.41718, lng: -3.70460, q: 'Casa Labra, Calle de Tetuán 12, Madrid' },
      { name: 'La Campana (bocadillo de calamares)', food: 'r', cost: 'unos 4–5 € el bocadillo', eat: 'El bocadillo de calamares, lo más típico de Madrid, a la par de la Plaza Mayor. Se come de pie o caminando.', lat: 40.41492, lng: -3.70679, q: 'La Campana, Calle de las Botoneras 6, Madrid' },
      { name: 'Museo del Jamón (Calle Mayor)', food: 'r', cost: 'desde 2–4 € el bocadillo', eat: 'Bar lleno de jamones colgados. Bocadillos y raciones de jamón muy baratos, para comer en la barra.', lat: 40.41634, lng: -3.70540, q: 'Museo del Jamón, Calle Mayor 7, Madrid' },
      { name: 'La Mallorquina', food: 'd', cost: 'unos 2 € cada una', eat: 'Pastelería de 1894 en plena Puerta del Sol. La napolitana de crema recién hecha es un clásico; para Reyes venden roscón.', lat: 40.41660, lng: -3.70490, q: 'La Mallorquina, Puerta del Sol 8, Madrid' },
      { name: 'Casa Mira (turrón)', food: 'd', cost: 'unos 10–15 € un trozo (al peso)', eat: 'Turrón artesanal desde 1842, el dulce típico de la Navidad española. Buen recuerdo para llevar a casa.', lat: 40.41646, lng: -3.69927, q: 'Casa Mira, Carrera de San Jerónimo 30, Madrid' },
      { name: 'Primark (Gran Vía)', shop: true, tag: 'muy barato', buy: 'El Primark más famoso de España: cinco pisos en un edificio histórico de la Gran Vía. Vayan temprano; en la tarde se llena.', lat: 40.42031, lng: -3.70315, q: 'Primark, Gran Vía 32, Madrid' },
      { name: 'Zara (Plaza de España)', shop: true, tag: 'marca española', buy: 'Una de las tiendas Zara más grandes del mundo, junto a La Navideña. Zara es española y aquí suele costar menos que en América. En la Gran Vía 32–34 hay otro Zara, Mango y Pull&Bear juntos.', lat: 40.42367, lng: -3.71079, q: 'Zara, Plaza de España 19, Madrid' },
      { name: 'Lefties (Calle de la Montera)', shop: true, tag: 'muy barato', buy: 'La marca económica de los dueños de Zara: mismo estilo, a precios tipo Primark. Entre Sol y la Gran Vía.', lat: 40.41858, lng: -3.70244, q: 'Lefties, Calle de la Montera 25, Madrid' },
      { name: 'Las Rozas Village (outlet)', shop: true, tag: 'outlet de marcas', buy: 'Outlet al aire libre con más de 100 marcas (Polo Ralph Lauren, Tommy Hilfiger, The North Face, Armani) con descuentos de hasta 60 %. Queda a 30–40 min de Madrid: hay un bus del outlet (Shopping Express; costaba 16 € ida y vuelta por adulto, confirmar) y buses desde el intercambiador de Moncloa.', lat: 40.51850, lng: -3.90100, q: 'Las Rozas Village, Calle Juan Ramón Jiménez 3, Las Rozas', far: true },
      { name: 'Las Rozas The Style Outlets', shop: true, tag: 'outlet', buy: 'Otro outlet a 1 km de Las Rozas Village, más económico: Adidas y otras marcas deportivas y de moda. Se pueden visitar los dos en la misma salida.', lat: 40.51780, lng: -3.88850, q: 'Las Rozas The Style Outlets, Las Rozas de Madrid', far: true }
    ]
  }
};

const directionsUrl = (p, city) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.q || `${p.name}, ${city}`)}&travelmode=transit`;

// ---------- Metro y tren: líneas, rutas desde el hotel, precios y traslados ----------
// Colores oficiales de cada línea: [nombre, fondo, texto].
const LN = {
  // Londres
  picc: ['Piccadilly', '#003688', '#fff'], dist: ['District', '#00782a', '#fff'], circ: ['Circle', '#ffd300', '#1d1642'], north: ['Northern', '#111', '#fff'], euro: ['Eurostar', '#0a1e5a', '#ffd200'], b74: ['Bus 74', '#dc241f', '#fff'], b9: ['Bus 9', '#dc241f', '#fff'],
  // París
  m1: ['M 1', '#ffcd00', '#1d1642'], m2: ['M 2', '#003ca6', '#fff'], m3: ['M 3', '#837902', '#fff'], m4: ['M 4', '#cf009e', '#fff'], m9: ['M 9', '#b6bd00', '#1d1642'],
  rerA: ['RER A', '#e2231a', '#fff'], rerB: ['RER B', '#5291ce', '#fff'], busFr: ['Bus', '#4a4a6a', '#fff'], b2231: ['Bus 2231', '#1f7a6d', '#fff'], tgv: ['TGV', '#8d1b3d', '#fff'],
  p22: ['Bus 22', '#1f7a6d', '#fff'], p29: ['Bus 29', '#1f7a6d', '#fff'], p38: ['Bus 38', '#1f7a6d', '#fff'], p52: ['Bus 52', '#1f7a6d', '#fff'], p69: ['Bus 69', '#1f7a6d', '#fff'], p72: ['Bus 72', '#1f7a6d', '#fff'],
  // Praga
  pA: ['Metro A', '#00a562', '#fff'], pC: ['Metro C', '#cf003d', '#fff'], t22: ['Tranvía 22', '#7a1f2b', '#fff'], b112: ['Bus 112', '#00629b', '#fff'], t59: ['Trolebús 59', '#00629b', '#fff'], trenCz: ['Trenes', '#1a4d8f', '#fff'],
  // Madrid
  ml1: ['L1', '#38a3dc', '#fff'], ml2: ['L2', '#e0292f', '#fff'], ml3: ['L3', '#ffd000', '#1d1642'], ml4: ['L4', '#824100', '#fff'], ml5: ['L5', '#96bf0d', '#1d1642'],
  ml7: ['L7', '#f96611', '#fff'], ml8: ['L8', '#f373b7', '#1d1642'], ml10: ['L10', '#005aa9', '#fff'], mlR: ['R', '#ffffff', '#1d1642'], cerc: ['Cercanías', '#e20714', '#fff'], b203: ['Exprés Aeropuerto', '#f2b600', '#1d1642'], b001: ['Bus 001 gratis', '#0072ce', '#fff'],
  walk: ['A pie', '#e9e4fb', '#1d1642']
};

// ref = nombre del lugar en el mapa, para armar el enlace de la ruta en Google Maps.
const transit = {
  'Londres': {
    intro: 'La estación del hotel es <b>Gloucester Road</b>, a 5 minutos a pie, con tres líneas: Piccadilly (azul oscuro), District (verde) y Circle (amarilla). En los andenes, «eastbound» es hacia el centro.',
    tickets: [
      '<b>Cómo se paga:</b> no hay que comprar boleto. Cada uno toca su tarjeta sin contacto o su celular (Apple Pay o Google Pay) en el lector amarillo al entrar <b>y también al salir</b>, siempre con la misma tarjeta. Cada persona usa la suya.',
      '<b>Precio por viaje:</b> en zona 1, donde está casi todo, £3.10 en hora pico (lunes a viernes de 6:30 a 9:30 y de 16:00 a 19:00) y £3.00 el resto del tiempo. Si entran a la zona 2 (Camden, Stamford Bridge), £3.60 y £3.10.',
      '<b>Tope por día:</b> por más viajes que hagan, no pagan más de £8.90 al día en zonas 1 y 2, sumando metro y bus.',
      '<b>Bus rojo:</b> unas £1.75 por viaje (revisar), con transbordos gratis durante una hora. Solo se toca al subir y no aceptan efectivo.',
      '<b>Buses útiles desde el hotel:</b> el 74 (parada Ashburn Gardens, sobre Cromwell Road) va a South Kensington, Harrods, Hyde Park Corner y Marble Arch. El 9 (frente a la estación High Street Kensington) va al Royal Albert Hall, Hyde Park Corner, Piccadilly Circus y Trafalgar Square. Desde el segundo piso se ve la ciudad. Están marcados con una B en el mapa.',
      '<b>Tarjeta Oyster:</b> solo vale la pena si su tarjeta cobra comisión en el extranjero. Cuesta £7 y se recarga en las máquinas; las tarifas son las mismas.',
      '<b>App:</b> TfL Go o Citymapper dicen qué tren tomar y avisan si una línea está cerrada.'
    ],
    groups: [{
      from: 'Desde el hotel · estación Gloucester Road',
      routes: [
        { to: 'Big Ben, Parlamento y Abadía de Westminster', ref: 'Big Ben y Parlamento', lines: ['dist', 'circ'], how: 'hacia el este, 5 paradas hasta <b>Westminster</b>. Se sale frente al Big Ben.', time: '12 min' },
        { to: 'London Eye y mercado de Southbank', ref: 'London Eye', lines: ['dist', 'circ'], how: 'hasta <b>Westminster</b> y cruzar el puente a pie (8 min).', time: '20 min' },
        { to: 'Palacio de Buckingham', ref: 'Palacio de Buckingham', lines: ['picc'], how: '4 paradas hasta <b>Green Park</b> y 8 min a pie cruzando el parque.', time: '18 min' },
        { to: 'Trafalgar Square y National Gallery', ref: 'Trafalgar Square y National Gallery', lines: ['dist', 'circ'], how: '6 paradas hasta <b>Embankment</b> y 5 min a pie.', time: '20 min' },
        { to: 'Regent Street, Oxford Street y Carnaby', ref: 'Regent Street (luces de Navidad)', lines: ['picc'], how: '5 paradas hasta <b>Piccadilly Circus</b>.', time: '12 min' },
        { to: 'Leicester Square, Soho y Chinatown', ref: 'Leicester Square', lines: ['picc'], how: '6 paradas hasta <b>Leicester Square</b>.', time: '14 min' },
        { to: 'Covent Garden', ref: 'Covent Garden', lines: ['picc'], how: '7 paradas hasta <b>Covent Garden</b>. La estación solo tiene ascensores y se llena: también pueden bajarse en Leicester Square y caminar 5 min.', time: '16 min' },
        { to: 'Winter Wonderland en Hyde Park', ref: 'Winter Wonderland en Hyde Park', lines: ['picc'], how: '3 paradas hasta <b>Hyde Park Corner</b> y 5 min a pie.', time: '12 min' },
        { to: 'Harrods', ref: 'Harrods', lines: ['picc'], how: '2 paradas hasta <b>Knightsbridge</b>.', time: '5 min' },
        { to: 'Museos de Historia Natural, Ciencia y V&A', ref: 'Museo de Historia Natural', lines: ['walk'], how: '10 min por Cromwell Road; o una parada hasta South Kensington.', time: '10 min' },
        { to: 'Palacio de Kensington', ref: 'Palacio de Kensington', lines: ['circ'], how: 'tren hacia Edgware Road, 1 parada hasta <b>High Street Kensington</b> y 10 min a pie; o 20 min caminando desde el hotel.', time: '15 min' },
        { to: 'Notting Hill y Portobello Road', ref: 'Notting Hill y Portobello Road', lines: ['circ'], how: 'tren hacia Edgware Road, 2 paradas hasta <b>Notting Hill Gate</b> y 8 min a pie.', time: '15 min' },
        { to: 'British Museum', ref: 'British Museum', lines: ['picc'], how: '8 paradas hasta <b>Holborn</b> y 8 min a pie.', time: '25 min' },
        { to: 'Catedral de St Paul’s', ref: 'Catedral de St Paul’s', lines: ['dist', 'circ'], how: '9 paradas hasta <b>Mansion House</b> y 5 min a pie.', time: '25 min' },
        { to: 'Sky Garden', ref: 'Sky Garden', lines: ['dist', 'circ'], how: '11 paradas hasta <b>Monument</b> y 3 min a pie.', time: '27 min' },
        { to: 'Torre de Londres y Tower Bridge', ref: 'Torre de Londres', lines: ['dist', 'circ'], how: '12 paradas hasta <b>Tower Hill</b>. Se sale frente a la torre.', time: '30 min' },
        { to: 'King’s Cross St Pancras (andén 9¾ y Eurostar)', ref: 'King’s Cross St Pancras (andén 9¾ y Eurostar)', lines: ['picc'], how: '10 paradas, directo, hasta <b>King’s Cross St Pancras</b>.', time: '25 min' },
        { to: 'Camden Market', ref: 'Camden Market', lines: ['picc', 'north'], how: 'Piccadilly hasta Leicester Square; ahí Northern hacia el norte (Edgware o High Barnet), 6 paradas hasta <b>Camden Town</b>.', time: '30 min' },
        { to: 'Stamford Bridge (Chelsea)', ref: 'Stamford Bridge (Chelsea)', lines: ['dist'], how: 'hacia el oeste, en un tren que diga Wimbledon, 3 paradas hasta <b>Fulham Broadway</b>.', time: '10 min' }
      ]
    }],
    trips: [
      '<b>De Heathrow al hotel (22 dic):</b> la línea Piccadilly sale de la misma terminal 5 y llega directo a Gloucester Road, sin cambios, en unos 45 minutos. Cuesta £5.90 por persona; un taxi cuesta bastante más (unas £60–90).',
      '<b>Del hotel al Eurostar (26 dic):</b> Piccadilly directo a King’s Cross St Pancras, 25 minutos, £3.00. Eurostar pide llegar entre 60 y 90 minutos antes por el control de pasaportes; revisen la hora límite en su boleto.'
    ],
    notes: [
      '<b>24 de diciembre:</b> el metro empieza a reducirse desde las 18:00 y termina más temprano de lo normal. Si van a la misa de medianoche, el regreso es en taxi o Uber.',
      '<b>25 de diciembre:</b> no hay metro, buses ni trenes en todo Londres. Todo se hace a pie.',
      '<b>26 de diciembre:</b> el metro vuelve con horario reducido y puede haber líneas cerradas. Revisen TfL Go en la mañana y salgan con margen al Eurostar; el plan B es un taxi (unos 30 minutos).'
    ]
  },
  'Disneyland Paris': {
    intro: 'Aquí casi no se usa tren: los dos parques, Disney Village y la estación <b>Marne-la-Vallée Chessy</b> están pegados y todo se camina. El tren sirve para llegar, para ir de compras y para irse a París.',
    tickets: [
      '<b>Bus del hotel a los parques:</b> es la línea <b>2231</b>, un bus público que va de la parada Villages Nature a la estación de los parques (Chessy Sud) en unos 20 minutos. Se paga con un boleto Bus-Tram, 2,05 € por persona. En junio pasaba cada 30 minutos (cada 20 en la mañana), desde las 6:00; confirmen el horario de diciembre en recepción.',
      '<b>Ojo con el regreso:</b> en junio los últimos buses salían de la estación (Chessy Sud, andén K) pasada la medianoche; confirmen el de diciembre antes de quedarse a los fuegos. El plan B es un taxi o Uber, unos 15 minutos; con 6 personas, pidan una van.',
      '<b>Tren RER A:</b> es el mismo boleto de París, 2,55 € por adulto y 1,30 € los niños de 4 a 9 años, sin importar la distancia.',
      '<b>Cómo se paga:</b> igual que en París, con tarjeta Navigo Easy o desde el celular. Los detalles están en la tarjeta de París.'
    ],
    groups: [{
      from: 'Desde el hotel · Les Villages Nature',
      routes: [
        { to: 'Disneyland Park, Disney Adventure World y Disney Village', ref: 'Disneyland Park (entrada y castillo)', lines: ['b2231'], how: 'desde la parada Villages Nature hasta el final, <b>Chessy Sud</b>, pegado a la estación Marne-la-Vallée Chessy; las entradas de los dos parques están a 3 min a pie.', time: '20 min' },
        { to: 'Val d’Europe y outlet La Vallée Village', ref: 'Val d’Europe (centro comercial)', lines: ['rerA'], how: 'desde Marne-la-Vallée Chessy, 1 parada hasta <b>Val d’Europe</b>. El outlet queda a 10 min a pie, pasando el centro comercial.', time: '5 min' },
        { to: 'Centro de París', lines: ['rerA'], how: 'directo desde Marne-la-Vallée Chessy hasta <b>Châtelet–Les Halles</b>. Es el inicio de la línea, así que hay asiento.', time: '40 min' }
      ]
    }],
    trips: [
      '<b>Del aeropuerto CDG al hotel (26 dic) · taxi o van:</b> unos 45 minutos y aproximadamente 80–100 €. Con niños y maletas después de dos vuelos, es lo más cómodo.',
      '<b>CDG · tren TGV:</b> 10 minutos de la terminal 2 a Marne-la-Vallée Chessy, entre 17 y 35 € por persona. Hay pocos al día y el boleto es para una hora fija (SNCF Connect), así que es arriesgado si el vuelo se atrasa. De la estación al hotel, bus o taxi.',
      '<b>CDG · Magical Shuttle:</b> bus directo a Disney, 24 € por adulto y 11 € por niño de 3 a 11 años, cerca de una hora. Solo con tarjeta. Según los horarios de junio, deja en la estación de Chessy y en los hoteles Disney, no en Villages Nature: de la estación al hotel, bus 2231 o taxi. El último salía del aeropuerto a las 19:45.',
      '<b>CDG · trenes RER:</b> RER B hasta Châtelet–Les Halles y ahí RER A hasta Marne-la-Vallée Chessy. Es lo más barato (boleto de aeropuerto, 14 € por adulto), pero toma 1 h 20 y es pesado con maletas.',
      '<b>Christofer y Fabián desde el Eurostar (26 dic):</b> llegan a Gare du Nord. Ahí RER B o D, 1 parada hasta Châtelet–Les Halles, y RER A (dirección Marne-la-Vallée Chessy) hasta el final. Unos 55 minutos, 2,55 € cada uno.',
      '<b>A París (29 dic):</b> RER A directo a Châtelet–Les Halles, 40 minutos, 2,55 € por adulto. La estación es enorme: sigan los letreros «Sortie» hacia Forum des Halles; de ahí el apartamento está a 7 minutos a pie. Con 6 personas y maletas, comparen con una van (unos 45–60 minutos).'
    ]
  },
  'París': {
    intro: 'Del primer apartamento (29 al 31 dic), el metro más cercano es <b>Étienne Marcel</b> (línea 4, a 2 min); <b>Réaumur–Sébastopol</b> (línea 3) y <b>Châtelet</b> (línea 1) quedan a 5–7 min. Del apartamento de Año Nuevo, <b>Saint-Philippe-du-Roule</b> (línea 9, a 3 min). En el andén, fíjense en el nombre de la última estación: esa es la «dirección».',
    tickets: [
      '<b>Boleto de metro, tren y RER:</b> 2,55 € por viaje. Sirve para todos los cambios de metro y RER que hagan falta durante 2 horas, a cualquier parte menos a los aeropuertos. Incluye Disney y Versalles.',
      '<b>Niños:</b> de 4 a 9 años pagan 1,30 €. Menores de 4 viajan gratis. Desde los 10 años pagan como adulto.',
      '<b>Cómo se paga:</b> ya no existen los boletos de cartón. Cada persona necesita su propia tarjeta Navigo Easy (cuesta 2 €, en máquinas y ventanillas) y se le cargan los boletos; o se compran en el celular con la app Île-de-France Mobilités (en iPhone, también desde Wallet). Una tarjeta no se puede compartir en el mismo viaje, y los niños con media tarifa necesitan la suya.',
      '<b>Bus y tranvía:</b> es otro boleto, de 2,05 €. El de metro no sirve en el bus ni al revés.',
      '<b>Buses útiles:</b> el 29 pasa a la vuelta del primer apartamento y va al Marais y a la Ópera; el 72 va de Châtelet a la Torre Eiffel por la orilla del Sena; el 69 pasa por el Louvre y el Museo de Orsay hasta el Campo de Marte; el 22 va del apartamento de Año Nuevo al Arco del Triunfo y al Trocadero. Son más lentos que el metro, pero se ve la ciudad. Las paradas están marcadas con una B en el mapa.',
      '<b>Pase de un día (Navigo Jour):</b> 12,30 € con viajes sin límite, sin aeropuertos. Conviene desde 5 viajes en el día.',
      '<b>Aeropuertos:</b> boleto especial de 14 € por adulto.',
      '<b>App:</b> Bonjour RATP o Citymapper. Los precios son los de 2026 y pueden subir el 1 de enero.'
    ],
    groups: [{
      from: 'H1 · Desde el apartamento del Louvre · 29 al 31 dic',
      routes: [
        { to: 'Trocadero y Torre Eiffel', ref: 'Trocadero (vista de la torre)', lines: ['m4', 'm9'], how: 'línea 4 desde Étienne Marcel (dirección Porte de Clignancourt), 2 paradas hasta Strasbourg–Saint-Denis; ahí línea 9 (dirección Pont de Sèvres) hasta <b>Trocadéro</b>. Se sale frente a la mejor vista y se baja caminando a la torre (10 min).', time: '30 min' },
        { to: 'Arco del Triunfo', ref: 'Arco del Triunfo', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Charles de Gaulle–Étoile</b>.', time: '25 min' },
        { to: 'Campos Elíseos', ref: 'Campos Elíseos', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Franklin D. Roosevelt</b> o <b>George V</b>.', time: '20 min' },
        { to: 'Jardin d’Acclimatation', ref: 'Jardin d’Acclimatation', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Les Sablons</b> y 8 min a pie.', time: '35 min' },
        { to: 'Galerías Lafayette y Printemps', ref: 'Galerías Lafayette y Printemps', lines: ['m3'], how: 'desde Réaumur–Sébastopol (dirección Pont de Levallois), 5 paradas hasta <b>Havre–Caumartin</b>.', time: '15 min' },
        { to: 'Parque Monceau', ref: 'Parque Monceau', lines: ['m3'], how: 'desde Réaumur–Sébastopol (dirección Pont de Levallois) hasta <b>Villiers</b> y 5 min a pie.', time: '25 min' },
        { to: 'Sacré-Cœur y Montmartre', ref: 'Sacré-Cœur y Montmartre', lines: ['m4', 'm2'], how: 'línea 4 desde Étienne Marcel (dirección Porte de Clignancourt), 6 paradas hasta Barbès–Rochechouart; ahí línea 2 (dirección Porte Dauphine), 1 parada hasta <b>Anvers</b>. El funicular para subir se paga con un boleto de metro.', time: '20 min' },
        { to: 'Notre-Dame y Sainte-Chapelle', ref: 'Notre-Dame', lines: ['m4'], how: 'desde Étienne Marcel (dirección Bagneux), 3 paradas hasta <b>Cité</b>; o 12 min caminando.', time: '8 min' },
        { to: 'Jardín de Luxemburgo', ref: 'Jardín de Luxemburgo', lines: ['m4'], how: 'desde Étienne Marcel (dirección Bagneux), 5 paradas hasta <b>Odéon</b> y 6 min a pie.', time: '15 min' },
        { to: 'Louvre, Tullerías y Angelina', ref: 'Museo del Louvre', lines: ['walk'], how: '10 a 15 min; o línea 1 desde Châtelet, 3 paradas hasta Tuileries.', time: '12 min' },
        { to: 'Rue Montorgueil, Centro Pompidou y Pont Neuf', ref: 'Centro Pompidou', lines: ['walk'], how: 'todo queda entre 2 y 10 min del apartamento.', time: '5 min' }
      ]
    }, {
      from: 'H2 · Desde el apartamento de los Campos Elíseos · 31 dic',
      routes: [
        { to: 'Campos Elíseos', ref: 'Campos Elíseos', lines: ['walk'], how: 'unas cuadras hacia el sur, por la Rue La Boétie.', time: '10 min' },
        { to: 'Trocadero y Torre Eiffel', ref: 'Trocadero (vista de la torre)', lines: ['m9'], how: 'desde Saint-Philippe-du-Roule (dirección Pont de Sèvres), 4 paradas hasta <b>Trocadéro</b>.', time: '10 min' },
        { to: 'Galerías Lafayette y Printemps', ref: 'Galerías Lafayette y Printemps', lines: ['m9'], how: 'desde Saint-Philippe-du-Roule (dirección Mairie de Montreuil), 4 paradas hasta <b>Chaussée d’Antin–La Fayette</b>.', time: '10 min' },
        { to: 'Arco del Triunfo', ref: 'Arco del Triunfo', lines: ['m9', 'm1'], how: 'línea 9, 1 parada hasta Franklin D. Roosevelt; ahí línea 1 (dirección La Défense), 2 paradas hasta <b>Charles de Gaulle–Étoile</b>. O 20 min caminando.', time: '15 min' },
        { to: 'Louvre y Tullerías', ref: 'Museo del Louvre', lines: ['m9', 'm1'], how: 'línea 9, 1 parada hasta Franklin D. Roosevelt; ahí línea 1 (dirección Château de Vincennes) hasta <b>Tuileries</b> o <b>Palais Royal</b>.', time: '15 min' },
        { to: 'Parque Monceau', ref: 'Parque Monceau', lines: ['walk'], how: 'subiendo por la misma Rue de Courcelles.', time: '10 min' }
      ]
    }],
    trips: [
      '<b>Cambio de apartamento (31 dic):</b> en metro, línea 4 desde Étienne Marcel hasta Strasbourg–Saint-Denis y ahí línea 9 (dirección Pont de Sèvres) hasta Saint-Philippe-du-Roule, unos 25 minutos. Con 6 personas y maletas es más cómodo un taxi o van (15–20 minutos).',
      '<b>Al aeropuerto CDG (1 ene, 4:00):</b> salimos los seis juntos. A esa hora todavía no hay RER al aeropuerto: tiene que ser una van reservada con anticipación (tarifa fija de unos 56–65 € más suplementos). Los recoge en la puerta y llega en 35–45 minutos.',
      '<b>Terminales:</b> el vuelo a Praga de Air France sale de la 2F. El de Christofer es de Iberia: revisar la terminal en su tarjeta de embarque. Todas las de la terminal 2 se conectan caminando.'
    ],
    notes: [
      '<b>Noche del 31:</b> cierran varias estaciones alrededor de los Campos Elíseos desde la tarde. Desde el apartamento se va y se regresa a pie, así que no dependen del metro.',
      '<b>Transporte gratis en Año Nuevo:</b> otros años ha sido gratis desde las 17:00 del 31 hasta el mediodía del 1. Para este año todavía no lo encontré confirmado: revisen la app.',
      '<b>Carteristas:</b> en el metro, mochilas al frente y celulares guardados al abrir y cerrar las puertas.'
    ]
  },
  'Praga': {
    intro: 'Lo más útil es el <b>tranvía 22</b>: pasa por las paradas <b>Štěpánská</b> e <b>I. P. Pavlova</b>, a 3–5 minutos del hotel, y sube al castillo, a Malá Strana y a Petřín. El metro más cercano es <b>I. P. Pavlova</b> (línea C, roja).',
    tickets: [
      '<b>Un solo boleto para todo:</b> sirve en metro, tranvía, bus y trolebús, con cambios, durante el tiempo que dice. 30 minutos: 39 Kč. 90 minutos: 50 Kč. 24 horas: 150 Kč. 72 horas: 350 Kč. En la app son un poco más baratos (36, 46, 140 y 340 Kč).',
      '<b>Niños:</b> los menores de 15 años viajan gratis. Desde los 6 años hay que poder comprobar la edad: lleven la foto del pasaporte en el celular.',
      '<b>Cómo se paga:</b> con tarjeta sin contacto en las máquinas dentro de los tranvías y en las estaciones de metro, o con la app PID Lítačka. Un boleto por adulto.',
      '<b>Ojo con el boleto de papel:</b> hay que marcarlo en la maquinita amarilla la primera vez que se usa. Sin marcar no vale y la multa es alta.',
      '<b>Qué conviene:</b> para los tres adultos, el de 72 horas cubre toda la estadía, incluido el viaje al aeropuerto. Si van a caminar casi todo, salen mejor los boletos sueltos de 30 minutos.',
      '<b>Funicular de Petřín:</b> reabrió en septiembre de 2026 con vagones nuevos y ahora lleva boleto aparte, de unos 90–100 Kč por viaje (revisar); el boleto normal no sirve. Funciona de 7:00 a 22:15, cada 10 minutos.'
    ],
    groups: [{
      from: 'Desde el hotel · Mamaison Residence',
      routes: [
        { to: 'Castillo de Praga, Catedral de San Vito y Callejón del Oro', ref: 'Castillo de Praga y Catedral de San Vito', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Pražský hrad</b> y 5 min a pie. Se llega por arriba, sin cuesta, y se baja caminando.', time: '20 min' },
        { to: 'Malá Strana: San Nicolás y Muro de John Lennon', ref: 'Iglesia de San Nicolás (Malá Strana)', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Malostranské náměstí</b> (San Nicolás) o <b>Tyršův dům</b> (Muro de Lennon, 5 min a pie; de regreso esa parada se llama Pražské Jezulátko).', time: '15 min' },
        { to: 'Petřín: funicular, torre mirador y laberinto', ref: 'Funicular de Petřín (abajo)', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Újezd</b>; de ahí sale el funicular.', time: '12 min' },
        { to: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercados', ref: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', lines: ['pC', 'pA'], how: 'línea C desde I. P. Pavlova, 1 parada hasta Muzeum; ahí línea A (dirección Nemocnice Motol), 2 paradas hasta <b>Staroměstská</b> y 5 min a pie. O 20 min caminando.', time: '15 min' },
        { to: 'Barrio Judío y Puente de Carlos', ref: 'Puente de Carlos', lines: ['pC', 'pA'], how: 'igual, hasta <b>Staroměstská</b>: el Barrio Judío está a 3 min y el puente a 6 min a pie.', time: '15 min' },
        { to: 'Plaza de Wenceslao y su mercado', ref: 'Plaza de Wenceslao y su mercado', lines: ['walk'], how: '10 min; o línea C, 1 parada hasta Muzeum.', time: '10 min' },
        { to: 'Fortaleza de Vyšehrad', ref: 'Fortaleza de Vyšehrad', lines: ['pC'], how: 'desde I. P. Pavlova (dirección Háje), 1 parada hasta <b>Vyšehrad</b> y 10 min a pie.', time: '15 min' },
        { to: 'Zoológico de Praga', ref: 'Zoológico de Praga', lines: ['pC', 'b112'], how: 'línea C (dirección Letňany), 5 paradas hasta Nádraží Holešovice; ahí bus 112 hasta el final, <b>Zoo Praha-Troja</b>.', time: '40 min' }
      ]
    }],
    trips: [
      '<b>Aeropuerto ↔ hotel en transporte público (1 y 3 ene):</b> trolebús 59 entre el aeropuerto y la estación Nádraží Veleslavín; ahí metro A hasta Muzeum y línea C, 1 parada, hasta I. P. Pavlova. Unos 55 minutos con un boleto de 90 minutos (50 Kč por adulto, los niños gratis).',
      '<b>Con maletas:</b> Uber, Bolt o taxi, 30–40 minutos y aproximadamente 600–900 Kč; para 5 personas pidan una van. Sale poco más que el transporte público y es puerta a puerta.',
      '<b>Horas:</b> el 1 llegamos a las 09:05 a la terminal 2. El 3 el vuelo sale a las 18:00: salir del hotel a las 15:00.'
    ],
    notes: [
      '<b>1 de enero:</b> es feriado y el transporte funciona con horario de domingo, con menos frecuencia.',
      '<b>Tranvía de regreso:</b> el 22 de vuelta al hotel dice Nádraží Hostivař o Nádraží Strašnice; bájense en Štěpánská o I. P. Pavlova.'
    ]
  },
  'Madrid': {
    intro: 'El hotel está en pleno centro: Sol, la Plaza Mayor, la Gran Vía, el Palacio Real y el Prado se recorren a pie. Para lo demás, el metro: <b>Sol</b> (líneas 1, 2 y 3) queda a 5 minutos y <b>Tirso de Molina</b> (línea 1), a 4.',
    tickets: [
      '<b>Tarjeta Multi:</b> es una tarjeta roja recargable que cuesta 2,50 € en las máquinas de cualquier estación. <b>Se puede compartir</b>: una sola sirve para los cinco, pasándola una vez por persona.',
      '<b>10 viajes:</b> 7,30 € con el descuento vigente (el precio normal es 12,20 €; revisar en la máquina). Sirve en metro y en los buses de la ciudad. Es lo que más conviene: se carga en la tarjeta Multi y se reparte entre todos.',
      '<b>Boleto sencillo:</b> de 1,50 a 2,00 € según cuántas estaciones sean.',
      '<b>Niños:</b> los menores de 4 años no pagan.',
      '<b>Bus gratis:</b> las líneas 001 y 002 no se pagan. La 001 va de Atocha a Moncloa por el Paseo del Prado, Cibeles, toda la Gran Vía y Plaza de España. Las paradas están marcadas con una B en el mapa.',
      '<b>Aeropuerto en metro:</b> se paga un suplemento de 3 € por persona, además del viaje.',
      '<b>Abono turístico:</b> viajes sin límite, incluido el aeropuerto: 10,30 € por 1 día, 17,50 € por 2, 23,10 € por 3, 27,80 € por 4 y 33,40 € por 5. Es personal y solo conviene si usan mucho el metro.'
    ],
    groups: [{
      from: 'Desde el hotel · Mola Suites',
      routes: [
        { to: 'Puerta del Sol, Plaza Mayor, San Ginés, Cortylandia y Mercado de San Miguel', ref: 'Puerta del Sol y belén de la Real Casa de Correos', lines: ['walk'], how: 'Sol y la Plaza Mayor quedan a 5 min; San Ginés, el Mercado de San Miguel y Cortylandia, a 7–8 min.', time: '5–8 min' },
        { to: 'Gran Vía', ref: 'Gran Vía (Callao)', lines: ['walk'], how: 'cruzando Sol y subiendo por la calle Preciados hasta Callao.', time: '11 min' },
        { to: 'Palacio Real y Catedral de la Almudena', ref: 'Palacio Real', lines: ['walk', 'ml2'], how: '15 min por la Plaza Mayor y la Calle Mayor. En metro: de <b>Sol</b>, 1 parada hasta <b>Ópera</b> y 5 min a pie.', time: '15 min' },
        { to: 'Museo del Prado', ref: 'Museo del Prado', lines: ['walk'], how: 'bajando por la calle de las Huertas, que es peatonal, hasta el Paseo del Prado.', time: '16 min' },
        { to: 'Cibeles y Puerta de Alcalá', ref: 'Cibeles y belén de CentroCentro', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas: 2 paradas hasta <b>Banco de España</b> (Cibeles) o 3 hasta <b>Retiro</b> (Puerta de Alcalá). A pie son unos 20 min.', time: '12 min' },
        { to: 'Parque del Retiro', ref: 'Parque del Retiro y Palacio de Cristal', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas, 3 paradas hasta <b>Retiro</b>, en la entrada del parque.', time: '15 min' },
        { to: 'Templo de Debod', ref: 'Templo de Debod', lines: ['ml3'], how: 'de <b>Sol</b>, dirección Moncloa, 2 paradas hasta <b>Plaza de España</b> y 8 min a pie.', time: '20 min' },
        { to: 'Plaza de Colón (sale el Naviluz)', ref: 'Plaza de Colón (sale el Naviluz)', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas, 2 paradas hasta <b>Banco de España</b> y 10 min a pie subiendo por el Paseo de Recoletos.', time: '20 min' },
        { to: 'Estadio Santiago Bernabéu', ref: 'Estadio Santiago Bernabéu', lines: ['ml1', 'ml10'], how: 'de <b>Sol</b> o <b>Tirso de Molina</b>, línea 1 dirección Pinar de Chamartín hasta <b>Tribunal</b>; ahí línea 10 hacia el norte, 4 paradas hasta <b>Santiago Bernabéu</b>, frente al estadio.', time: '25 min' },
        { to: 'Cabalgata de Reyes (5 ene)', lines: ['ml1', 'ml10'], how: 'el desfile baja por la Castellana, de Nuevos Ministerios a Cibeles. Línea 1 hasta <b>Tribunal</b> y línea 10 hacia el norte, 2 paradas, hasta <b>Gregorio Marañón</b>. También sirven <b>Rubén Darío</b> (línea 5) y <b>Colón</b> (línea 4). Las estaciones de Cibeles se llenan o cierran.', time: '20 min' }
      ]
    }],
    trips: [
      '<b>Del aeropuerto al llegar (3 ene):</b> el vuelo de Iberia Express aterriza a las 23:20 en la terminal 4. A esa hora, con niños y maletas, lo mejor es el taxi: tarifa fija de 33 € por carro hasta el hotel. El metro (línea 8) funciona hasta la 1:30, pero son dos cambios.',
      '<b>Al aeropuerto en tren (7 ene):</b> del hotel, línea 1 de Tirso de Molina a Atocha (3 paradas). De ahí, el Cercanías C-1 o C-10 va directo a la T4 desde Atocha (29 min), Recoletos, Nuevos Ministerios (22 min) y Chamartín (15 min). Cuesta 2,60 € por persona (revisar), sin suplemento. El boleto se compra en las máquinas rojas de Renfe; la tarjeta Multi no sirve. Ojo: no pasa por Sol.',
      '<b>En bus:</b> el Exprés Aeropuerto sale de Atocha y de Cibeles las 24 horas, tarda unos 40 minutos y cuesta 5 € por persona; se paga al subir.',
      '<b>En taxi:</b> tarifa fija de 33 € por carro (no por persona) entre el centro y el aeropuerto. Para 5 con maletas, dos taxis o una van.',
      '<b>Ojo con la T4S:</b> el vuelo sale de la T4S, que es otro edificio. Se registra en la T4 y después de seguridad se toma un trenecito interno: cuenten 25–30 minutos más. Con el vuelo a las 11:50, estén en la T4 a las 8:50.'
    ],
    notes: [
      '<b>6 de enero:</b> es feriado y el metro funciona con horario de festivo, con menos frecuencia.',
      '<b>App:</b> la oficial de Metro de Madrid o Citymapper.'
    ]
  }
};

// Estaciones cercanas a los lugares. Coordenadas de los datos oficiales de cada red (TfL, IDFM, PID, CRTM).
// kind: M metro (por defecto), T tranvía, R tren, B bus. q = sufijo para buscar la estación en Google Maps.
const stations = {
  'Londres': { q: ' Underground Station, London', list: [
      { name: 'Gloucester Road', lat: 51.49432, lng: -0.18266, lines: ['picc', 'dist', 'circ'], note: 'La estación del hotel, a 5 min a pie.' },
      { name: 'Earl’s Court', lat: 51.49206, lng: -0.19338, lines: ['picc', 'dist'], note: 'También a 5 min del hotel.' },
      { name: 'South Kensington', lat: 51.49409, lng: -0.17414, lines: ['picc', 'dist', 'circ'], note: 'Museos de Historia Natural, Ciencia y V&A.' },
      { name: 'Westminster', lat: 51.50132, lng: -0.12486, lines: ['dist', 'circ'], note: 'Big Ben, Abadía de Westminster y London Eye.' },
      { name: 'Green Park', lat: 51.50695, lng: -0.14279, lines: ['picc'], note: 'Palacio de Buckingham.' },
      { name: 'Embankment', lat: 51.50706, lng: -0.12267, lines: ['dist', 'circ'], note: 'Trafalgar Square y National Gallery.' },
      { name: 'Piccadilly Circus', lat: 51.51005, lng: -0.1338, lines: ['picc'], note: 'Regent Street, Oxford Street y Carnaby.' },
      { name: 'Leicester Square', lat: 51.51139, lng: -0.12843, lines: ['picc', 'north'], note: 'Soho y Chinatown. Aquí se cambia a la Northern para Camden.' },
      { name: 'Covent Garden', lat: 51.51309, lng: -0.12444, lines: ['picc'], note: 'Covent Garden. Solo tiene ascensores y se llena.' },
      { name: 'Hyde Park Corner', lat: 51.50303, lng: -0.15244, lines: ['picc'], note: 'Winter Wonderland y Hyde Park.' },
      { name: 'Knightsbridge', lat: 51.50167, lng: -0.16051, lines: ['picc'], note: 'Harrods.' },
      { name: 'High Street Kensington', lat: 51.50106, lng: -0.19279, lines: ['circ', 'dist'], note: 'Palacio de Kensington.' },
      { name: 'Notting Hill Gate', lat: 51.50913, lng: -0.1961, lines: ['circ', 'dist'], note: 'Notting Hill y Portobello Road.' },
      { name: 'Holborn', lat: 51.51758, lng: -0.12047, lines: ['picc'], note: 'British Museum.' },
      { name: 'Mansion House', lat: 51.51212, lng: -0.09401, lines: ['dist', 'circ'], note: 'Catedral de St Paul’s.' },
      { name: 'Monument', lat: 51.5107, lng: -0.08597, lines: ['dist', 'circ'], note: 'Sky Garden.' },
      { name: 'Tower Hill', lat: 51.50997, lng: -0.07655, lines: ['dist', 'circ'], note: 'Torre de Londres y Tower Bridge.' },
      { name: 'King’s Cross St Pancras', lat: 51.53066, lng: -0.12319, lines: ['picc'], note: 'Eurostar a París y andén 9¾.' },
      { name: 'Camden Town', lat: 51.53929, lng: -0.14274, lines: ['north'], note: 'Camden Market.' },
      { name: 'Fulham Broadway', lat: 51.48008, lng: -0.19542, lines: ['dist'], note: 'Stamford Bridge (Chelsea).' },
      { name: 'St Pancras International', lat: 51.5318, lng: -0.1262, lines: ['euro'], note: 'De aquí sale el tren Eurostar a París el 26. Está pegada al metro King’s Cross St Pancras.', kind: 'R', q: 'St Pancras International, London' },
      { name: 'Ashburn Gardens', lat: 51.4949, lng: -0.1853, lines: ['b74'], note: 'Parada de bus sobre Cromwell Road, a unos 4 min del hotel (posición aproximada). El 74 va a South Kensington, Knightsbridge (Harrods), Hyde Park Corner, Marble Arch y Baker Street.', kind: 'B', q: 'Ashburn Gardens bus stop, Cromwell Road, London' },
      { name: 'High Street Kensington (bus)', lat: 51.5008, lng: -0.1921, lines: ['b9'], note: 'Frente a la estación de metro. El 9 pasa por el Royal Albert Hall, Knightsbridge, Hyde Park Corner, Green Park, Piccadilly Circus y Trafalgar Square.', kind: 'B', q: 'High Street Kensington Station bus stop, London' }
  ] },
  'Disneyland Paris': { q: ' RER, France', list: [
      { name: 'Val d’Europe', lat: 48.85494, lng: 2.7728, lines: ['rerA'], note: 'Centro comercial Val d’Europe y outlet La Vallée Village.', kind: 'R' },
      { name: 'Marne-la-Vallée Chessy', lat: 48.86918, lng: 2.78291, lines: ['rerA', 'tgv'], note: 'La estación de los parques. RER A a París y TGV al aeropuerto.', kind: 'R', q: 'Gare de Marne-la-Vallée Chessy' },
      { name: 'Chessy Sud · andén K', lat: 48.86561, lng: 2.78288, lines: ['b2231'], note: 'De aquí sale el bus 2231 al hotel, unos 20 min. Está junto a la estación de tren.', kind: 'B', q: '48.86561,2.78288' },
      { name: 'Villages Nature (bus)', lat: 48.83131, lng: 2.80566, lines: ['b2231'], note: 'Parada del hotel. El bus 2231 va a la estación de los parques. Pregunten en recepción cuál parada queda más cerca de su casita.', kind: 'B', q: '48.83131,2.80566' }
  ] },
  'París': { q: ' métro, Paris', list: [
      { name: 'Étienne Marcel', lat: 48.86369, lng: 2.3493, lines: ['m4'], note: 'La del apartamento del Louvre, a 2 min.' },
      { name: 'Réaumur–Sébastopol', lat: 48.86619, lng: 2.35212, lines: ['m3', 'm4'], note: 'A 5 min del apartamento. Línea 3 a Galerías Lafayette y Parque Monceau.' },
      { name: 'Châtelet', lat: 48.85815, lng: 2.34784, lines: ['m1', 'm4'], note: 'A 7 min del apartamento. Línea 1 a los Campos Elíseos y el Arco del Triunfo.' },
      { name: 'Châtelet–Les Halles', lat: 48.86175, lng: 2.34698, lines: ['rerA', 'rerB'], note: 'RER A a Disney y RER B al aeropuerto.', kind: 'R' },
      { name: 'Strasbourg–Saint-Denis', lat: 48.86934, lng: 2.35385, lines: ['m4', 'm9'], note: 'Cambio de la línea 4 a la 9 para ir al Trocadero.' },
      { name: 'Trocadéro', lat: 48.86347, lng: 2.28763, lines: ['m9'], note: 'La mejor vista de la Torre Eiffel; la torre queda a 10 min a pie.' },
      { name: 'Charles de Gaulle–Étoile', lat: 48.87451, lng: 2.2959, lines: ['m1'], note: 'Arco del Triunfo.' },
      { name: 'George V', lat: 48.87193, lng: 2.30081, lines: ['m1'], note: 'Campos Elíseos, parte alta.' },
      { name: 'Franklin D. Roosevelt', lat: 48.86894, lng: 2.30971, lines: ['m1', 'm9'], note: 'Campos Elíseos. Cambio entre las líneas 1 y 9.' },
      { name: 'Saint-Philippe-du-Roule', lat: 48.87277, lng: 2.31056, lines: ['m9'], note: 'La del apartamento de Año Nuevo, a 3 min.' },
      { name: 'Les Sablons', lat: 48.87995, lng: 2.27138, lines: ['m1'], note: 'Jardin d’Acclimatation, a 8 min a pie.' },
      { name: 'Havre–Caumartin', lat: 48.87362, lng: 2.32758, lines: ['m3', 'm9'], note: 'Galerías Lafayette y Printemps.' },
      { name: 'Chaussée d’Antin–La Fayette', lat: 48.87313, lng: 2.33373, lines: ['m9'], note: 'Galerías Lafayette, viniendo en la línea 9.' },
      { name: 'Villiers', lat: 48.88138, lng: 2.31586, lines: ['m3', 'm2'], note: 'Parque Monceau, a 5 min a pie.' },
      { name: 'Barbès–Rochechouart', lat: 48.88369, lng: 2.34982, lines: ['m4', 'm2'], note: 'Cambio de la línea 4 a la 2 para Montmartre.' },
      { name: 'Anvers', lat: 48.88287, lng: 2.34415, lines: ['m2'], note: 'Sacré-Cœur y el funicular de Montmartre.' },
      { name: 'Cité', lat: 48.85506, lng: 2.34718, lines: ['m4'], note: 'Notre-Dame y Sainte-Chapelle.' },
      { name: 'Odéon', lat: 48.85208, lng: 2.33999, lines: ['m4'], note: 'Jardín de Luxemburgo, a 6 min a pie.' },
      { name: 'Tuileries', lat: 48.86458, lng: 2.32966, lines: ['m1'], note: 'Mercado de Navidad de las Tullerías y Angelina.' },
      { name: 'Palais Royal–Musée du Louvre', lat: 48.86258, lng: 2.33647, lines: ['m1'], note: 'Museo del Louvre.' },
      { name: 'Gare du Nord', lat: 48.88075, lng: 2.35719, lines: ['rerB', 'm4'], note: 'Llegada del Eurostar. RER B al aeropuerto.', kind: 'R' },
      { name: 'Sébastopol–Étienne Marcel (bus)', lat: 48.86356, lng: 2.35061, lines: ['p29'], note: 'A la vuelta del apartamento del Louvre. El 29 va al Centro Pompidou, el Marais, la Plaza de los Vosges y Bastille; en sentido contrario, a la Ópera y las Galerías Lafayette (parada Havre–Haussmann).', kind: 'B', q: '48.86356,2.35061' },
      { name: 'Grenier Saint-Lazare (bus)', lat: 48.86287, lng: 2.35421, lines: ['p38'], note: 'A 4 min del apartamento. El 38 (dirección Porte d’Orléans) va a Châtelet, la Isla de la Cité (Notre-Dame y Sainte-Chapelle) y el Jardín de Luxemburgo.', kind: 'B', q: '48.86287,2.35421' },
      { name: 'Châtelet (bus)', lat: 48.85841, lng: 2.34884, lines: ['p72', 'p69'], note: 'El 72 va por la orilla del Sena: Louvre, Concorde, Grand Palais y Pont d’Iéna, al pie de la Torre Eiffel. El 69 pasa por el Louvre y el Museo de Orsay y termina en el Campo de Marte, detrás de la torre.', kind: 'B', q: '48.85841,2.34884' },
      { name: 'Pont d’Iéna (bus)', lat: 48.86093, lng: 2.29196, lines: ['p72'], note: 'Entre la Torre Eiffel y el Trocadero. El 72 regresa a Châtelet por la orilla del Sena.', kind: 'B', q: '48.86093,2.29196' },
      { name: 'Champ de Mars (bus)', lat: 48.85506, lng: 2.2968, lines: ['p69'], note: 'Detrás de la Torre Eiffel. El 69 regresa al Louvre, Châtelet y el Marais.', kind: 'B', q: '48.85506,2.2968' },
      { name: 'Saint-Philippe-du-Roule (bus)', lat: 48.87341, lng: 2.31015, lines: ['p52'], note: 'Junto al apartamento de Año Nuevo. El 52 va al Arco del Triunfo; en sentido contrario, a la Madeleine y la Ópera.', kind: 'B', q: '48.87341,2.31015' },
      { name: 'Haussmann–Courcelles (bus)', lat: 48.87509, lng: 2.30796, lines: ['p22', 'p52'], note: 'A 2 min del apartamento de Año Nuevo. El 22 va directo al Arco del Triunfo y al Trocadero, con la mejor vista de la Torre Eiffel.', kind: 'B', q: '48.87509,2.30796' }
  ] },
  'Praga': { q: ', Praha', list: [
      { name: 'I. P. Pavlova', lat: 50.07488, lng: 14.43064, lines: ['pC', 't22'], note: 'El metro del hotel, a 5 min. También para el tranvía 22.' },
      { name: 'Štěpánská', lat: 50.0756, lng: 14.4234, lines: ['t22'], note: 'La parada de tranvía más cercana al hotel, a 3 min.', kind: 'T' },
      { name: 'Muzeum', lat: 50.07965, lng: 14.43205, lines: ['pC', 'pA'], note: 'Cambio entre las líneas C y A. Plaza de Wenceslao.' },
      { name: 'Staroměstská', lat: 50.08862, lng: 14.41645, lines: ['pA'], note: 'Plaza de la Ciudad Vieja, Barrio Judío y Puente de Carlos.' },
      { name: 'Malostranské náměstí', lat: 50.08799, lng: 14.40442, lines: ['t22'], note: 'Iglesia de San Nicolás y Malá Strana.', kind: 'T' },
      { name: 'Újezd', lat: 50.08115, lng: 14.40476, lines: ['t22'], note: 'Funicular de Petřín.', kind: 'T' },
      { name: 'Vyšehrad', lat: 50.06146, lng: 14.43031, lines: ['pC'], note: 'Fortaleza de Vyšehrad, a 10 min a pie.' },
      { name: 'Nádraží Holešovice', lat: 50.10905, lng: 14.43939, lines: ['pC', 'b112'], note: 'Aquí se cambia al bus 112 para el zoológico.' },
      { name: 'Pražský hrad', lat: 50.0934, lng: 14.3988, lines: ['t22'], note: 'Castillo de Praga, a 5 min a pie. Se llega por arriba, sin cuesta.', kind: 'T' },
      { name: 'Tyršův dům', lat: 50.08419, lng: 14.40447, lines: ['t22'], note: 'Muro de John Lennon, a 5 min a pie. Antes se llamaba Hellichova; de regreso la parada se llama Pražské Jezulátko.', kind: 'T' },
      { name: 'Zoo Praha-Troja', lat: 50.11675, lng: 14.41174, lines: ['b112'], note: 'Zoológico de Praga. Final del bus 112.', kind: 'B' },
      { name: 'Hlavní nádraží', lat: 50.08387, lng: 14.43466, lines: ['pC', 'trenCz'], note: 'Estación central de trenes, a una parada de Muzeum. Solo hace falta para una excursión fuera de Praga.', kind: 'R' },
      { name: 'Nádraží Veleslavín', lat: 50.09573, lng: 14.34691, lines: ['pA', 't59'], note: 'Aquí se cambia del metro A al trolebús 59 que va al aeropuerto. Queda al oeste, fuera de la vista inicial del mapa.', kind: 'B' }
  ] },
  'Madrid': { q: ' Metro, Madrid', list: [
      { name: 'Sol', lat: 40.41685, lng: -3.70326, lines: ['ml1', 'ml2', 'ml3'], note: 'A 5 min del hotel. Puerta del Sol, Cortylandia, San Ginés, Plaza Mayor y Mercado de San Miguel.' },
      { name: 'Tirso de Molina', lat: 40.41232, lng: -3.70452, lines: ['ml1'], note: 'La más cercana al hotel, a 4 min. Línea 1 hacia Atocha o hacia Sol y Gran Vía.' },
      { name: 'Ópera', lat: 40.41809, lng: -3.70937, lines: ['ml2', 'ml5', 'mlR'], note: 'Palacio Real y Catedral de la Almudena.' },
      { name: 'Plaza de España', lat: 40.42377, lng: -3.71101, lines: ['ml3', 'ml10'], note: 'Templo de Debod, a 8 min a pie.' },
      { name: 'Callao', lat: 40.42012, lng: -3.70566, lines: ['ml3', 'ml5'], note: 'Gran Vía.' },
      { name: 'Gran Vía', lat: 40.42001, lng: -3.70249, lines: ['ml1', 'ml5'], note: 'Gran Vía.' },
      { name: 'Banco de España', lat: 40.41913, lng: -3.69482, lines: ['ml2'], note: 'Cibeles y Museo del Prado.' },
      { name: 'Retiro', lat: 40.42031, lng: -3.68624, lines: ['ml2'], note: 'Parque del Retiro y Puerta de Alcalá.' },
      { name: 'Estación del Arte', lat: 40.40885, lng: -3.69249, lines: ['ml1'], note: 'Museo del Prado, a 10 min a pie.' },
      { name: 'Colón', lat: 40.42542, lng: -3.69101, lines: ['ml4'], note: 'Plaza de Colón (Naviluz) y Cabalgata de Reyes.' },
      { name: 'Rubén Darío', lat: 40.43316, lng: -3.68954, lines: ['ml5'], note: 'Buen lugar para ver la Cabalgata de Reyes.' },
      { name: 'Gregorio Marañón', lat: 40.43801, lng: -3.69141, lines: ['ml7', 'ml10'], note: 'Buen lugar para ver la Cabalgata de Reyes.' },
      { name: 'Santiago Bernabéu', lat: 40.45159, lng: -3.69038, lines: ['ml10'], note: 'Estadio Santiago Bernabéu.' },
      { name: 'Nuevos Ministerios', lat: 40.4466, lng: -3.69242, lines: ['ml8', 'ml10', 'cerc'], note: 'Línea 8 y Cercanías al aeropuerto.' },
      { name: 'Recoletos', lat: 40.42341, lng: -3.69086, lines: ['cerc'], note: 'Tren Cercanías directo a la T4 del aeropuerto.', kind: 'R' },
      { name: 'Atocha', lat: 40.40659, lng: -3.6893, lines: ['cerc', 'ml1'], note: 'Tren Cercanías y bus Exprés al aeropuerto.', kind: 'R' },
      { name: 'Atocha · Exprés Aeropuerto', lat: 40.40675, lng: -3.68984, lines: ['b203', 'b001'], note: 'Bus directo al aeropuerto las 24 horas, 5 €. De aquí sale también el bus 001, gratis, hacia el Prado y la Gran Vía.', kind: 'B', q: '40.40675,-3.68984' },
      { name: 'Cibeles · Exprés Aeropuerto', lat: 40.41876, lng: -3.69263, lines: ['b203'], note: 'Parada hacia el aeropuerto. Viniendo del aeropuerto, el bus deja en Banco de España, a una cuadra.', kind: 'B', q: '40.41876,-3.69263' },
      { name: 'Museo del Prado (bus)', lat: 40.41304, lng: -3.69283, lines: ['b001'], note: 'El bus 001 es gratis: sube por el Paseo del Prado y recorre toda la Gran Vía hasta Plaza de España y Moncloa.', kind: 'B', q: '40.41304,-3.69283' },
      { name: 'Gran Vía–Callao (bus)', lat: 40.4204, lng: -3.7044, lines: ['b001'], note: 'El bus 001 es gratis: hacia un lado va a Plaza de España; hacia el otro, a Cibeles, el Museo del Prado y Atocha.', kind: 'B', q: '40.4204,-3.7044' }
  ] }
};
const stationKinds = { M: 'Metro', T: 'Tranvía', R: 'Tren', B: 'Bus' };
// Tipos de estación que hay en el mapa de un lugar, en orden fijo (para la leyenda).
const stationKindList = (place) => Object.keys(stationKinds).filter((k) => stations[place].list.some((s) => (s.kind || 'M') === k));

const linePill = (k) => { const [name, bg, fg] = LN[k]; return `<span class="line-pill${k === 'mlR' ? ' line-pill-outline' : ''}" style="background:${bg};color:${fg}">${name}</span>`; };

function transitHtml(place) {
  const t = transit[place];
  if (!t) return '';
  const m = maps[place];
  const routeHtml = (r) => {
    const p = r.ref && m ? m.places.find((x) => x.name === r.ref) : null;
    return `<li class="route">
      <div class="route-top"><span class="route-to">${r.to}</span>${r.time ? `<span class="route-time">${r.time}</span>` : ''}</div>
      <div class="route-how">${r.lines.map(linePill).join('')} ${r.how}</div>
      ${p ? `<a class="route-link" href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Ruta en vivo ↗</a>` : ''}
    </li>`;
  };
  const list = (items, cls) => `<ul class="${cls}">${items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
  return `<p class="transit-intro">${t.intro}</p>
    <details class="transit-box"><summary>Boletos, precios y cómo se paga</summary>${list(t.tickets, 'transit-list')}</details>
    ${t.groups.map((g, i) => `<details class="transit-box"${i === 0 ? ' open' : ''}><summary>${g.from} · ${g.routes.length} ${g.unit || 'rutas'}</summary>
      <ul class="route-list">${g.routes.map(routeHtml).join('')}</ul></details>`).join('')}
    ${t.trips ? `<details class="transit-box"><summary>Aeropuertos y traslados</summary>${list(t.trips, 'transit-list')}</details>` : ''}
    ${t.notes ? `<div class="transit-notes">${list(t.notes, 'transit-list')}</div>` : ''}
    <p class="transit-foot">Precios de 2026 revisados en diciembre. «Ruta en vivo» abre Google Maps con el transporte de ese momento.</p>`;
}


// ---------- Lugares visitados y favoritos (se guardan en este celular) ----------
const marks = store.get('nv-marks', {});
const markKey = (place, p) => `${place}|${p.name}`;
const mapEntries = {};

function visitedText(place) {
  const m = maps[place];
  const n = m.places.filter((p) => (marks[markKey(place, p)] || {}).v).length;
  return `${n} de ${m.places.length} visitados`;
}

// Con dos hoteles en la misma ciudad (París) se numeran H1 y H2, en el orden en que nos quedamos.
const hotelLabel = (m, i) => (m.hotels.length > 1 ? `H${i + 1}` : 'H');

function mapListHtml(place) {
  const m = maps[place];
  const go = (p) => `<a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar</a>`;
  return [
    ...m.hotels.map((h, i) => `<li><span class="map-num hotel">${hotelLabel(m, i)}</span><span class="map-name">${h.name}</span><span class="map-actions">${go(h)}</span></li>`),
    ...m.places.map((p, i) => {
      const k = markKey(place, p);
      const st = marks[k] || {};
      return `<li data-key="${k}" data-place="${place}" data-index="${i}" class="${st.v ? 'visited' : ''}"><span class="map-num${tourOfPlace(place, p) ? ' tour' : ''}">${i + 1}</span><span class="map-name">${p.xmas ? '🎄 ' : ''}${p.food ? `${foodIcon(p)} ` : ''}${p.shop ? '🛍️ ' : ''}${p.name}${tourOfPlace(place, p) ? ` ${tourTag(tourOfPlace(place, p))}` : ''}</span><span class="map-actions">
        <button type="button" class="mark-btn fav${st.f ? ' on' : ''}" data-mark="f" aria-pressed="${!!st.f}" aria-label="Favorito: ${p.name}">★</button>
        <button type="button" class="mark-btn${st.v ? ' on' : ''}" data-mark="v" aria-pressed="${!!st.v}" aria-label="Ya fuimos: ${p.name}">✓</button>
        ${go(p)}</span></li>`;
    })
  ].join('');
}

// Los lugares con villa o adorno navideño (xmas) se pintan con un arbolito en vez del número.
function placeIcon(place, i) {
  const p = maps[place].places[i];
  const st = marks[markKey(place, p)] || {};
  const size = p.xmas ? 32 : (p.food || p.shop ? 30 : 26);
  const sign = p.xmas ? '🎄' : (p.food ? foodIcon(p) : (p.shop ? '🛍️' : `${i + 1}`));
  return L.divIcon({ className: `map-pin${p.xmas ? ' xmas' : ''}${p.food ? ` food food-${p.food}` : ''}${p.shop ? ' food shop' : ''}${tourOfPlace(place, p) ? ' tour' : ''}${st.v ? ' visited' : ''}${st.f ? ' fav' : ''}`, html: st.v ? '✓' : sign, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
}

// Restaurantes (tenedor) y postres (pastel) recomendados: buena experiencia sin gastar mucho.
const foodIcon = (p) => (p.food === 'd' ? '🍰' : '🍴');
const foodPlaces = (place) => maps[place].places.map((p, i) => ({ p, i })).filter((x) => x.p.food);

function foodHtml(place) {
  const m = maps[place];
  const all = m ? foodPlaces(place) : [];
  if (!all.length) return '';
  const item = ({ p, i }) => `<li class="food-item food-${p.food}">
    <div class="tour-top"><span class="tour-name">${foodIcon(p)} ${p.name}</span><span class="food-price">${p.cost}</span></div>
    <p>${p.eat}</p>
    <div class="tour-actions">
      <button type="button" class="food-map-btn" data-tour-map="${place}" data-i="${i}">Ver en el mapa</button>
      <a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a>
    </div>
  </li>`;
  const group = (kind, title) => {
    const list = all.filter((x) => x.p.food === kind);
    return list.length ? `<p class="food-group">${title}</p><ul class="food-list">${list.map(item).join('')}</ul>` : '';
  };
  return `<p class="map-help">Lugares conocidos que valen la visita. Los precios son aproximados, por persona: confirmar en el lugar.</p>
    ${group('r', '🍴 Restaurantes')}${group('d', '🍰 Postres')}`;
}

function xmasListHtml(place) {
  const m = maps[place];
  return m.places.map((p, i) => (p.xmas ? `<li><button type="button" class="st-btn" data-tour-map="${place}" data-i="${i}"><span class="xmas-ico">🎄</span>${i + 1}. ${p.name}</button>
    <div class="st-info">${p.xmas} <a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a></div></li>` : '')).join('');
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
// Los globos se abren angostos y lejos de los botones del mapa para que no queden tapados.
const popupOpts = { maxWidth: 200, maxHeight: 205, autoPanPaddingTopLeft: [54, 8], autoPanPaddingBottomRight: [58, 8] };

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
  const popup = (p, label) => {
    const t = tourOfPlace(place, p);
    const links = `<a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a>${t && t.href ? ` · <a class="tour-buy" href="${t.href}" target="_blank" rel="noopener">${t.link} ↗</a>` : ''}`;
    // Los enlaces van arriba: si el globo es largo y hay que deslizar, "Cómo llegar" siempre queda a la vista.
    return `<b>${p.xmas ? '🎄 ' : ''}${p.food ? `${foodIcon(p)} ` : ''}${p.shop ? '🛍️ ' : ''}${label}. ${p.name}</b><br />${links}${p.food ? `<span class="food-pop"><b>${p.cost}</b><br />${p.eat}</span>` : ''}${p.shop ? `<span class="food-pop shop-pop"><b>${p.tag}</b><br />${p.buy}</span>` : ''}${p.xmas ? `<span class="xmas-pop">${p.xmas}</span>` : ''}${t ? `<span class="tour-pop"><b>🎟 ${t.name}: ${t.short}</b>${t.sum && t.sum !== t.short ? `<br /><b>Total: ${t.sum}</b>` : ''}<br />${t.where}</span>` : ''}`;
  };
  const points = [];
  m.hotels.forEach((h, i) => {
    const label = hotelLabel(m, i);
    const size = label.length > 1 ? 30 : 26;
    L.marker([h.lat, h.lng], { icon: L.divIcon({ className: 'map-pin hotel', html: label, iconSize: [size, size], iconAnchor: [size / 2, size / 2] }), zIndexOffset: 1000 }).bindPopup(popup(h, label), popupOpts).addTo(map);
    points.push([h.lat, h.lng]);
  });
  const markers = m.places.map((p, i) => {
    if (!p.far) points.push([p.lat, p.lng]); // los outlets lejanos no alejan el encuadre inicial
    return L.marker([p.lat, p.lng], { icon: placeIcon(place, i), zIndexOffset: p.xmas ? 500 : (p.food || p.shop ? 250 : 0) }).bindPopup(popup(p, i + 1), popupOpts).addTo(map);
  });
  map.fitBounds(points, { padding: [18, 18] });
  mapEntries[place] = { map, markers };
  addGpsButton(map, el, m, L.latLngBounds(points));
  addStations(map, place, m);
}

// Estaciones de metro, tren y tranvía: pines cuadrados que se pueden ocultar con el botón 🚇.
function addStations(map, place, m) {
  const st = stations[place];
  if (!st) return;
  const layer = L.layerGroup();
  const entry = mapEntries[place];
  entry.stationLayer = layer;
  entry.stationMarkers = st.list.map((s) => {
    const kind = s.kind || 'M';
    const html = `<b>${stationKinds[kind]} · ${s.name}</b><br />${s.lines.map(linePill).join('')}<br />${s.note}<br /><a href="${directionsUrl({ q: s.q || s.name + st.q }, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a>`;
    return L.marker([s.lat, s.lng], { icon: L.divIcon({ className: 'map-pin station', html: kind, iconSize: [20, 20], iconAnchor: [10, 10] }), zIndexOffset: -500, title: s.name }).bindPopup(html, popupOpts).addTo(layer);
  });
  layer.addTo(map);
  entry.stationBtn = null;
  const control = L.control({ position: 'topright' });
  control.onAdd = () => {
    const btn = L.DomUtil.create('button', 'map-gps-btn map-st-btn');
    btn.type = 'button';
    btn.title = 'Mostrar u ocultar estaciones';
    btn.setAttribute('aria-label', 'Mostrar u ocultar estaciones');
    btn.setAttribute('aria-pressed', 'true');
    btn.textContent = '🚇';
    entry.stationBtn = btn;
    L.DomEvent.disableClickPropagation(btn);
    L.DomEvent.on(btn, 'click', () => {
      const on = map.hasLayer(layer);
      if (on) map.removeLayer(layer); else layer.addTo(map);
      btn.setAttribute('aria-pressed', String(!on));
    });
    return btn;
  };
  control.addTo(map);
}

// Desde la lista de estaciones: acerca el mapa a la estación y abre su globo.
function showStation(place, i) {
  const card = document.getElementById(`lugar-${slug(place)}`);
  const el = card && card.querySelector('.rec-map');
  if (!el) return;
  initMap(el);
  const entry = mapEntries[place];
  if (!entry || !entry.stationMarkers) return;
  if (!entry.map.hasLayer(entry.stationLayer)) {
    entry.stationLayer.addTo(entry.map);
    if (entry.stationBtn) entry.stationBtn.setAttribute('aria-pressed', 'true');
  }
  const marker = entry.stationMarkers[i];
  entry.map.setView(marker.getLatLng(), 16, { animate: false });
  marker.openPopup();
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function stationListHtml(place) {
  return stations[place].list.map((s, i) => `<li><button type="button" class="st-btn" data-station="${place}" data-i="${i}"><span class="map-pin station">${s.kind || 'M'}</span>${s.name}</button>
    <div class="st-info">${s.lines.map(linePill).join('')} ${s.note}</div></li>`).join('');
}

// ---------- Tours y entradas: dónde se toman y cuánto cuestan (en naranja en toda la app) ----------
// ref = nombre del lugar en el mapa (su pin se pinta naranja). date = día del plan. entrada = id en la lista de entradas.
// short = precio corto para las etiquetas. Precios de 2026 revisados en diciembre.
// sum y total = cuenta para nuestro grupo: Santiago tiene 10 años y Joaquín 4.
const tourGroup = {
  'Londres': 'Aquí solo van Christofer y Fabián: los totales son para ellos dos.',
  'Disneyland Paris': 'Los totales son para los seis: 4 adultos, Santiago (10 años) y Joaquín (4).',
  'París': 'Los totales son para los seis: 4 adultos, Santiago (10 años) y Joaquín (4).',
  'Praga': 'Los totales son para los cinco: 3 adultos, Santiago (10 años) y Joaquín (4). Christofer ya regresó.',
  'Madrid': 'Los totales son para los cinco: 3 adultos, Santiago (10 años) y Joaquín (4).'
};
const tours = {
  'Londres': [
    { name: 'Torre de Londres', sum: 'unas £76 los dos', total: 'Christofer y Fabián: unas £76.', ref: 'Torre de Londres', date: '2026-12-23', when: 'Mié 23 dic', short: 'unas £38', entrada: 'e-tower',
      price: 'Unas £38 por adulto comprando en línea (aprox.).',
      where: 'Entrada y taquilla del lado oeste de la torre, a 3 min de la estación Tower Hill.',
      note: 'Cierra del 24 al 26 de diciembre: por eso va el 23.', href: 'https://www.hrp.org.uk/tower-of-london/', link: 'Comprar' },
    { name: 'Tower Bridge (mirador de vidrio)', sum: 'unas £32 los dos', total: 'Christofer y Fabián: unas £32.', ref: 'Tower Bridge', date: '2026-12-23', when: 'Mié 23 dic', short: 'unas £16',
      price: 'Entre £13 y £18 por adulto según la fuente (revisar).',
      where: 'Se entra por la torre norte del puente, la del lado de la Torre de Londres.',
      note: 'Cruzar el puente a pie es gratis.', href: 'https://www.towerbridge.org.uk', link: 'Comprar' },
    { name: 'London Eye', sum: 'desde £58 los dos', total: 'Christofer y Fabián: desde £58 comprando en línea.', ref: 'London Eye', date: '2026-12-24', when: 'Jue 24 dic', short: 'desde £29',
      price: 'Desde £29 por adulto en línea y £39 en taquilla. Sube en las fechas más llenas.',
      where: 'La taquilla y la fila están en el edificio County Hall, al pie de la rueda, cruzando el puente de Westminster.',
      href: 'https://www.londoneye.com', link: 'Comprar' },
    { name: 'Abadía de Westminster', sum: 'unas £60 los dos', total: 'Christofer y Fabián: unas £60.', ref: 'Abadía de Westminster', date: '2026-12-24', when: 'Jue 24 dic', short: 'unas £30',
      price: 'Unas £30 por adulto (entre £29 y £32 según la fuente).',
      where: 'La entrada de visitantes es la puerta norte, frente a la plaza del Parlamento.',
      note: 'El 24 puede cerrar temprano a visitantes por los servicios de Navidad: revisar el horario. Entrar a un servicio religioso es gratis.', href: 'https://www.westminster-abbey.org', link: 'Comprar' },
    { name: 'Winter Wonderland', sum: '£2 a £16.50 los dos', total: 'Christofer y Fabián: de £2 a £16.50 la entrada, sin contar los juegos.', ref: 'Winter Wonderland en Hyde Park', short: '£1 a £8.25', entrada: 'e-wonderland',
      price: 'La entrada cuesta de £1 a £8.25 según la hora, y es gratis si en la misma compra reservan £25 en juegos o comida. Los juegos se pagan aparte.',
      where: 'Dentro de Hyde Park. La puerta más cercana al metro es la de Hyde Park Corner; se entra con boleto con hora.',
      note: 'Cierra el 25 de diciembre.', href: 'https://hydeparkwinterwonderland.com', link: 'Comprar' },
    { name: 'Sky Garden', ref: 'Sky Garden', short: 'gratis', entrada: 'e-skygarden',
      price: 'Gratis, pero solo con reserva en línea.',
      where: 'Entrada al pie del edificio «Walkie Talkie» (20 Fenchurch Street), por Philpot Lane.',
      href: 'https://skygarden.london', link: 'Reservar' },
    { name: 'Tour de Stamford Bridge (Chelsea)', sum: '£64 los dos', total: 'Christofer y Fabián: £64 reservando en línea.', ref: 'Stamford Bridge (Chelsea)', short: '£32',
      price: '£32 por adulto reservando en línea y £35 en taquilla.',
      where: 'El tour sale del museo del Chelsea, dentro del estadio, entrando por Fulham Road.',
      href: 'https://tours.chelseafc.com', link: 'Reservar' },
    { name: 'Estudios de Harry Potter (Warner Bros)', sum: 'desde £112 los dos', total: 'Christofer y Fabián: desde £112, solo las entradas.', short: 'desde £56',
      price: 'Desde £56 por adulto, solo la entrada. Con bus desde Londres, unas £125.',
      where: 'Queda fuera de Londres: tren de Euston a Watford Junction (20 min) y ahí el bus del estudio. No aparece en el mapa.',
      note: 'Se agota con semanas de anticipación.', href: 'https://www.wbstudiotour.co.uk', link: 'Comprar' }
  ],
  'Disneyland Paris': [
    { name: 'Entradas a los dos parques', ref: 'Disneyland Park (entrada y castillo)', date: ['2026-12-27', '2026-12-28'], when: '27 al 29 dic', short: 'ya pagadas',
      price: 'Ya están pagadas: el paquete incluye 3 días en los 2 parques para los seis.',
      where: 'Las entradas de los dos parques están una frente a la otra, a 3 min de la estación Marne-la-Vallée Chessy. Lleven los boletos en la app de Disneyland Paris.' },
    { name: 'Premier Access (saltarse la fila)', sum: '48 a 150 € los seis por juego', total: 'Los seis: de 48 a 150 € por cada juego. Revisar la estatura mínima de cada juego para Joaquín.', short: '8 a 25 € por juego',
      price: 'De 8 a 25 € por persona y por juego; el precio cambia según el día.',
      where: 'Se compra en la app de Disneyland Paris, estando ya dentro del parque.' },
    { name: 'Comida con personajes', sum: '400 a 600 € los seis', total: 'Los seis: de 400 a 600 € (4 adultos; Santiago y Joaquín pagan precio de niño, de 3 a 11 años).', short: '80 a 120 € adulto', entrada: 'e-disney-food',
      price: 'De 80 a 120 € por adulto y de 40 a 60 € por niño (aprox.). Auberge de Cendrillon ronda los 99 €.',
      where: 'Auberge de Cendrillon está en Fantasyland, dentro de Disneyland Park. Se reserva en la app.' },
    { name: 'Aqualagon', short: 'incluido',
      price: 'Incluido en la estadía del hotel.',
      where: 'Dentro de Les Villages Nature, el hotel. Lleven trajes de baño.' }
  ],
  'París': [
    { name: 'Torre Eiffel', sum: '165,20 € los seis', total: 'Los seis hasta la cima: 165,20 € (4 adultos 146,80 €; Santiago y Joaquín 9,20 € cada uno). Solo hasta el segundo piso: 106 €. Si Christofer o Fabián tienen menos de 25 años, pagan 18,40 € en vez de 36,70 €.', ref: 'Torre Eiffel', date: '2026-12-29', when: 'Mar 29 dic', short: '36,70 € adulto', entrada: 'e-eiffel',
      price: 'Hasta la cima en ascensor: 36,70 € adultos, 18,40 € de 12 a 24 años y 9,20 € de 4 a 11 años; menores de 4 gratis. Solo hasta el segundo piso: 23,50 €, 11,80 € y 6 €.',
      where: 'Con el boleto comprado se pasa el control de seguridad de la explanada, debajo de la torre, y se sube por el pilar que indica el boleto.',
      note: 'Se agotan con semanas de anticipación.', href: 'https://www.toureiffel.paris', link: 'Comprar' },
    { name: 'Museo del Louvre', sum: '128 € los seis', total: 'Los seis: 128 € (4 adultos). Santiago y Joaquín entran gratis, pero también necesitan su boleto con hora.', ref: 'Museo del Louvre', date: '2026-12-30', when: 'Mié 30 dic', short: '32 € adulto', entrada: 'e-louvre',
      price: '32 € por adulto (es el precio para visitantes de fuera de Europa desde 2026). Menores de 18 años gratis.',
      where: 'Con boleto con hora se entra por la Pirámide. La entrada del Carrousel, subterránea, por el 99 de la Rue de Rivoli, suele tener menos fila.',
      note: 'Cierra los martes.', href: 'https://www.louvre.fr', link: 'Comprar' },
    { name: 'Sainte-Chapelle', sum: '88 € los seis', total: 'Los seis: 88 € (4 adultos). Santiago y Joaquín entran gratis.', ref: 'Sainte-Chapelle', date: '2026-12-30', when: 'Mié 30 dic', short: '22 € adulto', entrada: 'e-chapelle',
      price: '22 € por adulto (precio para visitantes de fuera de Europa). Menores de 18 gratis. Se reserva con hora.',
      where: 'Entrada en el 10 del Boulevard du Palais, dentro del Palacio de Justicia; hay control de seguridad.',
      href: 'https://www.sainte-chapelle.fr', link: 'Comprar' },
    { name: 'Notre-Dame', sum: 'gratis', total: 'Entrar a la catedral: gratis para los seis. Las torres: 64 € los 4 adultos; los niños no deberían pagar (revisar). Son más de 400 gradas: difícil con Joaquín.', ref: 'Notre-Dame', date: '2026-12-30', when: 'Mié 30 dic', short: 'gratis', entrada: 'e-notredame',
      price: 'La catedral es gratis. Subir a las torres cuesta 16 € por adulto, con hora reservada.',
      where: 'Se entra por la fachada principal, en la plaza. Sin reserva la fila puede ser larga.',
      href: 'https://www.notredamedeparis.fr', link: 'Reservar' },
    { name: 'Barco por el Sena', sum: '74 € los seis', total: 'Los seis: 74 € en línea (4 adultos 60 €; Santiago y Joaquín 7 € cada uno). En el muelle serían 86 €.', ref: 'Barcos Vedettes du Pont Neuf', date: '2026-12-30', when: 'Mié 30 dic, en la noche', short: '15 € adulto', entrada: 'e-sena',
      price: '15 € por adulto y 7 € por niño de 4 a 12 años comprando en línea (17 € y 9 € en el muelle). Menores de 4 gratis. Dura 1 hora.',
      where: 'El muelle está en la punta de la Isla de la Cité (Square du Vert-Galant): se baja por las gradas que hay a media altura del Pont Neuf.',
      href: 'https://www.vedettesdupontneuf.com', link: 'Comprar' },
    { name: 'Subir al Arco del Triunfo', sum: '64 € los seis', total: 'Los seis: 64 € (4 adultos). Santiago y Joaquín entran gratis.', ref: 'Arco del Triunfo', date: '2026-12-31', when: 'Jue 31 dic', short: '16 € adulto',
      price: '16 € por adulto en temporada baja (octubre a marzo); menores de 18 gratis. Una fuente dice que el ascensor no funciona: son 284 gradas.',
      where: 'No crucen la rotonda: se llega por el túnel peatonal que sale de la acera de los Campos Elíseos. La taquilla está abajo, en el túnel.',
      note: 'El 31 puede cerrar temprano por la fiesta de Año Nuevo: revisar.', href: 'https://www.paris-arc-de-triomphe.fr', link: 'Comprar' },
    { name: 'Jardin d’Acclimatation', sum: 'unos 42 € los seis', total: 'Los seis: unos 42 € de entrada si los niños pagan igual (revisar), más los juegos.', ref: 'Jardin d’Acclimatation', short: '7 € la entrada',
      price: '7 € la entrada; cada juego cuesta un boleto de 4,50 €, o hay pase ilimitado desde 15 €.',
      where: 'Entrada principal a 8 min a pie de la estación Les Sablons.',
      href: 'https://www.jardindacclimatation.fr', link: 'Comprar' }
  ],
  'Praga': [
    { name: 'Reloj Astronómico y torre del Ayuntamiento', sum: 'gratis verlo', total: 'Subir a la torre: unos 1 140 Kč los 3 adultos (aprox.); los niños pagan menos (revisar).', ref: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', date: '2027-01-01', when: 'Vie 1 ene', short: 'gratis verlo',
      price: 'Ver el show del reloj desde la plaza es gratis. Subir a la torre cuesta unos 380 Kč por adulto (aprox., revisar).',
      where: 'La entrada a la torre está en el mismo edificio del reloj, a la vuelta, por la oficina de turismo.' },
    { name: 'Castillo de Praga', sum: '1 400 Kč los cinco', total: 'Los cinco: 1 400 Kč, unos 57 € (boleto familiar de 950 Kč para 2 adultos con Santiago y Joaquín, más 1 adulto de 450 Kč). Sin el familiar serían 1 650 Kč; los menores de 6 años, como Joaquín, no pagan.', ref: 'Castillo de Praga y Catedral de San Vito', date: '2027-01-02', when: 'Sáb 2 ene', short: '450 Kč adulto', entrada: 'e-castillo',
      price: 'Circuito principal: 450 Kč por adulto, 300 Kč de 6 a 16 años y 950 Kč el boleto familiar. Vale 2 días.',
      where: 'Hay taquillas en el segundo y el tercer patio. Llegando en el tranvía 22 (parada Pražský hrad) se entra por el norte, directo al segundo patio.',
      note: 'Entrar a los patios y ver el cambio de guardia es gratis.', href: 'https://www.hrad.cz', link: 'Comprar' },
    { name: 'Torre mirador de Petřín y laberinto', sum: '750 Kč los cinco', total: 'Los cinco: 750 Kč la torre (familiar de 500 Kč más 1 adulto de 250 Kč). Con el laberinto de espejos: 900 Kč. Joaquín no paga.', ref: 'Torre mirador de Petřín y laberinto', date: '2027-01-02', when: 'Sáb 2 ene', short: '250 Kč adulto',
      price: 'Torre: 250 Kč adultos, 170 Kč de 6 a 15 años y 500 Kč familiar. Torre más laberinto de espejos: 300, 200 y 600 Kč. El ascensor de la torre cuesta 150 Kč más.',
      where: 'Arriba de la colina, a 5 min de la estación alta del funicular. Se paga ahí mismo.' },
    { name: 'Funicular de Petřín', sum: 'unos 300 Kč los adultos', total: 'Los 3 adultos: unos 300 Kč por viaje (aprox.); el precio de los niños hay que revisarlo.', ref: 'Funicular de Petřín (abajo)', date: '2027-01-02', when: 'Sáb 2 ene', short: 'unos 90–100 Kč',
      price: 'Unos 90 a 100 Kč por viaje (revisar). El boleto normal de transporte no sirve.',
      where: 'La estación de abajo está junto a la parada de tranvía Újezd.' },
    { name: 'Zoológico de Praga', sum: 'unos 1 050 Kč los adultos', total: 'Los 3 adultos: unos 1 050 Kč (aprox.); los niños pagan menos (revisar).', ref: 'Zoológico de Praga', short: 'unos 350 Kč',
      price: 'Unos 350 Kč por adulto (aprox., revisar).',
      where: 'La entrada principal está junto a la parada final del bus 112, Zoo Praha-Troja.',
      href: 'https://www.zoopraha.cz', link: 'Ver' }
  ],
  'Madrid': [
    { name: 'Botes del Retiro', sum: '12 € los cinco', total: 'Los cinco: 12 € (2 botes; el lunes 4 es precio de día de semana).', ref: 'Parque del Retiro y Palacio de Cristal', date: '2027-01-04', when: 'Lun 4 ene', short: '6 € por bote',
      price: '6 € por bote entre semana y 8 € en fin de semana y feriados. Son 45 minutos y caben 4 personas por bote.',
      where: 'El embarcadero está en el lado norte del Estanque Grande, entrando al parque por la Puerta de Alcalá.' },
    { name: 'Palacio Real', sum: '63 € los cinco', total: 'Los cinco: 63 € (3 adultos 54 € y Santiago 9 €; Joaquín, con 4 años, entra gratis).', ref: 'Palacio Real', date: '2027-01-05', when: 'Mar 5 ene', short: '18 € adulto', entrada: 'e-palacio',
      price: '18 € por adulto y 9 € de 5 a 16 años; menores de 5 gratis.',
      where: 'La entrada de visitantes está en la Plaza de la Armería, frente a la Catedral de la Almudena.',
      note: 'Las entradas oficiales se agotan con semanas de anticipación. Revisar si el 5 cierra temprano por la Cabalgata.', href: 'https://www.patrimonionacional.es', link: 'Comprar' },
    { name: 'Tour del Bernabéu', sum: '135 a 150 € los cinco', total: 'Los cinco: entre 135 y 150 € (3 adultos y Santiago con precio de niño). Joaquín, con 4 años, normalmente no paga (revisar).', ref: 'Estadio Santiago Bernabéu', date: '2027-01-06', when: 'Mié 6 ene', short: 'desde 35 € adulto', entrada: 'e-bernabeu',
      price: 'Tour clásico desde 35 a 39 € por adulto y unos 30 a 33 € hasta los 14 años, comprando en línea.',
      where: 'El boleto indica la puerta de entrada al estadio; la estación de metro Santiago Bernabéu sale enfrente.',
      href: 'https://www.realmadrid.com/tour-bernabeu', link: 'Comprar' },
    { name: 'Museo del Prado', sum: '45 € los cinco', total: 'Los cinco: 45 € (3 adultos). Santiago y Joaquín entran gratis.', ref: 'Museo del Prado', date: '2027-01-06', when: 'Mié 6 ene', short: '15 € adulto', entrada: 'e-prado',
      price: '15 € por adulto; menores de 18 gratis. Gratis para todos de lunes a sábado de 18:00 a 20:00 y domingos y feriados de 17:00 a 19:00, con fila larga.',
      where: 'Las taquillas están en la Puerta de Goya, del lado norte; se entra por la Puerta de los Jerónimos.',
      note: 'El 6 de enero tiene horario reducido: revisar.', href: 'https://www.museodelprado.es', link: 'Comprar' },
    { name: 'Naviluz (bus de las luces de Navidad)', sum: '77 € los cinco', total: 'Los cinco: 77 € el 3 o el 4 de enero (3 adultos 60 € y Santiago 17 €; Joaquín, menor de 7, gratis). El 6 de enero: 69 €.', ref: 'Plaza de Colón (sale el Naviluz)', short: '18–20 € adulto',
      price: 'Del 21 de diciembre al 4 de enero: 20 € adultos y 17 € niños de 7 a 11 años. El 6 de enero: 18 € y 15 €. Menores de 7 gratis. Solo se compra en línea.',
      where: 'Sale de la Plaza de Colón. Este año se llama City Tour Navidad.',
      note: 'No funciona el 5 de enero. Les sirve el 3 o el 4 en la noche, o el 6.' }
  ]
};
const tourList = Object.entries(tours).flatMap(([place, list]) => list.map((t, i) => ({ ...t, place, i })));
const tourOfPlace = (place, p) => (tours[place] || []).find((t) => t.ref === p.name);
const tourByEntrada = (id) => tourList.find((t) => t.entrada === id);
const toursOn = (iso) => tourList.filter((t) => [].concat(t.date || []).includes(iso));
const tourTag = (t) => `<span class="tour-tag">🎟 ${t.short}</span>`;
// Etiqueta naranja para el plan del día: al tocarla lleva al tour en la tarjeta de su ciudad.
const tourChip = (t, withDay) => `<button type="button" class="tour-chip" data-tour-go="${t.place}" data-i="${t.i}">🎟 ${withDay && t.when ? `${t.when.replace(/^\S+ /, '')} · ` : ''}${t.name} · <b>${t.sum || t.short}</b></button>`;
const tourChipsHtml = (list, withDay) => (list.length ? `<div class="tour-chips">${list.map((t) => tourChip(t, withDay)).join('')}</div>` : '');

function tourItemHtml(t) {
  const i = t.ref && maps[t.place] ? maps[t.place].places.findIndex((p) => p.name === t.ref) : -1;
  return `<li class="tour-item" id="tour-${slug(t.place)}-${t.i}">
    <div class="tour-top"><span class="tour-name">${t.name}</span><span class="tour-price">${t.short}</span></div>
    ${t.when ? `<span class="tour-when">${t.when}</span>` : ''}
    <p><b>Precio:</b> ${t.price}</p>
    ${t.total ? `<p class="tour-total"><b>Para nosotros:</b> ${t.total}</p>` : ''}
    <p><b>Dónde se toma:</b> ${t.where}</p>
    ${t.note ? `<p class="tour-note">${t.note}</p>` : ''}
    <div class="tour-actions">
      ${i >= 0 ? `<button type="button" class="tour-map-btn" data-tour-map="${t.place}" data-i="${i}">Ver en el mapa</button>` : ''}
      ${t.href ? `<a href="${t.href}" target="_blank" rel="noopener">${t.link} ↗</a>` : ''}
    </div>
  </li>`;
}

function toursHtml(place) {
  const list = tours[place];
  if (!list) return '';
  return `<p class="map-help">${tourGroup[place] || ''} Precios de 2026, revisados en diciembre. Pueden cambiar: confirmar al comprar.</p>
    <ul class="tour-list">${list.map((t, i) => tourItemHtml({ ...t, place, i })).join('')}</ul>`;
}

// ---------- Warning para Christofer y Fabián: carteristas (pickpockets) ----------
const warning = {
  intro: 'Londres, París, Praga y Madrid son seguras, pero a los turistas les sacan el celular y la billetera sin que se den cuenta. No es para asustarse: es para ir atentos. Casi nunca hay violencia. Las reglas sirven para todo el viaje y para toda la familia.',
  rules: [
    '<b>El celular, nunca en la mano junto a la calle.</b> Pasan ladrones en bicicleta eléctrica o en moto y lo arrancan. Para ver el mapa, párense pegados a una pared o entren a una tienda.',
    '<b>Nada en los bolsillos de atrás.</b> Celular y billetera van en un bolsillo delantero o en uno interior con zíper.',
    '<b>Mochila al frente</b> en el metro y donde haya gentío. El bolso, cruzado, cerrado y por delante.',
    '<b>El celular no se deja sobre la mesa</b> del restaurante, ni la mochila colgada en la silla.',
    '<b>Pasaportes en la caja fuerte del hotel.</b> Anden con la foto en el celular, una sola tarjeta y poco efectivo. La otra tarjeta, guardada aparte.',
    '<b>Si un desconocido los toca, los empuja, les ofrece algo o les pide firmar:</b> mano al bolsillo y sigan caminando.'
  ],
  groups: [
    { title: 'Dónde pasa más en Londres', items: [
      '<b>Westminster</b>, el puente de Westminster y el London Eye: es la zona de Londres con más robos de celular.',
      '<b>Oxford Street, Regent Street, Piccadilly Circus, Leicester Square y Covent Garden.</b>',
      '<b>Winter Wonderland y los mercados de Navidad</b>, por el gentío.',
      '<b>Camden Market y Portobello.</b>',
      '<b>El metro en hora pico</b>, sobre todo al subir, al bajar y en las escaleras eléctricas.',
      '<b>King’s Cross St Pancras el 26</b>, cuando vayan con las maletas al Eurostar.'
    ] },
    { title: 'Los trucos que usan', items: [
      '<b>El arrebato en bici o moto:</b> van pegados a la acera y arrancan el celular de la mano o de la oreja.',
      '<b>El empujón o el «perdón»:</b> uno choca o estorba y otro saca la billetera.',
      '<b>La puerta del metro:</b> roban justo cuando suena el aviso de cierre y saltan al andén.',
      '<b>El mapa sobre la mesa:</b> ponen un papel encima del celular, preguntan algo y se llevan las dos cosas.',
      '<b>El juego de los tres vasitos</b> en el puente de Westminster: es estafa. Los que «ganan» son cómplices y roban a los que miran.',
      '<b>La mancha:</b> alguien avisa de una mancha en la ropa y «ayuda» a limpiarla.',
      '<b>Firmas, donaciones y pulseras «de regalo»:</b> son distracción.',
      '<b>En el cajero:</b> alguien mira la clave u ofrece ayuda. Usen cajeros dentro de un banco y tapen el teclado.'
    ] },
    { title: 'Antes de salir de Guatemala', items: [
      '<b>iPhone:</b> activar «Buscar mi iPhone» y «Protección en caso de robo» (Ajustes › Face ID y código). <b>Android:</b> «Encontrar mi dispositivo» y «Bloqueo por detección de robo».',
      '<b>Código de desbloqueo de 6 dígitos</b>, que no sea 123456 ni una fecha. No lo escriban a la vista en el metro.',
      '<b>Apuntar en un papel</b> (no solo en el celular): el IMEI del teléfono (se ve marcando *#06#), los teléfonos del banco para bloquear tarjetas y el número del otro.',
      '<b>Respaldo de fotos</b> en iCloud o Google Fotos encendido.',
      '<b>Foto del pasaporte</b> en el celular y enviada al chat de la familia.',
      '<b>Pagar con tarjeta o con el celular:</b> en Londres casi no hace falta efectivo.',
      '<b>Seguro de viaje:</b> revisar que cubra robo.'
    ] },
    { title: 'Si les roban: qué hacer', items: [
      '<b>No persigan ni peleen.</b> El celular se repone.',
      '<b>Desde el celular del otro</b>, entrar a icloud.com/find (o google.com/android/find) y marcarlo como perdido.',
      '<b>Bloquear las tarjetas</b> en la app del banco o por teléfono.',
      '<b>Llamar a la compañía del celular</b> para bloquear la línea.',
      '<b>Denuncia en Londres:</b> <a href="tel:999">999</a> si está pasando o hay peligro; <a href="tel:101">101</a> o met.police.uk si ya pasó. En el metro o el tren, un mensaje de texto al 61016 (policía de transporte). Pidan el número de denuncia (crime reference number): lo exige el seguro.',
      '<b>Ojo después del robo:</b> llegan mensajes falsos de «Apple» o de «la policía» pidiendo la clave. No la den nunca.',
      '<b>Si se pierde el pasaporte:</b> denuncia y llamar a la Embajada de Guatemala en Londres, <a href="tel:+442073513042">+44 20 7351 3042</a>. Los demás teléfonos están en la pestaña Ayuda.',
      '<b>Avisar a la familia</b> desde el celular del otro.'
    ] },
    { id: 'paris', title: 'En París · 26 dic y del 29 dic al 1 ene', items: [
      '<b>Gare du Nord</b>, donde llega el Eurostar el 26: no acepten ayuda con las maletas ni en las máquinas de boletos.',
      '<b>Metro y RER:</b> mochila al frente. En los torniquetes, uno estorba adelante y otro roba por detrás.',
      '<b>Torre Eiffel, Trocadero, Louvre y Sacré-Cœur:</b> las firmas con tabla, la pulsera que amarran a la fuerza y el «anillo de oro» encontrado en el suelo son trucos. Digan «non, merci» y sigan.',
      '<b>Emergencias en Francia:</b> <a href="tel:112">112</a>.',
      '<b>Madrugada del 1 de enero:</b> al aeropuerto todos juntos en la van reservada, de puerta a puerta. Nada de metro a esa hora con maletas.'
    ] },
    { id: 'praga', title: 'En Praga · del 1 al 3 de enero', items: [
      '<b>Tranvía 22</b>, el que sube al Castillo: es el más famoso por los carteristas. Mochila al frente y nada en los bolsillos de atrás, sobre todo al subir y al bajar.',
      '<b>Puente de Carlos:</b> es angosto y va lleno. Ojo cuando se paren a ver a los músicos o a tomar fotos.',
      '<b>Reloj Astronómico:</b> cuando da la hora, todos miran hacia arriba y ahí es cuando roban. Mano en el bolsillo.',
      '<b>Plaza de la Ciudad Vieja, Plaza de Wenceslao y los mercados de Navidad</b>, por el gentío.',
      '<b>Nunca cambien dinero en la calle:</b> los que ofrecen «buen cambio» dan billetes que no valen. Saquen coronas en el cajero de un banco o paguen con tarjeta.',
      '<b>Taxis:</b> no tomen los que esperan en la calle junto a los lugares turísticos. Pidan Bolt o Uber desde el celular.',
      '<b>Si les roban:</b> emergencias <a href="tel:112">112</a> (atienden en inglés); policía <a href="tel:158">158</a>. La denuncia se pone en una estación de policía; pidan una copia para el seguro.'
    ] },
    { id: 'madrid', title: 'En Madrid · del 3 al 7 de enero', items: [
      '<b>Puerta del Sol, Plaza Mayor, Gran Vía y Callao:</b> son las zonas con más carteristas, y en estas fechas van llenas por las luces y el mercado de Navidad.',
      '<b>Cabalgata de Reyes, 5 de enero:</b> es el gentío más grande de todo el viaje. Celular y billetera en un bolsillo delantero con zíper, mochila al frente y los niños siempre de la mano.',
      '<b>Metro:</b> estaciones de Sol, Callao, Gran Vía y Atocha. Roban al entrar y salir del vagón y en las escaleras eléctricas.',
      '<b>El Rastro</b> (el mercado de los domingos) y los alrededores del Palacio Real.',
      '<b>La ramita de romero «de regalo»</b> o la pulsera: después exigen dinero y, mientras tanto, otro saca la billetera. No la reciban.',
      '<b>Firmas con tabla</b> «para una asociación»: tapan el bolsillo o el celular con la tabla. Digan «no, gracias» y sigan.',
      '<b>Terrazas y restaurantes:</b> el celular no va sobre la mesa ni el bolso colgado en la silla.',
      '<b>Si les roban:</b> emergencias <a href="tel:112">112</a>; Policía Nacional <a href="tel:091">091</a>. La denuncia se pone en una comisaría; la del centro está en la calle Leganitos 19, junto a la Plaza de España. Si se pierde un pasaporte, la Embajada de Guatemala en Madrid está en la pestaña Ayuda.'
    ] }
  ]
};

function warningHtml() {
  return `<section class="warn-box" id="warning">
    <p class="warn-title"><span>⚠️ WARNING</span> Christofer y Fabián</p>
    <p class="warn-head">Carteristas (pickpockets): lo que tienen que saber</p>
    <p class="warn-intro">${warning.intro}</p>
    <p class="warn-sub">Las 6 reglas</p>
    <ol class="warn-rules">${warning.rules.map((r) => `<li>${r}</li>`).join('')}</ol>
    ${warning.groups.map((g) => `<details class="warn-group"${g.id ? ` id="warn-${g.id}"` : ''}><summary>${g.title}</summary><ul>${g.items.map((it) => `<li>${it}</li>`).join('')}</ul></details>`).join('')}
  </section>`;
}

const warnBanner = (text, key = '') => `<button type="button" class="warn-banner" data-warning="${key}"><span>⚠️ WARNING</span>${text}<i>Ver ›</i></button>`;

// Abre la tarjeta de Londres y baja hasta el warning.
function goToWarning(key) {
  const box = document.getElementById('warning');
  if (!box) return;
  const group = key ? document.getElementById(`warn-${key}`) : null;
  if (group) group.open = true;
  const card = box.closest('.rec-card');
  card.open = true;
  setTab('lugares', true);
  initMap(card.querySelector('.rec-map'));
  (group || box).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Explicación del mapa: qué significa cada icono. Solo lista lo que esa ciudad tiene.
// Se puede cerrar; la app recuerda si quedó abierta o cerrada.
function mapKeyHtml(place) {
  const m = maps[place];
  const has = (fn) => m.places.some(fn);
  const row = (ico, name, desc) => `<li><span class="map-key-ico">${ico}</span><div><b>${name}</b>${desc ? `<span>${desc}</span>` : ''}</div></li>`;
  const stopNames = { M: 'Estación de metro', T: 'Parada de tranvía', R: 'Estación de tren', B: 'Parada de bus' };
  const kinds = stations[place] ? stationKindList(place) : [];
  const rows = [
    row('<span class="map-pin">1</span>', 'Lugar para visitar', 'Círculo morado con número. Tócalo para ver el nombre y cómo llegar.'),
    (tours[place] || []).some((t) => t.ref) ? row('<span class="map-pin tour">2</span>', 'Lugar con tour o entrada', 'Número naranja. Al tocarlo sale el precio y dónde se toma.') : '',
    ...m.hotels.map((h, i) => row(`<span class="map-pin hotel">${hotelLabel(m, i)}</span>`, m.hotels.length > 1 ? `Hotel ${i + 1}` : 'Nuestro hotel', h.name)),
    has((p) => p.xmas) ? row('<span class="map-pin xmas">🎄</span>', 'Villa o lugar navideño', 'Dice qué hay y hasta cuándo abre.') : '',
    has((p) => p.food === 'r') ? row('<span class="map-pin food">🍴</span>', 'Restaurante recomendado', 'Dice qué pedir y cuánto cuesta más o menos.') : '',
    has((p) => p.food === 'd') ? row('<span class="map-pin food food-d">🍰</span>', 'Postre famoso', 'Dice qué probar y cuánto cuesta.') : '',
    has((p) => p.shop) ? row('<span class="map-pin food shop">🛍️</span>', 'Tienda de ropa u outlet', `Marcas conocidas a buen precio.${has((p) => p.far) ? ' Los outlets quedan fuera del centro: se ven al alejar el mapa.' : ''}`) : '',
    ...kinds.map((k, i) => row(`<span class="map-pin station">${k}</span>`, stopNames[k], i === 0 ? 'Cuadrito oscuro. Tócalo para ver qué líneas pasan.' : '')),
    row('<span class="map-pin visited">✓</span>', 'Ya fuimos', 'Se pone verde al marcar ✓ en la lista de lugares.'),
    row('<span class="map-pin fav">3</span>', 'Favorito', 'Borde dorado al marcar ★ en la lista de lugares.'),
    row('<span class="map-key-dot"></span>', 'Tú', 'Punto azul: dónde estás ahora, si activas el botón 📍.')
  ];
  const buttons = [
    row('<span class="map-key-btn">📍</span>', 'Mi ubicación', 'Muestra dónde estás. El celular pide permiso la primera vez.'),
    kinds.length ? row('<span class="map-key-btn">🚇</span>', 'Estaciones', 'Oculta o vuelve a mostrar los cuadritos de estaciones.') : '',
    row('<span class="map-key-btn">+</span>', 'Acercar y alejar', 'Con los botones + y −, o separando dos dedos sobre el mapa.')
  ];
  const chip = (ico, name) => `<span class="map-chip">${ico}${name}</span>`;
  const chips = [
    chip('<span class="map-pin">1</span>', 'Lugar'),
    (tours[place] || []).some((t) => t.ref) ? chip('<span class="map-pin tour">2</span>', 'Tour o entrada') : '',
    ...m.hotels.map((h, i) => chip(`<span class="map-pin hotel">${hotelLabel(m, i)}</span>`, m.hotels.length > 1 ? `Hotel ${i + 1}` : 'Hotel')),
    has((p) => p.xmas) ? chip('<span class="map-pin xmas">🎄</span>', 'Navidad') : '',
    has((p) => p.food === 'r') ? chip('<span class="map-pin food">🍴</span>', 'Comida') : '',
    has((p) => p.food === 'd') ? chip('<span class="map-pin food food-d">🍰</span>', 'Postre') : '',
    has((p) => p.shop) ? chip('<span class="map-pin food shop">🛍️</span>', 'Tienda') : '',
    ...kinds.map((k) => chip(`<span class="map-pin station">${k}</span>`, stationKinds[k]))
  ];
  return `<div class="map-chips">${chips.join('')}</div>
  <details class="map-key"${store.get('nv-key', 0) ? ' open' : ''}>
    <summary>Ver la explicación completa del mapa</summary>
    <ul class="map-key-list">${rows.join('')}</ul>
    <p class="map-key-title">Botones del mapa</p>
    <ul class="map-key-list">${buttons.join('')}</ul>
  </details>`;
}

// Tiendas de ropa: marcas conocidas a buen precio y outlets (bolsa de compras en el mapa).
const shopNotes = {
  'Londres': 'El 25 todo cierra. Las grandes rebajas empiezan el 26 (Boxing Day), el día que viajan a París.',
  'Disneyland Paris': 'Las dos quedan juntas, a una parada de tren de Disney: se pueden ver en la misma salida.',
  'París': 'Las rebajas de invierno en Francia empiezan el 6 de enero, cuando ya no estaremos: en París no esperen grandes descuentos. El 1 de enero casi todo cierra.',
  'Praga': 'El 1 de enero las tiendas grandes cierran por ley; el 2 abren normal.',
  'Madrid': 'Las rebajas de invierno suelen empezar el 7 de enero en las tiendas y el 6 en la noche por internet, justo al final del viaje (fechas por confirmar). El 6 es feriado y muchas tiendas cierran: compren el 4 o el 5.'
};

function shopHtml(place) {
  const m = maps[place];
  const all = m ? m.places.map((p, i) => ({ p, i })).filter((x) => x.p.shop) : [];
  if (!all.length) return '';
  return `<p class="map-help">${shopNotes[place] || ''}</p>
    <ul class="food-list">${all.map(({ p, i }) => `<li class="food-item shop-item">
    <div class="tour-top"><span class="tour-name">🛍️ ${p.name}</span><span class="food-price">${p.tag}</span></div>
    <p>${p.buy}</p>
    <div class="tour-actions">
      <button type="button" class="food-map-btn" data-tour-map="${place}" data-i="${i}">Ver en el mapa</button>
      <a href="${directionsUrl(p, m.city)}" target="_blank" rel="noopener">Cómo llegar ↗</a>
    </div>
  </li>`).join('')}</ul>`;
}

// Desde la lista de tours: acerca el mapa al lugar y abre su globo.
function showTourOnMap(place, i) {
  const card = document.getElementById(`lugar-${slug(place)}`);
  const el = card && card.querySelector('.rec-map');
  if (!el) return;
  initMap(el);
  const entry = mapEntries[place];
  if (!entry) return;
  entry.map.setView(entry.markers[i].getLatLng(), 16, { animate: false });
  entry.markers[i].openPopup();
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Cada bloque de la tarjeta de una ciudad se abre al tocarlo, para no mostrar todo de una vez.
const sec = (id, icon, title, sub, html) => (html ? `<details class="sec sec-${id}">
  <summary><span class="sec-ico">${icon}</span><span class="sec-text"><b>${title}</b>${sub ? `<i>${sub}</i>` : ''}</span></summary>
  <div class="sec-body">${html}</div></details>` : '');
const listHtml = (items, cls = '') => (items ? `<ul${cls ? ` class="${cls}"` : ''}>${items.map((it) => `<li>${it}</li>`).join('')}</ul>` : '');
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Abre las secciones cerradas que contienen un elemento, para poder bajar hasta él.
function reveal(el) {
  for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
}

// Desde una etiqueta naranja del plan: abre la ciudad y baja hasta ese tour.
function goToTour(place, i) {
  const item = document.getElementById(`tour-${slug(place)}-${i}`);
  if (!item) return;
  const card = item.closest('.rec-card');
  reveal(item);
  setTab('lugares', true);
  initMap(card.querySelector('.rec-map'));
  item.scrollIntoView({ behavior: 'smooth', block: 'center' });
  item.classList.add('flash');
  setTimeout(() => item.classList.remove('flash'), 2200);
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
  { label: 'Check-in', value: 'En línea en iberia.com, se abre 24 h antes de cada vuelo. París → Praga: en airfrance.com. Praga → Madrid: en la reserva de Kiwi.com.', href: 'https://www.iberia.com' },
  { label: 'Equipaje', value: 'Ida 25 dic: sin maleta facturada. Vuelta 7 ene: 1 maleta facturada por persona. Christofer, 1 ene: el vuelo París → Madrid no incluye maleta facturada y es un boleto aparte del regreso a Guatemala. Praga → Madrid, 3 ene: la reserva de Kiwi dice solo un accesorio personal; revisar qué maletas están incluidas.' },
  { label: 'Palabras que salen en la app', list: [
    '<b>Terminal (T4, T4S, T2F):</b> el edificio del aeropuerto de donde sale o a donde llega el vuelo.',
    '<b>Check-in en línea:</b> registrarse al vuelo desde el celular, desde el día anterior. Da la tarjeta de embarque.',
    '<b>Tarjeta de embarque:</b> el pase con código que se enseña para subir al avión.',
    '<b>Escala:</b> parada intermedia donde se cambia de avión.',
    '<b>Trasbordo propio:</b> al cambiar de avión nadie nos lleva: nosotros caminamos de un vuelo al otro.',
    '<b>Maleta facturada:</b> la maleta grande que se entrega en el mostrador y viaja en la bodega.',
    '<b>Tarifa fija:</b> el taxi cobra lo mismo sin importar el tráfico.',
    '<b>Eurostar:</b> el tren rápido de Londres a París.',
    '<b>RER y Cercanías:</b> los trenes que salen del centro hacia las afueras y el aeropuerto, en París y en Madrid.',
    '<b>ETA:</b> el permiso electrónico para entrar al Reino Unido.'
  ] },
  { label: 'Agencia', value: 'Town Tkt Office · Av. La Reforma 8-60 zona 9, Edificio Galerías Reforma · Tel. 2202-4949', href: 'tel:+50222024949' }
];

const telHref = (tel) => `tel:${tel.replace(/[^+\d]/g, '')}`;

function stayActionsHtml(h) {
  if (!h.q) return '';
  const i = stays.indexOf(h);
  return `<div class="hotel-actions"><a class="chip-btn" href="${directionsUrl(h, '')}" target="_blank" rel="noopener">Cómo llegar</a><button type="button" class="chip-btn" data-taxi="${i}">Mostrar al taxista</button></div>`;
}

// Guía corta de la app, al final de la pestaña Hoy.
const howHtml = `<details class="how-box"><summary>¿Cómo se usa esta app?</summary>
  <ul>
    <li><b>☀️ Hoy:</b> lo que toca hoy y lo que falta por hacer.</li>
    <li><b>📅 Viaje:</b> el plan de cada día, los hoteles y los vuelos.</li>
    <li><b>📍 Lugares:</b> toca una ciudad para ver su mapa, los tours, dónde comer y cómo moverse.</li>
    <li><b>☑️ Listas:</b> pendientes, entradas por comprar y qué llevar. Toca el cuadrito para marcar lo que ya está.</li>
    <li><b>🛟 Ayuda:</b> cuánto es en quetzales, emergencias, carteristas y datos útiles.</li>
    <li>Los botones de arriba cambian según la pestaña y llevan directo a cada parte.</li>
    <li>Lo que tiene una flecha ↗ abre Google Maps o la página para comprar.</li>
    <li>Las marcas ✓ y los favoritos ★ se guardan solo en este celular.</li>
  </ul></details>`;

// ---------- "Hoy": antes del viaje, cómo vamos; durante el viaje, el plan del día ----------
function daysUntil(iso, fromIso) {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = iso.split('-').map(Number);
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
}

// Mensaje para la familia: abre la pestaña Hoy antes del viaje y la cierra durante el viaje.
const familyHtml = `<article class="family-note">
    <p class="family-title">Para nuestra familia</p>
    <p>Gracias, Dios, por la vida, la salud y el trabajo que hacen posible este viaje, y sobre todo por dejarnos vivirlo juntos.</p>
    <p>Vamos a conocer ciudades hermosas, pero lo más valioso va sentado a nuestro lado. Que en estos días tengamos paciencia para esperarnos, ganas de reírnos y tiempo para escucharnos.</p>
    <p>Que no se nos olvide que todo lo que tenemos es un regalo. Cuídanos en cada camino, Señor, y tráenos de vuelta a casa más unidos que cuando salimos.</p>
    <p class="family-amen">Amén.</p>
  </article>`;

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
    const left = pendientes.filter((it) => !isChecked(it)).length;
    section.innerHTML = `
      ${familyHtml}
      <p class="section-label">Hoy · ${longDate}</p>
      <h2>Preparando el viaje</h2>
      <div class="stat-row">
        <div class="stat"><strong>${first}</strong><span>${plural(first, 'día', 'días')} para que salgan Christofer y Fabián</span><em>Lun 21 dic · 6:15 PM</em></div>
        <div class="stat"><strong>${rest}</strong><span>${plural(rest, 'día', 'días')} para que salgamos los demás</span><em>Vie 25 dic · 6:15 PM</em></div>
      </div>
      ${warnBanner('Christofer y Fabián: lean esto sobre los carteristas antes de salir.')}
      <button type="button" class="main-btn pend-btn" data-goto="pendientes">${left ? `Ver los pendientes · ${plural(left, 'falta', 'faltan')} ${left}` : 'Pendientes listos · ver listas'}</button>
      ${howHtml}`;
    return null;
  }

  const todays = itinerary.filter((it) => dayIso(it.day) === t);
  const tomorrowIso = isoOf(new Date(y, mo - 1, d + 1));
  const tomorrow = itinerary.filter((it) => dayIso(it.day) === tomorrowIso);
  const tonight = stays.filter((h) => h.from <= t && t < h.to);
  const place = todays.map(placeOf).filter(Boolean).pop() || null;
  const restDays = daysUntil('2026-12-25', t);

  // Nota de la portada durante el viaje.
  const note = document.getElementById('departedNote');
  const dayNumber = daysUntil(t, TRIP_FIRST) + 1;
  note.textContent = restDays > 0
    ? `Día ${dayNumber} de 18 · Christofer y Fabián ya están de viaje. Los demás salimos en ${restDays} ${plural(restDays, 'día', 'días')}.`
    : `Día ${dayNumber} de 18${dayPlace[dayNumber] ? ` · ${dayPlace[dayNumber] === 'Disneyland Paris' ? 'Disney' : dayPlace[dayNumber]}` : ''}`;

  const dayHtml = (it) => {
    const plan = it.plan || [];
    return `<article class="day-card${it.free ? ' free' : ''}" data-day="${it.day}">
      <span class="day-date">${it.date}</span>
      <span class="day-title">${it.title}</span>
      <p class="day-text">${it.text}</p>
      ${plan.length ? `<ul class="day-plan">${plan.map((line) => `<li>${line}</li>`).join('')}</ul>` : ''}
      ${tourChipsHtml(toursOn(t).filter((x) => (x.place === 'Londres') === !!it.free))}
    </article>`;
  };

  section.innerHTML = `
    <p class="section-label">Hoy · ${longDate}</p>
    <h2>${todays.length ? todays[todays.length - 1].title : 'Día de viaje'}</h2>
    <div class="day-list plain">${todays.map(dayHtml).join('')}</div>
    ${t <= '2026-12-26' ? warnBanner('Christofer y Fabián: ojo con los carteristas. Repasen las 6 reglas.') : t <= '2027-01-01' ? warnBanner('Ojo con los carteristas en París: metro y lugares turísticos.', 'paris') : t <= '2027-01-03' ? warnBanner('Ojo con los carteristas en Praga: tranvía 22, Puente de Carlos y el Reloj.', 'praga') : warnBanner(t === '2027-01-05' ? 'Hoy es la Cabalgata: el gentío más grande del viaje. Ojo con los carteristas.' : 'Ojo con los carteristas en Madrid: Sol, Gran Vía y el metro.', 'madrid')}
    ${tonight.length ? `<p class="rec-sub">Esta noche dormimos en</p>
    <div class="hotel-list">${tonight.map((h) => `<article class="hotel-card${h.pending ? ' pending' : ''}">
      <span class="hotel-city">${h.city}</span>
      <span class="hotel-name">${h.name || h.pending}</span>
      ${h.addr && h.q ? `<p>${h.q}${h.tel ? `<br />Tel: <a href="${telHref(h.tel)}">${h.tel}</a>` : ''}</p>` : ''}
      ${stayActionsHtml(h)}
    </article>`).join('')}</div>` : ''}
    <div class="today-actions">
      ${place ? `<button type="button" class="main-btn" data-open-place="${place}">Mapa y lugares de ${place === 'Disneyland Paris' ? 'Disney' : place}</button>` : ''}
      ${tomorrow.map((it) => `<p class="today-next"><b>Mañana:</b> ${it.title} · ${it.date}</p>`).join('')}
      ${restDays > 0 ? `<p class="today-next"><b>Los demás:</b> salimos en ${restDays} ${plural(restDays, 'día', 'días')}, el viernes 25.</p>` : ''}
    </div>
    ${familyHtml}
    ${howHtml}`;
  return place;
}

// ---------- Pestañas ----------
const icon = (paths) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const tabs = [
  { id: 'hoy', label: 'Hoy', icon: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'), chips: [] },
  { id: 'viaje', label: 'Viaje', icon: icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), chips: [{ id: 'dias', label: 'Día a día' }, { id: 'hoteles', label: 'Hoteles' }, { id: 'vuelos', label: 'Vuelos' }] },
  { id: 'lugares', label: 'Lugares', icon: icon('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'), chips: recs.map((r) => ({ place: r.place, label: r.place === 'Disneyland Paris' ? 'Disney' : r.place })) },
  { id: 'listas', label: 'Listas', icon: icon('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'), chips: [{ id: 'pendientes', label: 'Pendientes' }, { id: 'entradas', label: 'Entradas' }, { id: 'clima', label: 'Clima y maleta' }] },
  { id: 'ayuda', label: 'Ayuda', icon: icon('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M14.83 9.17l4.24-4.24M4.93 19.07l4.24-4.24"/>'), chips: [{ id: 'moneda', label: 'Moneda' }, { id: 'ayuda', label: 'Emergencias' }, { warn: true, label: '⚠️ Carteristas' }, { id: 'datos', label: 'Datos útiles' }] }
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
  nav.innerHTML = tb.chips.map((c) => `<button type="button" ${c.warn ? 'data-warning' : (c.place ? `data-open-place="${c.place}"` : `data-goto="${c.id}"`)}>${c.label}</button>`).join('');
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
      <label><input type="checkbox" data-check="${it.id}"${isChecked(it) ? ' checked' : ''}${it.done ? ' disabled' : ''} /><span><b>${it.title}</b>${tourByEntrada(it.id) ? ` ${tourTag(tourByEntrada(it.id))}` : ''}${it.text ? `<br />${it.text}` : ''}</span></label>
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
      ${h.book ? `<p class="hotel-book">✓ ${h.book}</p>` : ''}
      ${stayActionsHtml(h)}
    </article>`).join('');

  dayList.innerHTML = itinerary.map((d) => {
    const isToday = dayIso(d.day) === today;
    const isPast = today <= TRIP_LAST && dayIso(d.day) < today;
    return `
    <article class="day-card${d.free ? ' free' : ''}${isToday ? ' today' : ''}${isPast ? ' past' : ''}" data-day="${d.day}">
      <span class="day-date">${d.date}${isToday ? ' <b class="today-badge">Hoy</b>' : ''}</span>
      <span class="day-title">${d.title}</span>
      <p class="day-text">${d.text}</p>
      ${d.plan ? `<details class="day-more"${isToday ? ' open' : ''}><summary>el plan del día</summary>
      <ul class="day-plan">${d.plan.map((it) => `<li>${it}</li>`).join('')}</ul>
      ${tourChipsHtml(toursOn(dayIso(d.day)).filter((x) => (x.place === 'Londres') === !!d.free))}
      </details>` : ''}
    </article>`;
  }).join('');

  // El viaje de un vistazo: una fila por ciudad, que baja hasta su primer día.
  const glance = document.getElementById('tripGlance');
  if (glance) {
    glance.innerHTML = legs.map((g) => `<button type="button" class="glance-row" data-day-go="${g.day}"${g.free ? ' data-free' : ''}>
      <span class="glance-ico">${g.icon}</span>
      <span class="glance-text"><b>${g.place}</b><i>${g.who}</i></span>
      <span class="glance-dates">${g.dates}</span>
    </button>`).join('');
  }

  // En las tarjetas de vuelo, el nombre de la ciudad debajo del código del aeropuerto.
  document.querySelectorAll('.flight-card strong').forEach((el) => {
    const name = airports[el.textContent.trim()];
    if (name) el.dataset.city = name;
  });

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
        ${r.place === 'Londres' ? warningHtml() : ''}
        ${r.place === 'París' ? warnBanner('Carteristas en París: repasen las reglas.', 'paris') : ''}
        ${r.place === 'Praga' ? warnBanner('Carteristas en Praga: tranvía 22, Puente de Carlos y el Reloj.', 'praga') : ''}
        ${r.place === 'Madrid' ? warnBanner('Carteristas en Madrid: Sol, Gran Vía, el metro y la Cabalgata.', 'madrid') : ''}
        ${maps[r.place] ? `<p class="rec-sub">Mapa · toca un número o un dibujo para ver qué es y cómo llegar</p>
        <div class="rec-map" data-place="${r.place}"></div>
        <p class="map-gps-note" data-place="${r.place}" hidden></p>
        ${mapKeyHtml(r.place)}
        ${maps[r.place].note ? `<p class="map-note">${maps[r.place].note}</p>` : ''}
        <details class="map-details"><summary>Lista de lugares del mapa · <span class="map-count">${visitedText(r.place)}</span></summary>
        <p class="map-help">★ favorito · ✓ ya fuimos. Se guarda solo en este celular.</p>
        <ul class="map-list">${mapListHtml(r.place)}</ul></details>
        ${maps[r.place].places.some((p) => p.xmas) ? `<details class="map-details"><summary>🎄 Villas navideñas del mapa · ${maps[r.place].places.filter((p) => p.xmas).length}</summary>
        <p class="map-help">Toca el nombre para verla de cerca en el mapa. Fechas de este año; las que dicen «confirmar» vienen de una sola fuente.</p>
        <ul class="st-list xmas-list">${xmasListHtml(r.place)}</ul></details>` : ''}
        ${stations[r.place] ? `<details class="map-details"><summary>Estaciones del mapa · ${stations[r.place].list.length}</summary>
        <p class="map-help">Toca el nombre de una estación para verla de cerca en el mapa.</p>
        <ul class="st-list">${stationListHtml(r.place)}</ul></details>` : ''}` : ''}
        <p class="rec-tip"><b>Ojo:</b> ${r.tip}</p>
        <p class="rec-sub">Toca un tema para abrirlo</p>
        <div class="sec-list">
        ${sec('ver', '⭐', 'Qué ver y hacer', count(r.items.length, 'recomendación', 'recomendaciones'), listHtml(r.items))}
        ${sec('tours', '🎟', 'Tours y entradas', (tours[r.place] || []).length ? `${count(tours[r.place].length, 'lugar', 'lugares')} · precios y dónde se toman` : '', toursHtml(r.place))}
        ${sec('navidad', '🎄', 'Navidad', 'Villas, luces y qué hacer en estas fechas', listHtml(r.xmas, 'rec-xmas'))}
        ${sec('comida', '🍴', 'Dónde comer y postres', maps[r.place] ? `${count(foodPlaces(r.place).filter((x) => x.p.food === 'r').length, 'restaurante', 'restaurantes')} · ${count(foodPlaces(r.place).filter((x) => x.p.food === 'd').length, 'postre', 'postres')}` : '', foodHtml(r.place))}
        ${sec('tiendas', '🛍️', 'Tiendas de ropa y outlets', maps[r.place] ? count(maps[r.place].places.filter((p) => p.shop).length, 'tienda', 'tiendas') : '', shopHtml(r.place))}
        ${sec('mover', '🚇', 'Cómo moverse', 'Metro, tren, boletos y aeropuerto', transitHtml(r.place))}
        ${sec('hotel', '🏨', r.nearby2 ? 'Desde el hotel 1' : 'Desde nuestro hotel', r.hotel, listHtml(r.nearby, 'rec-nearby'))}
        ${sec('hotel', '🏨', 'Desde el hotel 2', r.hotel2, listHtml(r.nearby2, 'rec-nearby'))}
        </div>
        </div>
      </details>`).join('');
    recList.querySelectorAll('details.rec-card').forEach((card) => {
      card.addEventListener('toggle', () => { if (card.open) initMap(card.querySelector('.rec-map')); });
    });
  }

  infoList.innerHTML = info.map((i) => `
    <div class="info-row">
      <span class="info-label">${i.label}</span>
      ${i.list ? `<ul class="info-list">${i.list.map((it) => `<li>${it}</li>`).join('')}</ul>` : `<span class="info-value">${i.href ? `<a href="${i.href}">${i.value}</a>` : i.value}</span>`}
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
  const stBtn = ev.target.closest('[data-station]');
  if (stBtn) { showStation(stBtn.dataset.station, Number(stBtn.dataset.i)); return; }
  const dayGo = ev.target.closest('[data-day-go]');
  if (dayGo) {
    const card = document.querySelector(`#dayList .day-card${'free' in dayGo.dataset ? '.free' : ':not(.free)'}[data-day="${dayGo.dataset.dayGo}"]`);
    if (card) {
      const more = card.querySelector('.day-more');
      if (more) more.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }
  const warnBtn = ev.target.closest('[data-warning]');
  if (warnBtn) { goToWarning(warnBtn.dataset.warning); return; }
  const tourMap = ev.target.closest('[data-tour-map]');
  if (tourMap) { showTourOnMap(tourMap.dataset.tourMap, Number(tourMap.dataset.i)); return; }
  const tourGo = ev.target.closest('[data-tour-go]');
  if (tourGo) { goToTour(tourGo.dataset.tourGo, Number(tourGo.dataset.i)); return; }
  const mark = ev.target.closest('.mark-btn');
  if (mark) { toggleMark(mark); return; }
  if (ev.target.closest('[data-close-dialog]')) ev.target.closest('dialog').close();
});

// Abrir o cerrar la explicación del mapa en una ciudad la deja igual en todas.
document.addEventListener('toggle', (ev) => {
  const key = ev.target;
  if (!key.classList || !key.classList.contains('map-key')) return;
  store.set('nv-key', key.open ? 1 : 0);
  document.querySelectorAll('details.map-key').forEach((d) => { if (d.open !== key.open) d.open = key.open; });
}, true);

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

// Franja detrás de la hora y la batería al bajar (ver body.scrolled en styles.css).
const markScrolled = () => document.body.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', markScrolled, { passive: true });
markScrolled();
