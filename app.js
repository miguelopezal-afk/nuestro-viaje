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
    kicker.textContent = '¡Ya empezó nuestra Navidad en Europa!';
  }
}

// letter: mensaje de su mamá y Miguel. Es sorpresa: no aparece hasta que llega ese día en el celular.
const letterHtml = (it) => (it.letter && todayIso() >= dayIso(it.day) ? `<div class="day-letter">${it.letter.map((p) => `<p>${p}</p>`).join('')}<p class="day-letter-sign">Los amamos,<br />su mamá y yo</p></div>` : '');

const itinerary = [
  { day: 1, free: true, date: 'Lun 21 dic · Guatemala → Madrid', title: 'Christofer y Fabián, ustedes van de primero', text: 'Ustedes dos abren el viaje, muchá. Salen de La Aurora a las 18:15 en el IB222, con escala en San Salvador, y se echan la noche en el avión rumbo a Madrid.', plan: ['Llévense el mismo pasaporte con el que sacaron el ETA del Reino Unido, que ya está aprobado.', 'Estén en La Aurora como 3 horas antes, no vayan a andar a las carreras.', 'Nos avisan cuando ya estén por despegar, porfa.'] },
  { day: 2, free: true, date: 'Mar 22 dic · Madrid → Londres', title: 'Christofer y Fabián, ya llegan a Londres', text: 'Aterrizan en Madrid (T4S) a las 14:05 y agarran el IB721 a las 15:50. Llegan a Heathrow (T5) a las 17:15.', plan: ['En Madrid solo tienen 1 h 45 min: váyanse de una vez a la puerta del IB721, no se queden papando moscas.', 'De Heathrow al hotel agarren la línea Piccadilly ahí mismo en la T5 hasta Gloucester Road; son como 45 minutos.', 'Dejen sus chivas en el London Marriott Kensington y cenen tranquilos. Nos escriben al llegar, no se les vaya a olvidar.'] },
  { day: 3, free: true, date: 'Mié 23 dic · Londres', title: 'Christofer y Fabián, a la Torre de Londres', text: 'Es su primer día completo en Londres. ¡Aprovéchenlo, muchá!', plan: ['Vayan hoy a la Torre de Londres, porque cierra del 24 al 26, y de ahí se van al Tower Bridge.', 'En la noche salgan a ver las luces de Regent Street y Covent Garden. Se ponen bien chileras.'] },
  { day: 4, free: true, date: 'Jue 24 dic · Londres', title: 'Christofer y Fabián, su Nochebuena', text: 'Pasan la Nochebuena en Londres. Ojo, que varios lugares cierran temprano.', plan: ['Vayan a conocer Westminster, el Big Ben y el London Eye.', 'Si les da tiempo, vean el cambio de guardia en Buckingham; antes chequeen el horario.', 'Vayan a los villancicos o a la misa de medianoche, en la Abadía de Westminster o en St Paul’s. Es gratis, pero lleguen con tiempo.'] },
  { day: 5, free: true, date: 'Vie 25 dic · Londres', title: 'Christofer y Fabián, feliz Navidad', letter: ['Hijos, feliz Navidad.', 'Es raro no tenerlos hoy en la mesa, pero nos llena de alegría saber que están juntos viviendo algo que van a recordar toda la vida.', 'Cuídense el uno al otro, ríanse mucho y dense un abrazo de nuestra parte. Le damos gracias a Dios por ustedes, hoy y todos los días.', 'Mañana nos vemos en París y ese abrazo se los damos en persona.'], text: 'Les toca la Navidad en Londres. No hay metro y casi todo está cerrado, así que tranquilos.', plan: ['Dense una vuelta a pie por Hyde Park y por donde está el hotel.', 'Cenen en el hotel o en un restaurante cerquita, pero reserven antes para que no se queden sin cena.', 'Dejen las maletas listas de una vez: mañana nos vemos en París.'] },
  { day: 5, date: 'Vie 25 dic · Guatemala → Madrid', title: 'Nuestra Navidad en el aire', text: 'Hoy nos toca a nosotros. Salimos de La Aurora a las 18:15 en el IB222, con escala en San Salvador, y nos echamos la noche en el avión rumbo a Madrid.', plan: ['Comamos bien antes de salir y lleguemos a La Aurora como 3 horas antes.', 'Váyanse con ropa cómoda y lleven una mudada en la mochila de mano. Tratemos de echarnos un cuaje en el avión.'] },
  { day: 6, free: true, date: 'Sáb 26 dic · Londres → París', title: 'Christofer y Fabián, los esperamos en París', text: 'Se vienen de Londres a París en el tren Eurostar de las 15:31 y por fin nos juntamos los seis.', plan: ['Entreguen la habitación antes de las 12:00 y dejen las maletas en recepción mientras almuerzan por ahí cerca.', '<b>Salgan del hotel a las 13:15</b> para St Pancras, en taxi (como 30 minutos) o en la línea Piccadilly (como 25). No se me atrasen.', 'Estén en la estación St Pancras a las 14:00, porque hay control de pasaportes antes de subir.', 'Su tren Eurostar sale a las 15:31 y llega a París (Gare du Nord) a las 18:49.', 'De Gare du Nord a Disney: RER B o D hasta Châtelet–Les Halles y RER A hasta Marne-la-Vallée Chessy, como 55 minutos.', 'Ahí nos juntamos en Les Villages Nature Paris.'] },
  { day: 6, date: 'Sáb 26 dic · Madrid → París', title: '¡Ya estamos en Europa, muchá!', text: 'Aterrizamos en Madrid (T4S) a las 14:05 y agarramos el IB589 a las 15:45. Llegamos a París Charles de Gaulle (T2D) a las 17:55 y de ahí nos vamos a Les Villages Nature Paris, nuestro hotel de Disney. Christofer y Fabián también llegan hoy: por fin vamos a estar todos.', plan: ['La conexión en Madrid está cortita (1 h 40 min): nos vamos de una vez a la puerta del IB589, sin parar en nada.', 'De CDG nos vamos a Disney: como 40 min en carro, o en el bus Magical Shuttle.', 'Si todavía nos quedan pilas, nos metemos un rato al Aqualagon del hotel. Cenamos y a dormir, que mañana empieza lo bueno.'] },
  { day: 7, date: 'Dom 27 dic · Disneyland Paris', title: 'Nuestro primer día de Disney', text: 'Hoy tenemos todo el día para los parques.', plan: ['Lleguemos cabal a la hora que abren y empecemos por Fantasyland: Peter Pan, Dumbo e It’s a Small World.', 'Nos seguimos a Adventureland con Piratas del Caribe y a Frontierland con Big Thunder Mountain.', 'En la tarde vemos el desfile de Navidad por Main Street.', 'En la noche, los fuegos artificiales frente al castillo. Van a estar chileros.'] },
  { day: 8, date: 'Lun 28 dic · Disneyland Paris', title: 'Nuestro segundo día de Disney', text: 'Hoy vamos al otro parque y repetimos lo que más nos haya cuadrado.', plan: ['En la mañana vamos al segundo parque (Disney Adventure World, antes Walt Disney Studios): World of Frozen, Ratatouille, Avengers y Toy Story.', 'En la tarde regresamos a Disneyland Park: Discoveryland (Buzz Lightyear, Star Wars Hyperspace Mountain) y las que más nos gustaron, otra vez.', 'Tomémonos fotos con los personajes y compremos los recuerditos.'] },
  { day: 9, date: 'Mar 29 dic · Disney → París', title: 'Nos pasamos al centro', text: 'Pasamos la última mañana en Disney y nos vamos al centro de París.', plan: ['Aprovechemos la última mañana en Disney o comamos con los personajes.', 'Nos vamos al centro de París; el tren RER A llega directo en unos 40 min.', 'Al atardecer subimos a la Torre Eiffel, con los boletos ya comprados.', 'En la noche vemos cómo brilla la torre desde Trocadero y las luces de los Campos Elíseos.', 'Aguas: el Louvre cierra los martes, por eso lo dejamos para mañana.'] },
  { day: 10, date: 'Mié 30 dic · París', title: 'Nuestro día en París', text: 'Tenemos todo el día para andar paseando juntos por la ciudad.', plan: ['En la mañana vamos al Louvre, con las entradas ya compradas, y nos damos una vuelta por el Jardín de las Tullerías.', 'Al mediodía, Notre-Dame, la Sainte-Chapelle y una crepa en la Île de la Cité.', 'En la tarde vemos el árbol de Navidad de las Galerías Lafayette y subimos a la terraza.', 'En la noche, vuelta en barco por el Sena con toda la ciudad iluminada.', 'Dejemos las maletas listas de una vez: mañana nos pasamos al apartamento de los Campos Elíseos.'] },
  { day: 11, date: 'Jue 31 dic · París', title: 'Despedimos el año en París', text: 'Nos pasamos al apartamento de los Campos Elíseos y recibimos juntos el 2027, cerquita del Arco del Triunfo. ¡Qué chilero!', plan: ['Salimos del apartamento del Louvre antes de las 10:00 y pedimos que nos guarden las maletas hasta la tarde.', 'Entramos al apartamento de los Campos Elíseos entre las 15:00 y las 22:00.', 'En la tarde vamos al Arco del Triunfo y caminamos por los Campos Elíseos con las luces de Navidad.', 'Cenamos temprano cerca del apartamento. Hay que reservar, porque esa noche muchos restaurantes tienen menú especial.', 'A medianoche vemos las luces y los fuegos del Arco del Triunfo. Con los patojos mejor desde una calle de al lado, no en plena avenida.', 'Les pido a todos, porfa, que dejen las maletas listas antes de salir a ver los fuegos. La van pasa por nosotros a las 4:00 y nos vamos todos juntos al aeropuerto: Christofer vuela a las 06:50 y los demás a las 07:10.', 'Echémonos un cuaje en la tarde, porque esta noche vamos a dormir bien poquito.'] },
  { day: 12, date: 'Vie 1 ene · París → Praga', title: '¡Feliz Año Nuevo, familia!', text: 'Empezamos el 2027 madrugando: salimos todos juntos del apartamento como a las 4:00. Christofer, vos volás de París a Madrid (IB592, 06:50) y de ahí te regresás a Guatemala (IB221, 11:50). Los demás volamos a Praga con Air France (AF1182, 07:10) y llegamos a las 09:05.', plan: ['4:00 · La van nos lleva a los seis al aeropuerto CDG. Los dos vuelos salen de la terminal 2: el de Air France, de la 2F; el de Iberia, chequealo en tu tarjeta de embarque, Christofer.', 'Christofer: tu IB592 sale a las 06:50. Llegás a Madrid T4 a las 09:05 y te pasás a la T4S para el IB221 de las 11:50. Llegás a Guatemala a las 16:45. Nos vas avisando en cada parada, vos.', 'Los demás salimos en el AF1182 a las 07:10, desde la terminal 2F. Tenemos que estar en el aeropuerto a las 5:00 con el check-in en línea ya hecho.', '09:05 · Llegamos a Praga, terminal 2. Nos vamos al Mamaison en Bolt, Uber o taxi; pedimos una van.', 'La habitación del Mamaison está pagada desde el 31, así que podemos entrar al llegar y descansar un rato.', 'En la tarde nos vamos a pie a la Plaza de la Ciudad Vieja: el Reloj Astronómico y el mercado de Navidad.', 'Probemos el trdelník y un chocolatito caliente en el mercado.'] },
  { day: 13, date: 'Sáb 2 ene · Praga', title: 'Nuestro día en Praga', text: 'Hoy conocemos Praga con calma, sin andar a las carreras.', plan: ['Vamos al Castillo de Praga: la Catedral de San Vito y el Callejón del Oro.', 'Al mediodía vemos el cambio de guardia en la entrada del castillo.', 'Bajamos a pie por Malá Strana, cruzamos el Puente de Carlos y subimos en funicular al mirador de Petřín.', 'Cenamos comida checa: goulash o svíčková. ¡Hay que probar, muchá!'] },
  { day: 14, date: 'Dom 3 ene · Praga → Madrid', title: 'Nos despedimos de Praga', text: 'Pasamos la mañana en Praga, paramos en un outlet junto al aeropuerto y volamos a Madrid a las 18:00, con escala en Palma de Mallorca. Llegamos a Madrid a las 23:20 y al hotel ya pasada la medianoche.', plan: ['Vamos al Puente de Carlos bien tempranito, cuando casi no hay gente, para las fotos.', 'Damos la última vuelta por el mercado de Navidad y compramos los recuerditos. Regresamos al hotel por las maletas con tiempo.', '12:00 · Entregamos la habitación y nos vamos con todo y maletas al outlet POP Airport, junto al aeropuerto. Almorzamos y vemos las tiendas; las maletas las guardan gratis en el Info Center.', '15:15 · Salimos del outlet al aeropuerto de Praga, a unos 5 minutos en carro. Lleven en el celular las tarjetas de embarque de los dos vuelos.', '18:00 · Volamos con Smartwings (QS1164) a Palma de Mallorca y llegamos a las 20:35. Cenemos en el aeropuerto de Praga o llevemos algo, porque en la escala no nos va a dar tiempo.', 'En Palma tenemos 1 h 20 min y el trasbordo es por nuestra cuenta: nos vamos de una vez a la puerta del otro vuelo, sin parar. Si el primer vuelo se atrasa, le avisamos de una vez a Kiwi.com: la conexión está cubierta por su garantía.', '21:55 · Volamos con Iberia Express (IB1672) a Madrid y llegamos a las 23:20 a la terminal 4.', 'Agarramos taxi al Mola Suites (33 € por carro; como somos 5 con maletas, dos taxis o una van). Llegamos como a las 00:30.'] },
  { day: 15, date: 'Lun 4 ene · Madrid', title: 'Nuestro primer día en Madrid', text: 'Anoche llegamos tardísimo, así que hoy empezamos sin prisa.', plan: ['Desayunamos tranquilos cerca del hotel.', 'Vamos al Parque del Retiro: los botes del lago y el Palacio de Cristal.', 'Pasamos por la Puerta de Alcalá y la Plaza de Cibeles.', 'En la tarde, la Puerta del Sol, el oso y el madroño, y la Plaza Mayor.', 'Cerramos con chocolate con churros en San Ginés.'] },
  { day: 16, date: 'Mar 5 ene · Madrid', title: 'Vamos a la Cabalgata de Reyes', text: 'Paseamos por Madrid y en la tarde vemos juntos la Cabalgata de Reyes.', plan: ['En la mañana vamos al Palacio Real y a la Catedral de la Almudena.', 'Al mediodía picamos de todo un poco en el Mercado de San Miguel.', 'En la tarde, la Cabalgata. Lleguemos temprano para que los patojos agarren buen lugar.'] },
  { day: 17, date: 'Mié 6 ene · Madrid', title: 'Celebramos el Día de Reyes', text: 'Pasamos el Día de Reyes en Madrid, con su roscón y todo. Es feriado y muchas tiendas cierran.', plan: ['Desayunamos roscón de Reyes.', 'Hacemos el tour del estadio Santiago Bernabéu.', 'En la tarde vamos al Museo del Prado (chequeemos el horario del feriado) o vemos el atardecer en el Templo de Debod.', 'Muchas tiendas cierran: hagamos las compras el 4 o el 5.', 'En la noche hacemos las maletas.'] },
  { day: 18, date: 'Jue 7 ene · Madrid → Guatemala', title: 'Ya de regreso a Guate', text: 'Nos regresamos de Madrid en el IB221, que sale de la T4S a las 11:50 directo a Guatemala. Llegamos a las 16:45. Christofer ya nos espera allá, porque él se regresó el 1 de enero.', plan: ['Salimos del Mola Suites a las 8:00 en taxi a la terminal 4 (33 € por carro, como 30 minutos).', 'Tenemos que estar en el aeropuerto como 3 horas antes del vuelo de las 11:50.', '¡A las 16:45 ya estamos en Guate, con un montón de cosas que contar!'] }
];

const stays = [
  { from: '2026-12-22', to: '2026-12-26', place: 'Londres', city: 'Londres · Christofer y Fabián', dates: '22 al 26 dic', nights: '4 noches', name: 'London Marriott Hotel Kensington', addr: '147c Cromwell Road, Kensington y Chelsea, Londres SW5 0TH', tel: '+44 20 7973 1000', hours: 'Entran desde las 15:00 y salen antes de las 12:00',
    q: 'London Marriott Hotel Kensington, 147c Cromwell Road, London SW5 0TH', taxi: { phrase: 'Hello, please take me to this address. Thank you.', lines: ['London Marriott Hotel Kensington', '147c Cromwell Road', 'London SW5 0TH'] } },
  { from: '2026-12-26', to: '2026-12-29', place: 'Disneyland Paris', city: 'Disneyland Paris', dates: '26 al 29 dic', nights: '3 noches', name: 'Les Villages Nature Paris', addr: 'Tenemos hotel + entradas · 1 habitación para los 6 · Reserva n.º 37265270', hours: 'Nuestras entradas: 3 días, 2 parques (Disneyland Park y Disney Adventure World)',
    q: 'Villages Nature Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['Center Parcs Villages Nature Paris', 'Route de Villeneuve', '77700 Bailly-Romainvilliers'] } },
  { from: '2026-12-29', to: '2026-12-31', place: 'París', city: 'Centro de París', dates: '29 al 31 dic', nights: '2 noches', name: 'Apartments Du Louvre - Le Marais', addr: '4 Rue Etienne Marcel, 2º distrito, 75002 París', tel: '+33 1 88 40 13 85', hours: 'Entramos de 15:00 a 18:00 y salimos antes de las 10:00',
    q: '4 Rue Étienne Marcel, 75002 Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['Apartments du Louvre – Le Marais', '4 rue Étienne Marcel', '75002 Paris'] } },
  { from: '2026-12-31', to: '2027-01-01', place: 'París', city: 'París · Año Nuevo', dates: '31 dic al 1 ene', nights: '1 noche', name: 'Champs Elysée Arc de Triomphe 2 Bedroom Apartment', addr: '5 Rue de Courcelles, 8º distrito, 75008 París', hours: 'Entramos de 15:00 a 22:00 y salimos antes de las 11:00',
    q: '5 Rue de Courcelles, 75008 Paris', taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à cette adresse, s’il vous plaît ? Merci.', lines: ['5 rue de Courcelles', '75008 Paris', '(près des Champs-Élysées)'] } },
  { from: '2027-01-01', to: '2027-01-03', place: 'Praga', city: 'Praga', dates: '31 dic al 3 ene', nights: 'llegamos el 1 ene', name: 'Mamaison Residence Downtown Prague', addr: 'Na Rybníčku 5, 120 00 Praga', tel: '+420 221 022 102', hours: 'Entramos desde las 15:00 y salimos antes de las 12:00',
    q: 'Mamaison Residence Downtown Prague, Na Rybníčku 5, Praha', taxi: { phrase: 'Dobrý den, prosím, odvezte nás na tuto adresu. Děkujeme.', lines: ['Mamaison Residence Downtown Prague', 'Na Rybníčku 1329/5', '120 00 Praha 2'] } },
  { from: '2027-01-03', to: '2027-01-07', place: 'Madrid', city: 'Madrid', dates: '3 al 7 ene', nights: '4 noches · y de regreso a Guate', name: 'Mola Suites', addr: 'Calle de Atocha 16, 28012 Madrid · Plaza de Jacinto Benavente, a 5 minutos de Sol', hours: 'Entramos desde las 15:00 y salimos antes de las 11:00 (tenemos que confirmarlo con el hotel)',
    q: 'Mola Suites, Calle de Atocha 16, 28012 Madrid', taxi: { phrase: 'Buenas noches. A esta dirección, por favor. Gracias.', lines: ['Mola Suites', 'Calle de Atocha 16', '28012 Madrid', '(Plaza de Jacinto Benavente)'] } }
];

const recs = [
  {
    photo: 'assets/foto-londres.jpg',
    place: 'Londres', who: 'Christofer y Fabián · 22 al 26 dic',
    xmas: [
      '<b>Winter Wonderland en Hyde Park:</b> la villa navideña más grande de Londres, con juegos mecánicos, pista de hielo, circo, mercado y comida. Abre todos los días hasta el 3 de enero, menos el 25. Compren la entrada en línea de una vez.',
      '<b>Southbank Centre Winter Market:</b> casitas de madera junto al Támesis, al lado del London Eye, con comida y vino caliente. Les queda cabal después de Westminster el 24.',
      '<b>Leicester Square y Covent Garden:</b> mercadito navideño en Leicester Square y el árbol gigante con decoración en Covent Garden; vayan en la noche del 24, se pone chilero.',
      '<b>Villancicos en Trafalgar Square:</b> en las tardes antes de Navidad cantan villancicos bajo el árbol que regala Noruega cada año.',
      '<b>Nochebuena (24):</b> servicio de villancicos o misa de medianoche en la Abadía de Westminster o en St Paul’s. La entrada es gratis pero se hace cola: váyanse con bastante tiempo.',
      '<b>Navidad (25):</b> todo cerrado y sin transporte. A las 15:00 vean el mensaje del Rey en la tele, como los británicos, y en la tarde dense una vuelta por Hyde Park (Winter Wonderland cierra ese día).',
      '<b>Boxing Day (26):</b> empiezan las grandes rebajas en Oxford Street y Harrods; ese mismo día nos caen en París.'
    ],
    items: [
      '<b>Westminster:</b> Big Ben, el Parlamento y la Abadía de Westminster; crucen el puente para ver el London Eye y, si se animan, súbanse.',
      '<b>Buckingham:</b> vean el cambio de guardia (el horario está en la web de la Guardia Real) y caminen por St James’s Park hasta Trafalgar Square.',
      '<b>Torre de Londres:</b> las Joyas de la Corona y los Beefeaters; después crucen el Tower Bridge y suban al mirador de piso de vidrio. ¡Da cosa!',
      '<b>Museos gratis:</b> British Museum (la Piedra Rosetta), National Gallery en Trafalgar y el Museo de Historia Natural (su pista de hielo navideña ya no se pone).',
      '<b>Luces de Navidad:</b> Regent Street, Oxford Street, Carnaby Street y Covent Garden con su árbol gigante y mercado.',
      '<b>Camden Market:</b> puestos de comida de todo el mundo y tiendas alternativas; está cabal para almorzar.',
      '<b>Notting Hill y Portobello Road:</b> casas de colores y el mercado (los sábados está completo).',
      '<b>Soho y Chinatown:</b> para cenar y salir en la noche; Leicester Square está al lado.',
      '<b>Harry Potter:</b> andén 9¾ en la estación de King’s Cross (gratis) o el tour de los estudios Warner Bros (reserven con un montón de anticipación).',
      '<b>Fútbol:</b> tour del estadio de Chelsea (Stamford Bridge), Arsenal (Emirates) o Tottenham; el Boxing Day (26 dic) hay partidos de Premier League.',
      '<b>Qué comer:</b> fish & chips en un pub, un Sunday roast, el afternoon tea y el desayuno inglés completo.',
      '<b>Vistas:</b> Sky Garden (gratis, reserven en línea) o The Shard para ver toda la ciudad.'
    ],
    hotel: 'London Marriott Kensington · Cromwell Road',
    nearby: [
      '<b>Metro:</b> las estaciones Gloucester Road (líneas Piccadilly, District y Circle) y Earl’s Court están a 5 minutos a pie.',
      '<b>Desde Heathrow el 22:</b> la línea Piccadilly va directo de la T5 a Gloucester Road en unos 45 minutos, sin cambios. Sale muchísimo más barato que un taxi.',
      '<b>Caminando (10–12 min):</b> los tres museos gratis de South Kensington: Historia Natural, Ciencia y el V&A, todos sobre Cromwell Road.',
      '<b>Caminando (15–20 min):</b> Hyde Park y Kensington Gardens, el Palacio de Kensington y el Royal Albert Hall. Harrods está a 20 minutos o a una parada de metro (Knightsbridge).',
      '<b>Al centro:</b> la Piccadilly llega directo a Piccadilly Circus, Leicester Square y Covent Garden en 15 minutos; la District va a Westminster (Big Ben) en 10.',
      '<b>Día de Navidad sin metro:</b> todo lo de arriba (museos cerrados, pero parques y palacio sí) lo pueden hacer a pie desde el hotel.',
      '<b>Al Eurostar el 26:</b> salgan del hotel a las 13:15; su tren sale a las 15:31. Estén en St Pancras a las 14:00, por el control de pasaportes. En taxi son como 30 minutos; la línea Piccadilly también llega directo, en unos 25.'
    ],
    tip: 'El 25 de diciembre no hay metro, trenes ni buses en Londres y casi todo cierra, incluidos museos y restaurantes: reserven la cena de Navidad con tiempo y ese día dense una vuelta a pie cerca del hotel. El 26 (Boxing Day) salgan del hotel a las 13:15 para el Eurostar: estén en St Pancras a las 14:00, porque el tren sale a las 15:31 y la entrada cierra a las 15:01. Ese día hay transporte limitado y es día de rebajas en las tiendas. Compren una tarjeta Oyster o paguen con tarjeta sin contacto en el metro.'
  },
  {
    photo: 'assets/foto-disney.jpg',
    place: 'Disneyland Paris', who: 'Todos · 26 al 29 dic',
    xmas: [
      '<b>Navidad Encantada de Disney:</b> la temporada navideña dura hasta el 6 de enero, así que nos toca enterita: Main Street decorada, el árbol gigante en Town Square y el castillo iluminado.',
      '<b>Desfile de Navidad de Mickey:</b> pasa por Main Street en la tarde, con los personajes vestidos de Navidad. Chequeen la hora en la app y agarren lugar con tiempo.',
      '<b>Aguas con Santa:</b> Santa Claus está en el parque solo hasta el 25 de diciembre, porque sale a repartir regalos. Cuando lleguemos ya no va a estar, pero sí los personajes con ropa navideña.',
      '<b>World of Frozen (Arendelle):</b> este año celebra la Navidad por primera vez, con decoración y fiesta propia. Ideal para los patojos.',
      '<b>Disney Village en la noche:</b> luces, música y tiendas navideñas junto al lago, buen plan para ir a cenar después de los fuegos.'
    ],
    items: [
      '<b>Fantasyland (lo mejor para los patojos):</b> Peter Pan’s Flight, Dumbo, It’s a Small World, el Carrusel de Lancelot y el laberinto de Alicia.',
      '<b>Castillo de la Bella Durmiente:</b> subamos al castillo y bajemos a la cueva del dragón que está debajo.',
      '<b>Adventureland:</b> Piratas del Caribe, la isla de Peter Pan con la casa del árbol de los Robinson y Indiana Jones (para los más grandes).',
      '<b>Frontierland:</b> Big Thunder Mountain, la mejor montaña rusa familiar, y la casa embrujada Phantom Manor.',
      '<b>Discoveryland:</b> Buzz Lightyear Laser Blast (a ver quién gana en puntos), Star Wars Hyperspace Mountain y Autopia para que los patojos manejen.',
      '<b>Disney Adventure World (antes Walt Disney Studios):</b> el segundo parque cambió de nombre en 2026 y creció. Tiene World of Frozen, con el pueblo de Arendelle, el lago Adventure Bay, Ratatouille, Avengers Assemble: Flight Force, Spider-Man W.E.B. Adventure y Toy Story Playland.',
      '<b>Shows:</b> el desfile de Navidad en Main Street en la tarde y los fuegos artificiales frente al castillo en la noche; agarremos lugar 30–45 min antes.',
      '<b>Personajes:</b> Meet Mickey Mouse en Fantasyland y las princesas en Princess Pavilion; veamos los horarios en la app.',
      '<b>Comidas:</b> reservemos con anticipación una comida con personajes (Auberge de Cendrillon o Plaza Gardens); para algo rápido, Disney Village.',
      '<b>Disney Village:</b> en la noche podemos cenar, ver tiendas y dar una vuelta por el lago.',
      '<b>Nuestro hotel, Les Villages Nature Paris:</b> queda a unos 15 minutos en carro de los parques, no dentro de Disney. Hay un bus público del hotel a los parques (se paga, como 2 € por persona); chequeen los horarios para llegar a la apertura.',
      '<b>Aqualagon:</b> el parque acuático bajo techo del hotel, con agua caliente e incluido en la estadía. Nos cae al pelo la tarde del 26 al llegar del vuelo, o en la noche después de los parques. Lleven su calzoneta o traje de baño.'
    ],
    hotel: 'Les Villages Nature Paris · Bailly-Romainvilliers',
    nearby: [
      '<b>Desde CDG el 26:</b> lo más rápido es el tren TGV de la terminal 2 a Marne-la-Vallée Chessy (10 minutos, tenemos que comprar boleto) y de ahí taxi o el bus del hotel; también está el Magical Shuttle, un bus directo de unos 45 minutos.',
      '<b>A los parques:</b> bus público desde el hotel, como 20 minutos y como 2 € por persona. Chequeen la primera salida de la mañana para estar en la puerta a la apertura.',
      '<b>Las casitas tienen cocina:</b> hay supermercado en el complejo; si compramos desayuno y refacciones nos ahorramos un buen pisto, porque somos 6.',
      '<b>Cerca:</b> el outlet La Vallée Village y el centro comercial Val d’Europe, a 10 minutos en carro, por si les hace falta algo.',
      '<b>Al centro de París el 29:</b> desde la estación Marne-la-Vallée Chessy el RER A va directo a Châtelet–Les Halles en 40 minutos, y de ahí caminamos como 7 minutos al apartamento.'
    ],
    tip: 'Vamos en unas de las fechas más llenas del año, muchá: lleguemos cabal a la hora que abren y hagamos primero lo más popular. Usen la app de Disneyland Paris para ver tiempos de espera y reservar comidas, y pensemos si nos conviene el Premier Access para Peter Pan, Ratatouille y Big Thunder. Hace un friazo: pónganles a los patojos gorro, guantes y varias capas de ropa.'
  },
  {
    photo: 'assets/foto-paris.jpg',
    place: 'París', who: 'Todos · 29 dic al 1 ene · Año Nuevo',
    xmas: [
      '<b>Mercado de Navidad de las Tullerías (La Magie de Noël):</b> la villa navideña más grande de París, entre el Louvre y la Concordia. Abre hasta el 3 de enero, más o menos de 11:00 a 23:30. Entrada gratis; los juegos (rueda de la fortuna, carruseles) se pagan aparte. Nos queda a 10 minutos del apartamento del Louvre.',
      '<b>Luces de los Campos Elíseos:</b> los árboles de toda la avenida iluminados hasta principios de enero; el mejor paseo es al anochecer del 31, antes de los fuegos.',
      '<b>Otros mercados:</b> el de La Défense (línea 1 del metro, hasta el 31 de diciembre según las guías) y el de la plaza Saint-Michel, junto a Notre-Dame (hasta el 4 de enero según una guía). El de Notre-Dame cierra el 27 de diciembre, antes de que lleguemos al centro.',
      '<b>Vitrinas animadas:</b> las de las Galerías Lafayette y las de Printemps, una al lado de la otra en el Boulevard Haussmann. Los patojos se van a quedar con la boca abierta.',
      '<b>Jardin d’Acclimatation:</b> parque de juegos para patojos en el Bois de Boulogne; la línea 1 del metro llega a Les Sablons. Buena opción para la mañana del 31 desde los Campos Elíseos (chequeemos el horario).',
      '<b>Año Nuevo (31):</b> luces proyectadas en el Arco del Triunfo y fuegos a medianoche. Reservemos la cena con tiempo: esa noche muchos restaurantes solo tienen menú especial.',
      '<b>1 de enero:</b> salimos al aeropuerto a las 4:00 de la madrugada, ni modo; el vuelo a Praga es a las 07:10.'
    ],
    items: [
      '<b>Torre Eiffel:</b> subimos con boletos comprados en línea (se agotan) y en la noche vemos el centelleo de luces cada hora en punto desde Trocadero.',
      '<b>Louvre:</b> la Mona Lisa, la Venus de Milo y las antigüedades egipcias; entrada con horario reservada. Cierra los martes, así que vamos el 30.',
      '<b>Jardín de las Tullerías:</b> entre el Louvre y la Plaza de la Concordia; en estas fechas tiene el mercado de Navidad (ver arriba).',
      '<b>Île de la Cité:</b> Notre-Dame, ya reabierta (entrada gratis, mejor con reserva), y los vitrales de la Sainte-Chapelle.',
      '<b>Barco por el Sena:</b> Bateaux Mouches o Vedettes du Pont Neuf, mejor al atardecer o de noche con la ciudad iluminada.',
      '<b>Año Nuevo en los Campos Elíseos:</b> la noche del 31 hay espectáculo de luces proyectadas en el Arco del Triunfo y fuegos artificiales a medianoche. Es gratis pero se llena a reventar; con los patojos, lleguemos temprano y quedémonos en una orillita, cerca de la salida hacia el apartamento.',
      '<b>Campos Elíseos y Arco del Triunfo:</b> démonos una vuelta con las luces de Navidad y subamos al arco para ver la avenida y la Torre Eiffel.',
      '<b>Montmartre:</b> la basílica del Sacré-Cœur con vista a todo París, la Plaza del Tertre con los pintores y el funicular.',
      '<b>Galerías Lafayette:</b> el árbol de Navidad bajo la cúpula, las vitrinas animadas y la terraza gratis con vista.',
      '<b>Para los patojos:</b> el Jardín de Luxemburgo con sus juegos y barquitos, o la Ciudad de las Ciencias.',
      '<b>Qué comer:</b> crepes en la calle, croissants de panadería, chocolate caliente en Angelina y macarons de Ladurée.'
    ],
    hotel: 'H1 · Apartments du Louvre Le Marais · Rue Étienne Marcel, 2º distrito (29 al 31 dic)',
    nearby: [
      '<b>Ubicación de lujo:</b> vamos a estar en pleno centro, junto a Les Halles, entre el Louvre y el Marais. Casi todo lo importante nos queda a pie.',
      '<b>Caminando:</b> Centro Pompidou (5 min), Louvre y Tullerías (10 min), el Marais y la Plaza de los Vosgos (10 min), Notre-Dame y la Sainte-Chapelle (12 min), Pont Neuf y el Sena (8 min).',
      '<b>Rue Montorgueil:</b> a 2 minutos, la calle de mercado más rica de París: panaderías, quesos, crepes y la pastelería Stohrer, la más antigua de la ciudad. Está cabal para el desayuno.',
      '<b>Metro:</b> Étienne Marcel (línea 4) está a 2 minutos y Châtelet–Les Halles, la estación más conectada de París, a 7. Las rutas a cada lugar están arriba, en «En metro y tren».',
      '<b>Galerías Lafayette:</b> 20 minutos a pie por la Ópera, o línea 7 (metro Chaussée d’Antin).',
      '<b>Al apartamento de los Campos Elíseos el 31:</b> como somos 6 con maletas, lo más cómodo es un taxi o van (como 15–20 minutos). En metro, línea 4 hasta Strasbourg–Saint-Denis y línea 9 hasta Saint-Philippe-du-Roule, a 3 minutos del apartamento.'
    ],
    hotel2: 'H2 · Champs Elysée Arc de Triomphe Apartment · 5 Rue de Courcelles, 8º distrito (31 dic)',
    nearby2: [
      '<b>Ubicación:</b> a pocas cuadras de los Campos Elíseos, perfecto para Año Nuevo: después de los fuegos nos regresamos a pie.',
      '<b>Caminando:</b> los Campos Elíseos (como 10 min), el Arco del Triunfo (como 20 min) y el Parque Monceau, con juegos para los patojos (como 10 min, subiendo por la misma Rue de Courcelles).',
      '<b>Metro:</b> Saint-Philippe-du-Roule (línea 9) y Miromesnil (líneas 9 y 13) quedan a pocos minutos. La noche del 31 cierran algunas estaciones cerca de los Campos Elíseos.',
      '<b>Galerías Lafayette:</b> como 20 minutos a pie por el Boulevard Haussmann, por si queremos ir el 31 en la mañana.',
      '<b>A CDG el 1 de enero:</b> salimos todos juntos a las 4:00. Christofer vuela a las 06:50 y los demás a las 07:10, los dos desde la terminal 2. Somos 6 con maletas: necesitamos una van (tarifa fija de unos 56–65 € más suplementos, 35–45 minutos). Reservémosla con días de anticipación, porque en la madrugada de Año Nuevo no se encuentra taxi.'
    ],
    tip: 'El metro es la forma más rápida de moverse; cada uno necesita su tarjeta Navigo Easy o los boletos en el celular. Pónganse buzos con los carteristas en el metro, en la Torre Eiffel y en Montmartre. Muchos museos son gratis para menores de 18. El 1 de enero casi todos los museos y muchas tiendas cierran.'
  },
  {
    photo: 'assets/foto-praga.jpg',
    place: 'Praga', who: '1 al 3 ene',
    xmas: [
      '<b>Mercado de la Plaza de la Ciudad Vieja:</b> el más chilero de Europa para muchos, con el árbol gigante, el belén y las casitas de madera. Sigue abierto hasta el 6 de enero, así que nos toca.',
      '<b>Mercado de la Plaza de Wenceslao:</b> también hasta el 6 de enero, de 10:00 a 22:00. Más comida y menos gente que en la Ciudad Vieja.',
      '<b>Mariánské náměstí:</b> otro mercadito pequeño, al lado de la Ciudad Vieja, abierto hasta el 6 de enero.',
      '<b>Mercado de Havel (Havelské tržiště):</b> mercado tradicional a medio camino entre la Ciudad Vieja y Wenceslao, también con puestos hasta el 6 de enero.',
      '<b>Castillo de Praga:</b> no tiene mercado con puestos, pero hasta el 3 de enero hay un recorrido navideño gratis.',
      '<b>Aguas:</b> los mercados de Náměstí Míru (cerca del hotel) y de Náměstí Republiky cierran el 24 de diciembre. Vámonos de una vez a los del centro.',
      '<b>Qué probar en los mercados:</b> trdelník (el rollo de canela), salchichas, chocolate caliente o ponche sin alcohol para los patojos y vino caliente (svařák) para los grandes.',
      '<b>Concierto navideño:</b> en la iglesia de San Nicolás de Malá Strana hay conciertos de música clásica casi todos los días; buena opción para la tarde del 2 después del castillo.'
    ],
    items: [
      '<b>Plaza de la Ciudad Vieja:</b> el Reloj Astronómico (show cada hora en punto), la iglesia de Týn y el mercado de Navidad con su árbol gigante.',
      '<b>Puente de Carlos:</b> el puente de las estatuas; vamos bien temprano para las fotos sin gente y toquemos la estatua de San Juan Nepomuceno para la suerte.',
      '<b>Castillo de Praga:</b> la Catedral de San Vito, el Antiguo Palacio Real y el Callejón del Oro, con casitas de colores, que a los patojos les van a encantar.',
      '<b>Cambio de guardia:</b> en la entrada del castillo cada hora, y el más vistoso al mediodía con fanfarria.',
      '<b>Malá Strana:</b> el barrio debajo del castillo, con la iglesia de San Nicolás y el muro de John Lennon.',
      '<b>Colina de Petřín:</b> subimos en funicular y vemos la torre mirador (como una mini Torre Eiffel) y el laberinto de espejos, ideal para los patojos.',
      '<b>Plaza de Wenceslao:</b> la avenida principal, con otro mercado de Navidad y el Museo Nacional.',
      '<b>Barrio Judío (Josefov):</b> sinagogas y el antiguo cementerio judío.',
      '<b>Para los patojos:</b> el Museo del Juguete en el castillo o el zoológico de Praga, de los mejores de Europa.',
      '<b>Qué comer:</b> trdelník, salchichas y vino caliente en los mercados, goulash en pan, svíčková (res en salsa con knedlíky) y el pastel medovník.'
    ],
    hotel: 'Mamaison Residence Downtown · Na Rybníčku, Ciudad Nueva',
    nearby: [
      '<b>Metro y tranvía:</b> la estación I. P. Pavlova (línea C) y la parada de tranvía Štěpánská están a 3–5 minutos. Compremos boletos de 24 o 72 horas; sirven para metro, tranvía y bus.',
      '<b>Caminando:</b> Plaza de Wenceslao y su mercado de Navidad (10 min), Plaza de la Ciudad Vieja y el Reloj Astronómico (20 min), Puente de Carlos (25 min).',
      '<b>Al castillo:</b> el tranvía 22 desde Štěpánská o I. P. Pavlova sube hasta la parada Pražský hrad; así nos ahorramos la subida y bajamos a pie por Malá Strana.',
      '<b>Vyšehrad:</b> la fortaleza está a 15 minutos a pie al sur del hotel; un mirador alto y tranquilo sobre el río, con parque para los patojos.',
      '<b>Para comer cerca:</b> la zona de Vinohrady, a 10 minutos, tiene muchos restaurantes y cafés buenos y menos turísticos que el centro.',
      '<b>Al aeropuerto el 3:</b> a las 12:00 nos vamos en van con todo y maletas al outlet POP Airport (como 30–40 minutos) y de ahí al aeropuerto, que queda a 5 minutos.'
    ],
    tip: 'La moneda es la corona checa, no el euro: paguen con tarjeta o cambien en casas de cambio confiables, nunca en la calle, porque los pueden babosear. El 1 de enero, cuando llegamos, muchos lugares abren tarde o cierran, pero los mercados de Navidad siguen abiertos. Va a hacer un friazo: pónganse la ropa térmica.'
  },
  {
    photo: 'assets/foto-madrid.jpg',
    place: 'Madrid', who: '3 al 7 ene',
    xmas: [
      '<b>Aguas:</b> el mercado de Navidad de la Plaza Mayor cierra el 31 de diciembre; cuando lleguemos ya no va a estar.',
      '<b>Belenes:</b> en Madrid lo típico son los nacimientos. El de la Real Casa de Correos en la Puerta del Sol (hasta el 6 de enero, de 10:00 a 22:00), el de CentroCentro en Cibeles (hasta el 5; cierra los lunes, así que el 4 no abre, y el 5 solo de 10:30 a 13:00) y el napolitano del Palacio Real. Son gratis; a veces hay cola.',
      '<b>La Navideña en la Plaza de España:</b> villa navideña con mercadillo, pista de hielo y un árbol de 14 metros, a 10 min a pie de la Gran Vía. Según la Guía del Ocio abre hasta el 7 de enero (por confirmar).',
      '<b>Cortylandia:</b> la fachada animada de El Corte Inglés de la calle Preciados, junto a Sol, con muñecos que se mueven y canciones varias veces al día. A los patojos les va a encantar (chequeemos el horario).',
      '<b>Naviluz:</b> un bus descubierto que recorre las luces de Navidad en la noche y sale de la Plaza de Colón. Este año se llama City Tour Navidad: 20 € adultos y 17 € patojos de 7 a 11 años, solo en línea. No funciona el 5 de enero.',
      '<b>Luces de Navidad:</b> siguen hasta el 6 de enero en la Gran Vía, Sol, la calle Alcalá y Cibeles, con el árbol gigante de la Puerta del Sol.',
      '<b>Carta a los Reyes:</b> antes del 5 de enero, los patojos le pueden ir a dejar su carta al Cartero Real de los Reyes Magos (chequeemos dónde está este año).',
      '<b>Reyes (5 y 6):</b> la Cabalgata en la tarde del 5 y el roscón el 6, el día que los patojos españoles abren sus regalos.'
    ],
    items: [
      '<b>Cabalgata de Reyes (5 ene, en la tarde):</b> el gran desfile de los Reyes Magos por la Castellana y Cibeles, con carrozas y dulces para los patojos. Lleguemos temprano.',
      '<b>Roscón de Reyes (6 ene):</b> desayunémonoslo como los españoles; al que le salga la figurita tiene suerte.',
      '<b>Parque del Retiro:</b> botes en el lago, el Palacio de Cristal y los titiriteros y artistas callejeros.',
      '<b>Puerta del Sol y Plaza Mayor:</b> el kilómetro cero, el oso y el madroño, y la plaza con sus arcos.',
      '<b>Palacio Real:</b> uno de los palacios más grandes de Europa, con la Catedral de la Almudena al lado y los jardines de Sabatini.',
      '<b>Estadio Santiago Bernabéu:</b> el tour por el museo, los vestidores y la cancha del Real Madrid; reservemos en línea.',
      '<b>Museo del Prado:</b> Velázquez, Goya y El Bosco; con los patojos, hagamos una visita cortita a las obras principales.',
      '<b>Gran Vía:</b> la avenida de los edificios chileros y las tiendas, con luces de Navidad.',
      '<b>Templo de Debod:</b> un templo egipcio de verdad, con el mejor atardecer de Madrid.',
      '<b>Para los patojos:</b> el Parque Warner, el Zoo Aquarium o el Museo del Ferrocarril.',
      '<b>Qué comer:</b> chocolate con churros en San Ginés, bocadillo de calamares en la Plaza Mayor, tapas en el Mercado de San Miguel y jamón ibérico.'
    ],
    hotel: 'Mola Suites · Calle de Atocha 16, junto a Sol',
    nearby: [
      '<b>Ubicación:</b> en la Plaza de Jacinto Benavente, al lado del Teatro Calderón. Es pleno centro: casi todo lo hacemos a pie.',
      '<b>Caminando:</b> Puerta del Sol y Plaza Mayor (5 min), San Ginés y Mercado de San Miguel (7 min), Gran Vía (11 min), Palacio Real y Museo del Prado (como 15 min cada uno, en direcciones opuestas).',
      '<b>Metro:</b> Tirso de Molina (línea 1) a 4 minutos y Sol (líneas 1, 2 y 3) a 5.',
      '<b>Llegada el 3 de enero:</b> aterrizamos a las 23:20 en la terminal 4. A esa hora nos vamos en taxi: tarifa fija de 33 € por carro; para 5 con maletas, dos taxis o una van. Como 30 minutos.',
      '<b>Al aeropuerto el 7:</b> nos vamos en taxi a la terminal 4, saliendo a las 8:00. En tren también se puede: línea 1 de Tirso de Molina a Atocha (3 paradas) y ahí el Cercanías C-1 o C-10 directo a la T4.'
    ],
    tip: 'El 6 de enero es feriado y muchas tiendas cierran: hagamos las compras el 4 o el 5. Los españoles cenan bien tarde: muchos restaurantes abren para cenar a las 20:30 o 21:00. Nuestro hotel queda junto a Sol, la zona con más carteristas: dejen lo de valor en la habitación y anden buzos. El 7 volamos a las 11:50 desde la T4S: tenemos que estar en el aeropuerto como 3 horas antes.'
  }
];

// ---------- Fechas del viaje y modo "Hoy" ----------
// El viaje de un vistazo (pestaña Viaje) y nombres de los aeropuertos.
const legs = [
  { day: 1, free: true, icon: '🇬🇧', place: 'Londres', dates: '22 al 26 dic', who: 'Christofer y Fabián, solo ustedes dos' },
  { day: 6, icon: '🏰', place: 'Disneyland Paris', dates: '26 al 29 dic', who: 'Aquí ya nos juntamos los seis' },
  { day: 9, icon: '🇫🇷', place: 'París', dates: '29 dic al 1 ene', who: 'Vamos los seis · Año Nuevo' },
  { day: 12, icon: '🇨🇿', place: 'Praga', dates: '1 al 3 ene', who: 'Vamos cinco; Christofer se regresa a Guate' },
  { day: 15, icon: '🇪🇸', place: 'Madrid', dates: '3 al 7 ene', who: 'Vamos cinco · el 7 nos regresamos a Guate' }
];
const airports = { GUA: 'Guatemala', MAD: 'Madrid', LHR: 'Londres', CDG: 'París', PRG: 'Praga', PMI: 'Palma', LON: 'St Pancras', PAR: 'Gare du Nord' };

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
  { id: 'p-eta', done: true, title: 'Christofer y Fabián, su permiso ETA del Reino Unido', text: 'Con pasaporte guatemalteco necesitan este permiso electrónico para entrar al Reino Unido. Ya lo tienen aprobado, así que listo.', href: 'https://www.gov.uk/eta', link: 'Ver el ETA' },
  { id: 'p-eurostar', done: true, title: 'Christofer y Fabián, sus boletos Londres → París', text: 'Ya los tenemos: tren Eurostar del sábado 26 de diciembre. Sale de St Pancras a las 15:31 y llega a París (Gare du Nord) a las 18:49.', href: 'https://www.eurostar.com', link: 'Eurostar' },
  { id: 'p-van-cdg', title: 'Hay que reservar la van del 1 de enero a las 4:00', text: 'Vamos los seis con maletas, del apartamento de los Campos Elíseos a CDG terminal 2. Christofer vuela a las 06:50 y los demás a las 07:10. Hagámoslo con días de anticipación: en la madrugada de Año Nuevo no se encuentra taxi.' },
  { id: 'p-mamaison', title: 'Hay que avisarle al Mamaison de Praga que llegamos el 1 de enero', text: 'La reserva empieza el 31 y no es reembolsable: no vaya a ser que nos la cancelen porque no llegamos esa noche. Llegamos el 1 como a las 10:30 de la mañana; pidamos que la habitación esté lista. Avisemos también que seremos 5 y no 6.', href: 'tel:+420221022102', link: 'Llamar al hotel' },
  { id: 'p-kiwi-equipaje', title: 'Hay que chequear el equipaje del vuelo Praga → Madrid', text: 'La reserva de Kiwi.com dice «trasbordo propio: solo puedes llevar un accesorio personal». Chequeemos en Kiwi qué maletas incluye cada vuelo (Smartwings e Iberia Express) y cómo las pasamos en Palma: la escala es de solo 1 h 20 min.', href: 'https://www.kiwi.com/es/manage', link: 'Mi reserva en Kiwi' },
  { id: 'p-mola', title: 'Hay que avisarle al Mola Suites que llegamos pasada la medianoche', text: 'Llegamos a Madrid a las 23:20 del 3 de enero; estaremos en el hotel como a las 00:30. Confirmemos que haya quien nos reciba a esa hora y que somos 5 (3 adultos y 2 patojos).' },
  { id: 'p-checkin-ene', title: 'Hagamos el check-in en línea de los vuelos de enero', text: 'Son Air France (1 ene, París → Praga) y Smartwings e Iberia Express (3 ene, Praga → Palma → Madrid). Guarden las tarjetas de embarque en el celular: en la escala de Palma no nos va a dar tiempo de ir a mostradores.' }
];

// Tarjetas para el taxista cuando vamos a una estación o a un aeropuerto.
const destinos = {
  stpancras: { taxi: { phrase: 'Hello, please take us to the Eurostar at St Pancras. Thank you.', lines: ['St Pancras International', 'Eurostar departures', 'Pancras Road', 'London N1C 4QP'] } },
  cdg: { taxi: { phrase: 'Bonjour, pouvez-vous nous emmener à l’aéroport, s’il vous plaît ? Merci.', lines: ['Aéroport Charles-de-Gaulle (CDG)', 'Terminal 2F', 'Départs · Air France'] } },
  pop: { taxi: { phrase: 'Dobrý den, prosím, odvezte nás do POP Airport outletu. Děkujeme.', lines: ['POP Airport (outlet)', 'Ke Kopanině 421', '252 67 Tuchoměřice'] } },
  prg: { taxi: { phrase: 'Dobrý den, prosím, odvezte nás na letiště. Děkujeme.', lines: ['Letiště Václava Havla Praha', 'Terminál 2', 'Odlety'] } },
  mad: { taxi: { phrase: 'Buenos días. Al aeropuerto, por favor. Gracias.', lines: ['Aeropuerto de Madrid-Barajas', 'Terminal 4 (T4)', 'Salidas · Iberia'] } }
};

// Traslados en taxi o van, en orden. taxi = hotel (posición en stays) o destino, para la tarjeta del taxista.
const traslados = [
  { group: 'Christofer y Fabián', items: [
    { id: 't-cf-heathrow', title: '22 dic · De Heathrow al hotel', text: 'Aterrizan a las 17:15 en la T5. El taxi cuesta como £60–90 y el metro, £5.90 cada uno: la línea Piccadilly los deja a 5 minutos del hotel.', taxi: 0 },
    { id: 't-cf-stpancras', title: '26 dic · Del hotel a St Pancras', text: 'Su tren sale a las 15:31: salgan del hotel a las 13:15 para estar en la estación a las 14:00. Son como 30 minutos en taxi. El metro va con horario reducido, así que mejor dejen pedido el taxi de una vez.', taxi: 'stpancras' },
    { id: 't-cf-disney', title: '26 dic · De Gare du Nord al hotel de Disney', text: 'Llegan a Gare du Nord a las 18:49. En tren RER son como 55 minutos hasta Marne-la-Vallée Chessy y 2,55 € cada uno. De esa estación al hotel, taxi o Uber de unos 15 minutos.', taxi: 1 }
  ] },
  { group: 'Disney y París', items: [
    { id: 't-cdg-disney', title: '26 dic · Del aeropuerto CDG al hotel de Disney', text: 'Llegamos a las 17:55 a la T2D. Taxi o van: como 45 minutos y aproximadamente 80–100 €.', taxi: 1 },
    { id: 't-disney-paris', title: '29 dic · De Disney al apartamento del Louvre', text: 'Con seis y maletas, una van de 45–60 minutos. La otra opción es el RER A, 40 minutos y 2,55 € por adulto.', taxi: 2 },
    { id: 't-louvre-campos', title: '31 dic · Del Louvre al apartamento de los Campos Elíseos', text: 'Van de 15–20 minutos. Hagámoslo en la tarde, desde las 15:00: en la noche se cierra la zona.', taxi: 3 },
    { id: 'p-van-cdg', title: '1 ene, 4:00 · De los Campos Elíseos al aeropuerto CDG', text: 'Vamos los seis en una van: 35–45 minutos, como 56–65 € más suplementos. Esta sí hay que reservarla con días de anticipación.', taxi: 'cdg' }
  ] },
  { group: 'Praga', items: [
    { id: 't-prg-hotel', title: '1 ene · Del aeropuerto al Mamaison', text: 'Llegamos a las 09:05 a la terminal 2. Somos cinco: van por Uber o Bolt, 30–40 minutos y como 600–900 Kč.', taxi: 4 },
    { id: 't-hotel-pop', title: '3 ene, 12:00 · Del Mamaison al outlet POP Airport', text: 'Van por Uber o Bolt, con las maletas. Queda junto al aeropuerto: como 30–40 minutos y un precio parecido, como 600–900 Kč.', taxi: 'pop' },
    { id: 't-pop-prg', title: '3 ene, 15:15 · Del outlet al aeropuerto', text: 'Van por Uber o Bolt, como 5 minutos. Pidámosla desde las 15:00: volamos a las 18:00.', taxi: 'prg' }
  ] },
  { group: 'Madrid', items: [
    { id: 't-mad-hotel', title: '3 ene, 23:20 · Del aeropuerto al Mola Suites', text: 'Llegamos a la T4. Tarifa fija de 33 € por carro, como 30 minutos. Somos cinco con maletas: dos taxis o una van.', taxi: 5 },
    { id: 't-hotel-mad', title: '7 ene, 8:00 · Del Mola Suites a la T4', text: 'Tarifa fija de 33 € por carro, como 30 minutos. Pidamos en recepción, la noche anterior, dos taxis o una van.', taxi: 'mad' }
  ] }
];

const entradas = [
  { group: 'Londres · Christofer y Fabián', items: [
    { id: 'e-wonderland', title: 'Winter Wonderland (Hyde Park)', text: 'Compren la entrada con hora. Acuérdense que cierra el 25.', href: 'https://hydeparkwinterwonderland.com', link: 'Comprar' },
    { id: 'e-skygarden', title: 'Sky Garden', text: 'Es gratis, pero tienen que reservar.', href: 'https://skygarden.london', link: 'Reservar' },
    { id: 'e-tower', title: 'Torre de Londres', text: 'Cómprenla para el 23 de diciembre: cierra del 24 al 26.', href: 'https://www.hrp.org.uk/tower-of-london/', link: 'Comprar' },
    { id: 'e-xmas-dinner', title: 'Su cena de Navidad del 25', text: 'Casi todo cierra: reserven en el hotel o en un restaurante cerquita, no se vayan a quedar sin cenar.' }
  ] },
  { group: 'Disneyland Paris', items: [
    { id: 'e-disney-food', title: 'Comida con personajes y restaurantes', text: 'Reservemos en la app de Disneyland Paris; en estas fechas se llena todo.' }
  ] },
  { group: 'París', items: [
    { id: 'e-eiffel', title: 'Torre Eiffel', text: 'Subimos el martes 29 al atardecer. Los boletos se agotan con semanas de anticipación.', href: 'https://www.toureiffel.paris', link: 'Comprar' },
    { id: 'e-louvre', title: 'Museo del Louvre', text: 'Vamos el miércoles 30 en la mañana, con hora reservada. Los patojos entran gratis, pero también hay que reservarles.', href: 'https://www.louvre.fr', link: 'Comprar' },
    { id: 'e-notredame', title: 'Notre-Dame', text: 'Es gratis; si reservamos, nos ahorramos la cola.', href: 'https://www.notredamedeparis.fr', link: 'Reservar' },
    { id: 'e-chapelle', title: 'Sainte-Chapelle', text: 'Vamos el miércoles 30, junto con Notre-Dame.', href: 'https://www.sainte-chapelle.fr', link: 'Comprar' },
    { id: 'e-sena', title: 'Barco por el Sena', text: 'Lo hacemos el miércoles 30 en la noche.', href: 'https://www.vedettesdupontneuf.com', link: 'Comprar' },
    { id: 'e-nye-dinner', title: 'Nuestra cena del 31 de diciembre', text: 'Cenemos temprano y cerca del apartamento de los Campos Elíseos; esa noche casi todo es menú especial.' }
  ] },
  { group: 'Praga', items: [
    { id: 'e-castillo', title: 'Castillo de Praga', text: 'Vamos el sábado 2 de enero. Se puede comprar ahí mismo, pero en línea nos ahorramos la cola.', href: 'https://www.hrad.cz', link: 'Comprar' }
  ] },
  { group: 'Madrid', items: [
    { id: 'e-bernabeu', title: 'Tour del Bernabéu', text: 'Vamos el miércoles 6 de enero.', href: 'https://www.realmadrid.com/tour-bernabeu', link: 'Comprar' },
    { id: 'e-palacio', title: 'Palacio Real', text: 'Vamos el martes 5 de enero en la mañana.', href: 'https://www.patrimonionacional.es', link: 'Comprar' },
    { id: 'e-prado', title: 'Museo del Prado', text: 'Vamos el miércoles 6 en la tarde; chequeemos el horario del feriado.', href: 'https://www.museodelprado.es', link: 'Comprar' }
  ] }
];

const clima = [
  { place: 'Londres', temp: '3° a 8 °C', text: 'Christofer y Fabián, les va a llover a cada rato y con viento. Oscurece antes de las 16:00, ¡tempranísimo!' },
  { place: 'Disney y París', temp: '2° a 7 °C', text: 'Frío húmedo y chipichipi; en Disney vamos a pasar un montón de horas afuera. Oscurece a las 17:00.' },
  { place: 'Praga', temp: '−3° a 2 °C', text: 'Es el lugar más frío del viaje y hasta puede nevar. Oscurece a las 16:10.' },
  { place: 'Madrid', temp: '1° a 10 °C', text: 'Seco y con sol, pero en la mañana y en la noche, ¡púchica qué frío! Oscurece a las 18:00.' }
];

const equipaje = [
  { id: 'q-pasaportes', title: 'Nuestros 6 pasaportes', text: 'Chequeen que estén vigentes al menos hasta abril de 2027 y lleven una foto de cada uno en el celular.' },
  { id: 'q-abrigo', title: 'Chumpa gruesa e impermeable', text: 'Llévensela puesta en el avión, igual que las botas: así no ocupa maleta.' },
  { id: 'q-termica', title: 'Ropa térmica', text: 'Lleven camisa y pantalón térmicos para Praga y para las noches de Disney.' },
  { id: 'q-gorro', title: 'Gorro, guantes y bufanda', text: 'Para todos, pero más para los patojos. No los vayan a dejar en la casa.' },
  { id: 'q-zapatos', title: 'Zapatos cómodos e impermeables', text: 'Vamos a caminar un montón y va a llover. Lleven calcetines gruesos.' },
  { id: 'q-bano', title: 'Calzonetas y trajes de baño', text: 'Los vamos a usar en el Aqualagon del hotel de Disney.' },
  { id: 'q-adaptador', title: 'Adaptadores para los tomacorrientes', text: 'Allá usan la espiga redonda de 2 patas (tipo C) y 230 V. Christofer y Fabián, en Londres es otra, de 3 patas (tipo G). Los cargadores de celular sirven; las secadoras de pelo de Guatemala no.' },
  { id: 'q-bateria', title: 'Batería portátil y cables', text: 'Llévenla siempre en el equipaje de mano.' },
  { id: 'q-liquidos', title: 'Líquidos de menos de 100 ml', text: 'Pónganlos en una bolsa transparente; todo va en cabina.' },
  { id: 'q-medicinas', title: 'Medicinas', text: 'Lleven las de siempre, algo para la fiebre, la gripe y el estómago, y las recetas.' },
  { id: 'q-tarjetas', title: 'Tarjetas y efectivo', text: 'Avisen al banco que viajamos. Llevemos algo de euros; en Praga se usan coronas y en Londres, libras.' },
  { id: 'q-paraguas', title: 'Paraguas pequeño y mochila para el día', text: 'Los vamos a necesitar todos los días.' },
  { id: 'q-apps', title: 'Apps descargadas', text: 'Bajen de una vez Disneyland Paris, Iberia, Google Maps con los mapas sin conexión y esta app en la pantalla de inicio.' }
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
  { label: 'Emergencias en toda Europa', value: 'Llamen al 112: policía, ambulancia y bomberos. Es gratis y desde cualquier celular. En Londres también sirve el 999.', href: 'tel:112', action: 'Llamar al 112' },
  { label: 'Embajada de Guatemala en Londres', value: '13A Fawcett Street, SW10 9HN.', href: 'tel:+442073513042', action: '+44 20 7351 3042' },
  { label: 'Embajada de Guatemala en París', value: '7 Avenue Niel, 75017. Confirmen la dirección por teléfono antes de ir.', href: 'tel:+33142277863', action: '+33 1 42 27 78 63' },
  { label: 'Embajada de Guatemala en Madrid', value: 'Llamen antes de ir: la dirección cambia según dónde se busque.', href: 'tel:+34913441417', action: '+34 913 441 417' },
  { label: 'En Praga', value: 'Fíjense que no encontré una embajada de Guatemala en Praga. En una emergencia, llamen al 112 y a la embajada de París o de Madrid.' },
  { label: 'Si se pierde un pasaporte', value: 'Pongan la denuncia en la policía local y llamen a la embajada: ahí les dan un pase especial para regresar. Por eso les pido que anden la foto del pasaporte en el celular.' },
  { label: 'Entrada a Europa (España, Francia y Praga)', value: 'Con pasaporte guatemalteco no necesitamos visa para turismo. En Madrid, al llegar, nos toman foto y huellas (sistema EES): las conexiones están cortas, así que váyanse directo al control de pasaportes. El permiso ETIAS todavía no se pide.' },
  { label: 'Entrada al Reino Unido', value: 'Christofer y Fabián, ya tienen aprobado su permiso electrónico ETA. Dura 2 años.', href: 'https://www.gov.uk/eta', action: 'Ver el ETA' },
  { label: 'Seguro de viaje', value: 'Mándenme el número de póliza y el teléfono de asistencia y yo los agrego aquí.' },
  { label: 'Tarjeta robada o perdida', value: 'Bloquéenla de una vez desde la app del banco y usen la de otro adulto.' }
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
      { name: 'Covent Garden', xmas: 'Árbol gigante y decoración navideña; lo más chilero es de noche.', lat: 51.5117, lng: -0.1240 },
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
      { name: 'Dishoom Kensington', food: 'r', cost: 'Como £25–35 por persona', eat: 'Comida india estilo café de Bombay, de los que más le gustan a la gente en Londres. Pidan el black daal, el chicken ruby y el naan con queso. A 15 min a pie del hotel; hay otro en Covent Garden. Reserven o váyanse temprano, porque se hace cola.', lat: 51.50124, lng: -0.19119, q: 'Dishoom Kensington, 4 Derry St, London' },
      { name: 'Flat Iron (Covent Garden)', food: 'r', cost: 'Como £20–25 por persona', eat: 'Casi un solo plato: carne a la plancha con ensalada por unas £15, y al salir les regalan un helado. No reservan: uno se anota y ellos avisan.', lat: 51.51083, lng: -0.12410, q: 'Flat Iron, 17-18 Henrietta St, London' },
      { name: 'The Churchill Arms', food: 'r', cost: 'Como £12–16 por plato', eat: 'Pub de 1750 que en Navidad se cubre de arbolitos y luces por fuera: de los más fotografiados de Londres. Adentro sirven comida tailandesa. A 20 min a pie del hotel.', lat: 51.50691, lng: -0.19470, q: 'The Churchill Arms, 119 Kensington Church St, London' },
      { name: 'Rock & Sole Plaice (fish and chips)', food: 'r', cost: 'Como £20–25 por persona', eat: 'Uno de los locales de fish and chips más antiguos de Londres, a 5 min de Covent Garden. Sirven un montón, así que pueden compartir.', lat: 51.51482, lng: -0.12511, q: 'Rock and Sole Plaice, 47 Endell St, London' },
      { name: 'Borough Market', food: 'r', cost: 'Como £8–14 por plato', eat: 'El mercado de comida más famoso de Londres: puestos de todo el mundo para comer de pie. Queda a 15 min a pie de Tower Bridge, cabal para el almuerzo del 23. Cierra el 25 y el 26; chequeen el horario del 24.', lat: 51.50550, lng: -0.09100, q: 'Borough Market, London' },
      { name: 'Bread Ahead (donas rellenas)', food: 'd', cost: 'Como £5 cada una', eat: 'Las donas rellenas más famosas de Londres, dentro de Borough Market. La clásica es la de crema de vainilla.', lat: 51.50578, lng: -0.09043, q: 'Bread Ahead Bakery, Borough Market, London' },
      { name: 'Humble Crumble (Covent Garden)', food: 'd', cost: 'Como £7–10', eat: 'Crumble de manzana caliente con natilla y merengue tostado encima; se hizo famoso en las redes. También hay puesto en Borough Market.', lat: 51.51382, lng: -0.12561, q: 'Humble Crumble, 50A Earlham St, London' },
      { name: 'Ben’s Cookies (Covent Garden)', food: 'd', cost: 'Como £3 cada una', eat: 'Galletas grandes recién horneadas, tibias y con trozos de chocolate. Hay otra tienda a 10 min del hotel, junto al metro South Kensington.', lat: 51.51225, lng: -0.12221, q: 'Bens Cookies, 13A The Piazza, Covent Garden, London' },
      { name: 'Peggy Porschen (Belgravia)', food: 'd', cost: 'Como £6–9 por pastel', eat: 'La pastelería rosada más fotografiada de Londres, decorada de Navidad. Cupcakes y pasteles por porción.', lat: 51.49326, lng: -0.15045, q: 'Peggy Porschen, 116 Ebury St, London' },
      { name: 'London Designer Outlet (Wembley)', shop: true, tag: 'outlet de marcas', buy: 'Nike, Adidas, Tommy Hilfiger, Calvin Klein, Levi’s, Guess y The North Face con 30 a 70 % de descuento, junto al estadio de Wembley. En metro, Piccadilly hasta Green Park y ahí Jubilee hasta Wembley Park: háganle casi una hora. El 23 abre de 10:00 a 21:00 y el 24, de 10:00 a 16:00.', lat: 51.5573, lng: -0.2832, q: 'London Designer Outlet, Wembley Park Boulevard, London HA9 0FD', far: true },
      { name: 'Uniqlo (Oxford Street)', shop: true, tag: 'buen precio', buy: 'Ropa básica, térmica (Heattech) y chumpas livianas de pluma: lo mejor para el friazo que nos espera. Hay otra en Kensington High Street, a 15 min a pie del hotel.', lat: 51.51466, lng: -0.14543, q: 'Uniqlo, 311 Oxford St, London' },
      { name: 'TK Maxx (Kensington High Street)', shop: true, tag: 'marcas con descuento', buy: 'Ropa y zapatos de marcas conocidas con descuentos de hasta 60 %, tipo outlet: hay que ponerse a buscar entre la ropa, pero salen cosas chileras. A 15 min a pie del hotel.', lat: 51.50243, lng: -0.18925, q: 'TK Maxx, 26-40 Kensington High Street, London' },
      { name: 'Lillywhites (Piccadilly Circus)', shop: true, tag: 'deportes con descuento', buy: 'Seis pisos de ropa y tenis (Nike, Adidas, Puma) y camisolas de fútbol rebajadas, en plena Piccadilly Circus.', lat: 51.50954, lng: -0.13423, q: 'Lillywhites, 24-36 Regent Street, London' }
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
      { name: 'Val d’Europe (centro comercial)', shop: true, tag: 'centro comercial', buy: 'Centro comercial pegado al outlet, con Uniqlo, Zara y H&M. Buen lugar para comprar chumpas, guantes y gorros baratos al llegar.', lat: 48.8540, lng: 2.7760, q: 'Val d\'Europe, Serris' },
      { name: 'La Vallée Village (outlet)', shop: true, tag: 'outlet de marcas', buy: 'Más de 100 tiendas de marca con descuentos todo el año: Polo Ralph Lauren, Tommy Hilfiger, Calvin Klein, Lacoste y más. Está a una parada de RER de Disney (estación Val d’Europe). Chequeemos el horario: suele cerrar el 25 de diciembre y el 1 de enero.', lat: 48.8542, lng: 2.7830, q: 'La Vallée Village, Serris' },
      { name: 'Earl of Sandwich', food: 'r', cost: 'Como 8–15 € por persona', eat: 'Sándwiches calientes recién hechos: lo más barato y rápido de Disney Village. Está cabal para cenar al salir del parque.', lat: 48.86892, lng: 2.78617, q: 'Earl of Sandwich, Disney Village, Chessy' },
      { name: 'Annette’s Diner', food: 'r', cost: 'Como 25–40 € por adulto', eat: 'Restaurante estilo años 50 con rocola, hamburguesas y malteadas; a veces los meseros andan en patines. A los patojos les va a encantar. Reservemos en la app de Disney.', lat: 48.86969, lng: 2.78365, q: 'Annettes Diner, Disney Village, Chessy' },
      { name: 'Rainforest Cafe', food: 'r', cost: 'Como 25–40 € por adulto', eat: 'Se come dentro de una selva con animales que se mueven y tormentas a cada rato. Se va más por la experiencia que por la comida.', lat: 48.86893, lng: 2.78563, q: 'Rainforest Cafe, Disney Village, Chessy' },
      { name: 'Cable Car Bake Shop (Main Street)', food: 'd', cost: 'Como 4–7 €', eat: 'Pastelería de Main Street, dentro de Disneyland Park: muffins, galletas y pasteles con forma de Mickey. Buen lugar para sentarnos a refaccionar.', lat: 48.87197, lng: 2.77773, q: 'Cable Car Bake Shop, Disneyland Park, Chessy' }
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
      { name: 'Angelina (chocolate caliente)', food: 'd', cost: 'Como 10 €', eat: 'El chocolate caliente más famoso de París (se llama L’Africain) y el pastel Mont-Blanc. Suele haber cola; hay mostrador para llevar.', lat: 48.8650, lng: 2.3285, q: 'Angelina, 226 Rue de Rivoli, Paris' },
      { name: 'Museo del Louvre', lat: 48.8610, lng: 2.3358, q: 'Musée du Louvre, Paris' },
      { name: 'Rue Montorgueil', lat: 48.8650, lng: 2.3470, q: 'Rue Montorgueil, Paris' },
      { name: 'Centro Pompidou', lat: 48.8606, lng: 2.3522, q: 'Centre Pompidou, Paris' },
      { name: 'Barcos Vedettes du Pont Neuf', lat: 48.8576, lng: 2.3412, q: 'Vedettes du Pont Neuf, Paris' },
      { name: 'Sainte-Chapelle', lat: 48.8554, lng: 2.3450, q: 'Sainte-Chapelle, Paris' },
      { name: 'Notre-Dame', lat: 48.8530, lng: 2.3499, q: 'Cathédrale Notre-Dame de Paris' },
      { name: 'Jardín de Luxemburgo', lat: 48.8462, lng: 2.3372, q: 'Jardin du Luxembourg, Paris' },
      { name: 'Sacré-Cœur y Montmartre', lat: 48.8867, lng: 2.3431, q: 'Basilique du Sacré-Cœur, Paris' },
      { name: 'Mercado de Navidad de La Défense', xmas: 'El mercado con más casitas de la región, al pie del Gran Arco. Según las guías abre hasta el 31 de diciembre (por confirmar). La línea 1 del metro llega directo.', lat: 48.8920, lng: 2.2380, q: 'Marché de Noël de La Défense, Parvis de La Défense' },
      { name: 'Mercado de Navidad de Saint-Michel', xmas: 'Mercadito a 5 min de Notre-Dame y la Sainte-Chapelle. Una guía lo da abierto hasta el 4 de enero (por confirmar). El de Notre-Dame cierra el 27 de diciembre.', lat: 48.8533, lng: 2.3437, q: 'Place Saint-Michel, Paris' },
      { name: 'Bouillon Chartier', food: 'r', cost: 'Como 20–25 € por persona', eat: 'Comedor de 1896 donde los meseros de chaleco anotan la cuenta en el mantel. Comida francesa clásica bien barata: entradas desde 2 € y platos de 9 a 15 €. No reservan: lleguemos antes de las 12:00 o de las 19:00. Abre todos los días.', lat: 48.87191, lng: 2.34304, q: 'Bouillon Chartier, 7 Rue du Faubourg Montmartre, Paris' },
      { name: 'Le Relais de l’Entrecôte', food: 'r', cost: 'Como 30–35 € por persona', eat: 'Aquí solo sirven un plato: ensalada y carne con papas fritas y su salsa secreta, y repiten las papas. A 10 min a pie del H2. No reservan: lleguemos a la apertura.', lat: 48.86809, lng: 2.30284, q: 'Le Relais de l Entrecote, 15 Rue Marbeuf, Paris' },
      { name: 'L’As du Fallafel', food: 'r', cost: 'Como 9–12 € por persona', eat: 'El falafel más famoso de París, en el barrio del Marais. Se pide para llevar en la ventanilla y uno se lo va comiendo en el camino. A 15 min a pie del H1. Cierra el viernes en la noche y el sábado.', lat: 48.85742, lng: 2.35906, q: 'L As du Fallafel, 34 Rue des Rosiers, Paris' },
      { name: 'Breizh Café (Montorgueil)', food: 'r', cost: 'Como 15–25 € por persona', eat: 'Las crepas más famosas de París: saladas de trigo sarraceno (galettes) y dulces con caramelo salado. A 4 min a pie del H1. Nos conviene reservar.', lat: 48.86693, lng: 2.34738, q: 'Breizh Café Montorgueil, 14 Rue des Petits Carreaux, Paris' },
      { name: 'Stohrer (pastelería de 1730)', food: 'd', cost: 'Como 5–8 € por pastel', eat: 'La pastelería más antigua de París, a 3 min a pie del H1. Aquí se inventó el baba al ron; probemos también el éclair de chocolate.', lat: 48.86491, lng: 2.34676, q: 'Stohrer, 51 Rue Montorgueil, Paris' },
      { name: 'Ladurée (Campos Elíseos)', food: 'd', cost: 'Como 3 € cada macaron', eat: 'Los macarons más famosos de París, en su salón de los Campos Elíseos, a 10 min a pie del H2. Una cajita de 6 es un buen recuerdito.', lat: 48.87087, lng: 2.30319, q: 'Ladurée, 75 Avenue des Champs-Élysées, Paris' },
      { name: 'Berthillon (helados)', food: 'd', cost: 'Como 4–7 €', eat: 'Los helados más famosos de París, en la Isla de San Luis, detrás de Notre-Dame. Cierra lunes y martes; chequeemos el horario de fin de año.', lat: 48.85171, lng: 2.35673, q: 'Berthillon, 31 Rue Saint-Louis en l Île, Paris' },
      { name: 'Carette (Trocadero)', food: 'd', cost: 'Como 9–12 €', eat: 'Chocolate caliente espeso con crema batida, frente a la vista de la Torre Eiffel. Cabal para la noche del 29. Para llevar sale más barato que sentados.', lat: 48.86369, lng: 2.28730, q: 'Carette, 4 Place du Trocadéro, Paris' },
      { name: 'Westfield Forum des Halles', shop: true, tag: 'centro comercial', buy: 'Centro comercial bajo tierra con H&M, Zara, Bershka, Pull&Bear, Nike y Lego, a 5 min a pie del H1. Abre también los domingos.', lat: 48.86196, lng: 2.34726, q: 'Westfield Forum des Halles, Paris' },
      { name: 'Uniqlo (Rue de Rivoli)', shop: true, tag: 'buen precio', buy: 'Ropa térmica y chumpas de pluma, a 8 min a pie del H1. La tienda grande de París está en Ópera (17 Rue Scribe).', lat: 48.85969, lng: 2.34424, q: 'Uniqlo, 67 Rue de Rivoli, Paris' },
      { name: 'Decathlon (La Madeleine)', shop: true, tag: 'deportes, bien barato', buy: 'Marca francesa de ropa deportiva y de frío bien barata: guantes, gorros, térmicas y chumpas impermeables.', lat: 48.86930, lng: 2.32552, q: 'Decathlon Paris La Madeleine, 23 Boulevard de la Madeleine, Paris' },
      { name: 'Monoprix (Campos Elíseos)', shop: true, tag: 'buen precio', buy: 'Supermercado francés con ropa de marca propia, de buena calidad y precio, sobre todo para patojos. A 8 min a pie del H2 y abre hasta tarde.', lat: 48.87054, lng: 2.30639, q: 'Monoprix, 52 Avenue des Champs-Élysées, Paris' }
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
      { name: 'Mercado de Mariánské náměstí', xmas: 'Mercadito pequeño al lado de la Ciudad Vieja; según lo que encontré, hasta el 6 de enero (hay que chequearlo).', lat: 50.0873, lng: 14.4166, q: 'Mariánské náměstí, Praha' },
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
      { name: 'Lokál Dlouhááá', food: 'r', cost: 'Como 250–350 Kč por plato (10–14 €)', eat: 'Cervecería checa adonde va la gente de ahí: svíčková (carne en salsa de crema, como 295 Kč), goulash y queso frito. A 5 min de la Plaza de la Ciudad Vieja. Reservemos.', lat: 50.09066, lng: 14.42577, q: 'Lokál Dlouhááá, Dlouhá 33, Praha' },
      { name: 'Havelská Koruna', food: 'r', cost: 'Como 130–200 Kč por plato (5–8 €)', eat: 'Comedor de autoservicio con comida checa casera, de lo más barato del centro. Uno agarra su bandeja, escoge y paga al salir. Cierra temprano en la noche (chequeemos el horario).', lat: 50.08548, lng: 14.42169, q: 'Havelská Koruna, Havelská 21, Praha' },
      { name: 'Café Louvre', food: 'r', cost: 'Como 250–400 Kč por plato (10–16 €)', eat: 'Café histórico de 1902 adonde iban Kafka y Einstein. Desayunos, comida checa y un chocolate caliente espeso. A 12 min a pie del hotel.', lat: 50.08210, lng: 14.41855, q: 'Café Louvre, Národní 22, Praha' },
      { name: 'Cukrárna Myšák (pastelería)', food: 'd', cost: 'Como 100–170 Kč (4–7 €)', eat: 'Pastelería histórica de 1911, a 8 min a pie del hotel. Probemos el větrník (profiterol de caramelo) y la copa de helado Myšák.', lat: 50.08123, lng: 14.42474, q: 'Cukrárna Myšák, Vodičkova 31, Praha' },
      { name: 'Ovocný Světozor (helados y pasteles)', food: 'd', cost: 'desde 45 Kč (2 €)', eat: 'La heladería y pastelería que más visita la gente de ahí, en el pasaje Světozor, junto a la Plaza de Wenceslao. Helado, pasteles y pancitos checos (chlebíčky) baratos.', lat: 50.08175, lng: 14.42513, q: 'Ovocný Světozor, Vodičkova 39, Praha' },
      { name: 'Good Food (trdelník)', food: 'd', cost: 'Como 120–200 Kč (5–8 €)', eat: 'El trdelník (rollo de canela a la brasa) relleno de helado o chocolate, camino al Puente de Carlos. En los mercados de Navidad sale más barato.', lat: 50.08614, lng: 14.41804, q: 'Good Food Coffee and Bakery, Karlova, Praha' },
      { name: 'POP Airport (outlet)', shop: true, tag: 'outlet de marcas', buy: 'Como 200 marcas con 30 a 80 % de descuento, a 5 minutos del aeropuerto. Nos queda de camino el 3 de enero, antes del vuelo, y guardan las maletas gratis en el Info Center. Suele abrir de 10:00 a 20:00. También hay un bus del outlet desde el metro A, estación Nádraží Veleslavín.', lat: 50.12650, lng: 14.28063, q: 'POP Airport, Ke Kopanině 421, Tuchoměřice', far: true },
      { name: 'Calle Na Příkopě (Zara, H&M, New Yorker)', shop: true, tag: 'marcas conocidas', buy: 'La calle de tiendas entre la Plaza de Wenceslao y Náměstí Republiky: Zara, H&M, New Yorker y Reserved, una junto a la otra.', lat: 50.08528, lng: 14.42480, q: 'Na Příkopě 15, Praha' },
      { name: 'Palladium', shop: true, tag: 'centro comercial', buy: 'El centro comercial del centro, con unas 170 tiendas: H&M, Reserved, Marks & Spencer y más. Junto al metro Náměstí Republiky.', lat: 50.08924, lng: 14.42904, q: 'Palladium, Náměstí Republiky 1, Praha' },
      { name: 'Fashion Arena Prague Outlet', shop: true, tag: 'outlet', buy: 'El outlet más grande del país: Nike, Adidas, Puma, Levi’s y más de 100 marcas con descuento. Metro A hasta Depo Hostivař y de ahí el bus gratis del outlet (como 35 min en total). Queda lejos del centro: solo si nos sobra medio día, pero lo veo difícil.', lat: 50.07495, lng: 14.53901, q: 'Fashion Arena Prague Outlet, Zamenhofova 440, Praha', far: true }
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
      { name: 'Cortylandia (El Corte Inglés de Preciados)', xmas: 'Fachada animada con muñecos y canciones varias veces al día (chequeemos el horario).', lat: 40.4185, lng: -3.7055, q: 'El Corte Inglés Preciados, Madrid' },
      { name: 'Chocolatería San Ginés', food: 'd', cost: 'Como 6 €', eat: 'El chocolate con churros más famoso de Madrid, desde 1894. Abre casi a toda hora; en la tarde hay cola, pero avanza rápido.', lat: 40.4170, lng: -3.7068, q: 'Chocolatería San Ginés, Madrid' },
      { name: 'Plaza Mayor', lat: 40.4155, lng: -3.7074 },
      { name: 'Mercado de San Miguel', food: 'r', cost: 'Como 4–12 € por tapa', eat: 'Mercado de 1916 con puestos de tapas, mariscos y dulces. Es chilero pero es lo más caro de la lista: mejor para picar algo que para llenarnos.', lat: 40.4154, lng: -3.7090 },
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
      { name: 'La Navideña (Plaza de España)', xmas: 'Villa navideña con más de 35 casetas, pista de hielo y un árbol de 14 metros. Según la Guía del Ocio abre hasta el 7 de enero (por confirmar).', lat: 40.4233, lng: -3.7122, q: 'Plaza de España, Madrid' },
      { name: 'Casa Labra', food: 'r', cost: 'Como 8–10 € por persona', eat: 'Taberna de 1860 a un paso de Sol. Se pide en la barra: croquetas y tajada de bacalao rebozado, a unos 2 € la pieza. Se come de pie.', lat: 40.41718, lng: -3.70460, q: 'Casa Labra, Calle de Tetuán 12, Madrid' },
      { name: 'La Campana (bocadillo de calamares)', food: 'r', cost: 'Como 4–5 € el bocadillo', eat: 'El bocadillo de calamares, lo más típico de Madrid, a la par de la Plaza Mayor. Se come de pie o en el camino.', lat: 40.41492, lng: -3.70679, q: 'La Campana, Calle de las Botoneras 6, Madrid' },
      { name: 'Museo del Jamón (Calle Mayor)', food: 'r', cost: 'desde 2–4 € el bocadillo', eat: 'Bar lleno de jamones colgados. Bocadillos y raciones de jamón bien baratos, para comer en la barra.', lat: 40.41634, lng: -3.70540, q: 'Museo del Jamón, Calle Mayor 7, Madrid' },
      { name: 'La Mallorquina', food: 'd', cost: 'Como 2 € cada una', eat: 'Pastelería de 1894 en plena Puerta del Sol. La napolitana de crema recién hecha es un clásico; para Reyes venden roscón.', lat: 40.41660, lng: -3.70490, q: 'La Mallorquina, Puerta del Sol 8, Madrid' },
      { name: 'Casa Mira (turrón)', food: 'd', cost: 'Como 10–15 € un trozo (al peso)', eat: 'Turrón artesanal desde 1842, el dulce típico de la Navidad española. Buen recuerdito para llevar a Guate.', lat: 40.41646, lng: -3.69927, q: 'Casa Mira, Carrera de San Jerónimo 30, Madrid' },
      { name: 'San Sebastián de los Reyes The Style Outlets', shop: true, tag: 'outlet de marcas', buy: 'Más de 100 tiendas con 30 a 70 % de descuento: Nike, Adidas, Puma, New Balance, Levi’s, Guess y Hugo Boss. En metro, línea 10 hasta Hospital Infanta Sofía y como 15 minutos a pie. Abre de 10:00 a 22:00, pero cierra el 6 de enero: vayamos el 4 o el 5.', lat: 40.56666, lng: -3.60739, q: 'San Sebastián de los Reyes The Style Outlets, Calle Salvador de Madariaga', far: true },
      { name: 'Zara (Plaza de España)', shop: true, tag: 'marca española', buy: 'Una de las tiendas Zara más grandes del mundo, junto a La Navideña. Zara es española y aquí sale más barata que de nuestro lado. En la Gran Vía 32–34 hay otro Zara, Mango y Pull&Bear juntos.', lat: 40.42367, lng: -3.71079, q: 'Zara, Plaza de España 19, Madrid' },
      { name: 'Lefties (Calle de la Montera)', shop: true, tag: 'bien barato', buy: 'La marca económica de los dueños de Zara: mismo estilo, a precios bien bajos. Entre Sol y la Gran Vía.', lat: 40.41858, lng: -3.70244, q: 'Lefties, Calle de la Montera 25, Madrid' },
      { name: 'Las Rozas Village (outlet)', shop: true, tag: 'outlet de marcas', buy: 'Outlet al aire libre con más de 100 marcas (Polo Ralph Lauren, Tommy Hilfiger, The North Face, Armani) con descuentos de hasta 60 %. Queda a 30–40 min de Madrid: hay un bus del outlet (Shopping Express; costaba 16 € ida y vuelta por adulto, por confirmar) y buses desde el intercambiador de Moncloa.', lat: 40.51850, lng: -3.90100, q: 'Las Rozas Village, Calle Juan Ramón Jiménez 3, Las Rozas', far: true },
      { name: 'Las Rozas The Style Outlets', shop: true, tag: 'outlet', buy: 'Otro outlet a 1 km de Las Rozas Village, más económico: Adidas y otras marcas deportivas y de moda. Se pueden ver los dos de un solo.', lat: 40.51780, lng: -3.88850, q: 'Las Rozas The Style Outlets, Las Rozas de Madrid', far: true }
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
    intro: 'Christofer y Fabián, la estación de su hotel es <b>Gloucester Road</b>, a 5 minutos a pie, con tres líneas: Piccadilly (azul oscuro), District (verde) y Circle (amarilla). En los andenes, «eastbound» es hacia el centro.',
    tickets: [
      '<b>Cómo se paga:</b> no tienen que andar comprando boleto. Cada uno toca su tarjeta sin contacto o su celular (Apple Pay o Google Pay) en el lector amarillo al entrar <b>y también al salir</b>, siempre con la misma tarjeta. Cada persona usa la suya.',
      '<b>Precio por viaje:</b> en zona 1, donde está casi todo, £3.10 en hora pico (lunes a viernes de 6:30 a 9:30 y de 16:00 a 19:00) y £3.00 el resto del tiempo. Si entran a la zona 2 (Camden, Stamford Bridge), £3.60 y £3.10.',
      '<b>Tope por día:</b> aunque hagan un montón de viajes, no pagan más de £8.90 al día en zonas 1 y 2, sumando metro y bus.',
      '<b>Bus rojo:</b> como £1.75 por viaje (hay que chequearlo), con transbordos gratis durante una hora. Solo se toca al subir y no aceptan efectivo.',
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
        { to: 'Palacio de Kensington', ref: 'Palacio de Kensington', lines: ['circ'], how: 'tren hacia Edgware Road, 1 parada hasta <b>High Street Kensington</b> y 10 min a pie; o 20 min a pie desde el hotel.', time: '15 min' },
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
      '<b>De Heathrow al hotel (22 dic):</b> la línea Piccadilly sale de la misma terminal 5 y llega directo a Gloucester Road, sin cambios, en unos 45 minutos. Cuesta £5.90 por persona; un taxi cuesta bastante más (como £60–90).',
      '<b>Del hotel al Eurostar (26 dic):</b> su tren sale a las 15:31 de St Pancras y llega a París a las 18:49. Piccadilly directo a King’s Cross St Pancras, 25 minutos, £3.00. Salgan del hotel a las 13:15 y estén en la estación a las 14:00: Eurostar pide llegar entre 60 y 90 minutos antes por el control de pasaportes. Chequeen la hora límite en su boleto.'
    ],
    notes: [
      '<b>24 de diciembre:</b> el metro empieza a reducirse desde las 18:00 y termina más temprano de lo normal. Si van a la misa de medianoche, el regreso es en taxi o Uber.',
      '<b>25 de diciembre:</b> no hay metro, buses ni trenes en todo Londres. Ese día les toca todo a pie.',
      '<b>26 de diciembre:</b> el metro vuelve con horario reducido y puede haber líneas cerradas. Chequeen TfL Go en la mañana y salgan del hotel a las 13:15 para el Eurostar; el plan B es un taxi (como 30 minutos).'
    ]
  },
  'Disneyland Paris': {
    intro: 'Aquí casi ni vamos a usar el tren: los dos parques, Disney Village y la estación <b>Marne-la-Vallée Chessy</b> están pegados y todo lo caminamos. El tren nos sirve para llegar, para ir de compras y para irnos a París.',
    tickets: [
      '<b>Bus del hotel a los parques:</b> es la línea <b>2231</b>, un bus público que va de la parada Villages Nature a la estación de los parques (Chessy Sud) en unos 20 minutos. Se paga con un boleto Bus-Tram, 2,05 € por persona. En junio pasaba cada 30 minutos (cada 20 en la mañana), desde las 6:00; confirmemos el horario de diciembre en recepción.',
      '<b>Aguas con el regreso:</b> en junio los últimos buses salían de la estación (Chessy Sud, andén K) pasada la medianoche; confirmemos el de diciembre antes de quedarnos a los fuegos. El plan B es un taxi o Uber, como 15 minutos; como somos 6, pedimos una van.',
      '<b>Tren RER A:</b> es el mismo boleto de París, 2,55 € por adulto y 1,30 € los patojos de 4 a 9 años, sin importar la distancia.',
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
      '<b>Del aeropuerto CDG al hotel (26 dic) · taxi o van:</b> como 45 minutos y aproximadamente 80–100 €. Con los patojos y las maletas, después de dos vuelos, es lo más cómodo, la verdad.',
      '<b>CDG · tren TGV:</b> 10 minutos de la terminal 2 a Marne-la-Vallée Chessy, entre 17 y 35 € por persona. Hay pocos al día y el boleto es para una hora fija (SNCF Connect), así que es un clavo si el vuelo se atrasa. De la estación al hotel, bus o taxi.',
      '<b>CDG · Magical Shuttle:</b> bus directo a Disney, 24 € por adulto y 11 € por niño de 3 a 11 años, cerca de una hora. Solo con tarjeta. Según los horarios de junio, deja en la estación de Chessy y en los hoteles Disney, no en Villages Nature: de la estación al hotel, bus 2231 o taxi. El último salía del aeropuerto a las 19:45.',
      '<b>CDG · trenes RER:</b> RER B hasta Châtelet–Les Halles y ahí RER A hasta Marne-la-Vallée Chessy. Es lo más barato (boleto de aeropuerto, 14 € por adulto), pero se tarda 1 h 20 y con maletas es una gran lata.',
      '<b>Christofer y Fabián, desde el Eurostar (26 dic):</b> ustedes llegan a Gare du Nord a las 18:49. Ahí RER B o D, 1 parada hasta Châtelet–Les Halles, y RER A (dirección Marne-la-Vallée Chessy) hasta el final. Como 55 minutos, 2,55 € cada uno.',
      '<b>A París (29 dic):</b> RER A directo a Châtelet–Les Halles, 40 minutos, 2,55 € por adulto. La estación es enorme, no nos vayamos a perder: sigamos los letreros «Sortie» hacia Forum des Halles; de ahí el apartamento está a 7 minutos a pie. Como somos 6 con maletas, comparemos con una van (como 45–60 minutos).'
    ]
  },
  'París': {
    intro: 'Del primer apartamento (29 al 31 dic), el metro más cercano es <b>Étienne Marcel</b> (línea 4, a 2 min); <b>Réaumur–Sébastopol</b> (línea 3) y <b>Châtelet</b> (línea 1) quedan a 5–7 min. Del apartamento de Año Nuevo, <b>Saint-Philippe-du-Roule</b> (línea 9, a 3 min). En el andén, fíjense en el nombre de la última estación: esa es la «dirección».',
    tickets: [
      '<b>Boleto de metro, tren y RER:</b> 2,55 € por viaje. Sirve para todos los cambios de metro y RER que hagan falta durante 2 horas, a cualquier parte menos a los aeropuertos. Incluye Disney y Versalles.',
      '<b>Patojos:</b> de 4 a 9 años pagan 1,30 €. Menores de 4 viajan gratis. Desde los 10 años pagan como adulto.',
      '<b>Cómo se paga:</b> ya no existen los boletos de cartón. Cada persona necesita su propia tarjeta Navigo Easy (cuesta 2 €, en máquinas y ventanillas) y se le cargan los boletos; o se compran en el celular con la app Île-de-France Mobilités (en iPhone, también desde Wallet). Una tarjeta no se puede compartir en el mismo viaje, y los patojos con media tarifa necesitan la suya.',
      '<b>Bus y tranvía:</b> es otro boleto, de 2,05 €. El de metro no sirve en el bus ni al revés.',
      '<b>Buses útiles:</b> el 29 pasa a la vuelta del primer apartamento y va al Marais y a la Ópera; el 72 va de Châtelet a la Torre Eiffel por la orilla del Sena; el 69 pasa por el Louvre y el Museo de Orsay hasta el Campo de Marte; el 22 va del apartamento de Año Nuevo al Arco del Triunfo y al Trocadero. Son más lentos que el metro, pero se ve la ciudad. Las paradas están marcadas con una B en el mapa.',
      '<b>Pase de un día (Navigo Jour):</b> 12,30 € con viajes sin límite, sin aeropuertos. Conviene desde 5 viajes en el día.',
      '<b>Aeropuertos:</b> boleto especial de 14 € por adulto.',
      '<b>App:</b> Bonjour RATP o Citymapper. Los precios son los de 2026 y pueden subir el 1 de enero.'
    ],
    groups: [{
      from: 'H1 · Desde el apartamento del Louvre · 29 al 31 dic',
      routes: [
        { to: 'Trocadero y Torre Eiffel', ref: 'Trocadero (vista de la torre)', lines: ['m4', 'm9'], how: 'línea 4 desde Étienne Marcel (dirección Porte de Clignancourt), 2 paradas hasta Strasbourg–Saint-Denis; ahí línea 9 (dirección Pont de Sèvres) hasta <b>Trocadéro</b>. Se sale frente a la mejor vista y se baja a pie a la torre (10 min).', time: '30 min' },
        { to: 'Arco del Triunfo', ref: 'Arco del Triunfo', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Charles de Gaulle–Étoile</b>.', time: '25 min' },
        { to: 'Campos Elíseos', ref: 'Campos Elíseos', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Franklin D. Roosevelt</b> o <b>George V</b>.', time: '20 min' },
        { to: 'Jardin d’Acclimatation', ref: 'Jardin d’Acclimatation', lines: ['m1'], how: 'desde Châtelet (dirección La Défense) hasta <b>Les Sablons</b> y 8 min a pie.', time: '35 min' },
        { to: 'Galerías Lafayette y Printemps', ref: 'Galerías Lafayette y Printemps', lines: ['m3'], how: 'desde Réaumur–Sébastopol (dirección Pont de Levallois), 5 paradas hasta <b>Havre–Caumartin</b>.', time: '15 min' },
        { to: 'Parque Monceau', ref: 'Parque Monceau', lines: ['m3'], how: 'desde Réaumur–Sébastopol (dirección Pont de Levallois) hasta <b>Villiers</b> y 5 min a pie.', time: '25 min' },
        { to: 'Sacré-Cœur y Montmartre', ref: 'Sacré-Cœur y Montmartre', lines: ['m4', 'm2'], how: 'línea 4 desde Étienne Marcel (dirección Porte de Clignancourt), 6 paradas hasta Barbès–Rochechouart; ahí línea 2 (dirección Porte Dauphine), 1 parada hasta <b>Anvers</b>. El funicular para subir se paga con un boleto de metro.', time: '20 min' },
        { to: 'Notre-Dame y Sainte-Chapelle', ref: 'Notre-Dame', lines: ['m4'], how: 'desde Étienne Marcel (dirección Bagneux), 3 paradas hasta <b>Cité</b>; o 12 min a pie.', time: '8 min' },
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
        { to: 'Arco del Triunfo', ref: 'Arco del Triunfo', lines: ['m9', 'm1'], how: 'línea 9, 1 parada hasta Franklin D. Roosevelt; ahí línea 1 (dirección La Défense), 2 paradas hasta <b>Charles de Gaulle–Étoile</b>. O 20 min a pie.', time: '15 min' },
        { to: 'Louvre y Tullerías', ref: 'Museo del Louvre', lines: ['m9', 'm1'], how: 'línea 9, 1 parada hasta Franklin D. Roosevelt; ahí línea 1 (dirección Château de Vincennes) hasta <b>Tuileries</b> o <b>Palais Royal</b>.', time: '15 min' },
        { to: 'Parque Monceau', ref: 'Parque Monceau', lines: ['walk'], how: 'subiendo por la misma Rue de Courcelles.', time: '10 min' }
      ]
    }],
    trips: [
      '<b>Cambio de apartamento (31 dic):</b> en metro, línea 4 desde Étienne Marcel hasta Strasbourg–Saint-Denis y ahí línea 9 (dirección Pont de Sèvres) hasta Saint-Philippe-du-Roule, como 25 minutos. Como somos 6 con maletas, es más cómodo un taxi o van (15–20 minutos).',
      '<b>Al aeropuerto CDG (1 ene, 4:00):</b> salimos los seis juntos. A esa hora todavía no hay RER al aeropuerto: tenemos que ir en una van reservada con anticipación (tarifa fija de unos 56–65 € más suplementos). Nos recoge en la puerta y llega en 35–45 minutos.',
      '<b>Terminales:</b> nuestro vuelo a Praga con Air France sale de la 2F. Christofer, el tuyo es de Iberia: chequeá la terminal en tu tarjeta de embarque. Todas las de la terminal 2 se conectan a pie.'
    ],
    notes: [
      '<b>Noche del 31:</b> cierran varias estaciones alrededor de los Campos Elíseos desde la tarde. Nosotros vamos y regresamos a pie desde el apartamento, así que no dependemos del metro.',
      '<b>Transporte gratis en Año Nuevo:</b> otros años ha sido gratis desde las 17:00 del 31 hasta el mediodía del 1. Para este año fíjense que todavía no lo encontré confirmado: chequeen la app.',
      '<b>Carteristas:</b> en el metro lleven la mochila al frente y el celular guardado al abrir y cerrar las puertas.'
    ]
  },
  'Praga': {
    intro: 'Lo que más vamos a usar es el <b>tranvía 22</b>: pasa por las paradas <b>Štěpánská</b> e <b>I. P. Pavlova</b>, a 3–5 minutos del hotel, y sube al castillo, a Malá Strana y a Petřín. El metro más cercano es <b>I. P. Pavlova</b> (línea C, roja).',
    tickets: [
      '<b>Un solo boleto para todo:</b> sirve en metro, tranvía, bus y trolebús, con cambios, durante el tiempo que dice. 30 minutos: 39 Kč. 90 minutos: 50 Kč. 24 horas: 150 Kč. 72 horas: 350 Kč. En la app son un poco más baratos (36, 46, 140 y 340 Kč).',
      '<b>Patojos:</b> los menores de 15 años viajan gratis. Desde los 6 años tenemos que poder comprobar la edad: lleven la foto del pasaporte en el celular.',
      '<b>Cómo se paga:</b> con tarjeta sin contacto en las máquinas dentro de los tranvías y en las estaciones de metro, o con la app PID Lítačka. Un boleto por adulto.',
      '<b>Aguas con el boleto de papel:</b> márquenlo en la maquinita amarilla la primera vez que se usa. Sin marcar no vale y la multa está carísima.',
      '<b>Qué conviene:</b> para los tres adultos, el de 72 horas cubre toda la estadía, incluido el viaje al aeropuerto. Si vamos a andar casi todo a pie, nos salen mejor los boletos sueltos de 30 minutos.',
      '<b>Funicular de Petřín:</b> reabrió en septiembre de 2026 con vagones nuevos y ahora lleva boleto aparte, de unos 90–100 Kč por viaje (hay que chequearlo); el boleto normal no sirve. Funciona de 7:00 a 22:15, cada 10 minutos.'
    ],
    groups: [{
      from: 'Desde el hotel · Mamaison Residence',
      routes: [
        { to: 'Castillo de Praga, Catedral de San Vito y Callejón del Oro', ref: 'Castillo de Praga y Catedral de San Vito', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Pražský hrad</b> y 5 min a pie. Se llega por arriba, sin cuesta, y se baja a pie.', time: '20 min' },
        { to: 'Malá Strana: San Nicolás y Muro de John Lennon', ref: 'Iglesia de San Nicolás (Malá Strana)', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Malostranské náměstí</b> (San Nicolás) o <b>Tyršův dům</b> (Muro de Lennon, 5 min a pie; de regreso esa parada se llama Pražské Jezulátko).', time: '15 min' },
        { to: 'Petřín: funicular, torre mirador y laberinto', ref: 'Funicular de Petřín (abajo)', lines: ['t22'], how: 'dirección Bílá Hora hasta <b>Újezd</b>; de ahí sale el funicular.', time: '12 min' },
        { to: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercados', ref: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', lines: ['pC', 'pA'], how: 'línea C desde I. P. Pavlova, 1 parada hasta Muzeum; ahí línea A (dirección Nemocnice Motol), 2 paradas hasta <b>Staroměstská</b> y 5 min a pie. O 20 min a pie.', time: '15 min' },
        { to: 'Barrio Judío y Puente de Carlos', ref: 'Puente de Carlos', lines: ['pC', 'pA'], how: 'igual, hasta <b>Staroměstská</b>: el Barrio Judío está a 3 min y el puente a 6 min a pie.', time: '15 min' },
        { to: 'Plaza de Wenceslao y su mercado', ref: 'Plaza de Wenceslao y su mercado', lines: ['walk'], how: '10 min; o línea C, 1 parada hasta Muzeum.', time: '10 min' },
        { to: 'Fortaleza de Vyšehrad', ref: 'Fortaleza de Vyšehrad', lines: ['pC'], how: 'desde I. P. Pavlova (dirección Háje), 1 parada hasta <b>Vyšehrad</b> y 10 min a pie.', time: '15 min' },
        { to: 'Zoológico de Praga', ref: 'Zoológico de Praga', lines: ['pC', 'b112'], how: 'línea C (dirección Letňany), 5 paradas hasta Nádraží Holešovice; ahí bus 112 hasta el final, <b>Zoo Praha-Troja</b>.', time: '40 min' }
      ]
    }],
    trips: [
      '<b>Aeropuerto ↔ hotel en transporte público (1 y 3 ene):</b> trolebús 59 entre el aeropuerto y la estación Nádraží Veleslavín; ahí metro A hasta Muzeum y línea C, 1 parada, hasta I. P. Pavlova. Como 55 minutos con un boleto de 90 minutos (50 Kč por adulto, los patojos gratis).',
      '<b>Con maletas:</b> Uber, Bolt o taxi, 30–40 minutos y aproximadamente 600–900 Kč; como somos 5, pedimos una van. Sale poco más que el transporte público y es puerta a puerta.',
      '<b>Horas:</b> el 1 llegamos a las 09:05 a la terminal 2. El 3 volamos a las 18:00: salimos del hotel a las 12:00, paramos en el outlet POP Airport y de ahí salimos al aeropuerto a las 15:15.'
    ],
    notes: [
      '<b>1 de enero:</b> es feriado y el transporte funciona con horario de domingo, con menos frecuencia.',
      '<b>Tranvía de regreso:</b> el 22 de vuelta al hotel dice Nádraží Hostivař o Nádraží Strašnice; nos bajamos en Štěpánská o I. P. Pavlova.'
    ]
  },
  'Madrid': {
    intro: 'Nuestro hotel está en pleno centro: Sol, la Plaza Mayor, la Gran Vía, el Palacio Real y el Prado los recorremos a pie. Para lo demás, el metro: <b>Sol</b> (líneas 1, 2 y 3) queda a 5 minutos y <b>Tirso de Molina</b> (línea 1), a 4.',
    tickets: [
      '<b>Tarjeta Multi:</b> es una tarjeta roja recargable que cuesta 2,50 € en las máquinas de cualquier estación. <b>Se puede compartir</b>: una sola nos sirve a los cinco, pasándola una vez por persona.',
      '<b>10 viajes:</b> 7,30 € con el descuento vigente (el precio normal es 12,20 €; chequeemos en la máquina). Sirve en metro y en los buses de la ciudad. Es lo que más nos sale a cuenta: lo cargamos en la tarjeta Multi y lo repartimos entre todos.',
      '<b>Boleto sencillo:</b> de 1,50 a 2,00 € según cuántas estaciones sean.',
      '<b>Patojos:</b> los menores de 4 años no pagan.',
      '<b>Bus gratis:</b> las líneas 001 y 002 no se pagan. La 001 va de Atocha a Moncloa por el Paseo del Prado, Cibeles, toda la Gran Vía y Plaza de España. Las paradas están marcadas con una B en el mapa.',
      '<b>Aeropuerto en metro:</b> se paga un suplemento de 3 € por persona, además del viaje.',
      '<b>Abono turístico:</b> viajes sin límite, incluido el aeropuerto: 10,30 € por 1 día, 17,50 € por 2, 23,10 € por 3, 27,80 € por 4 y 33,40 € por 5. Es personal y solo nos conviene si usamos mucho el metro.'
    ],
    groups: [{
      from: 'Desde el hotel · Mola Suites',
      routes: [
        { to: 'Puerta del Sol, Plaza Mayor, San Ginés, Cortylandia y Mercado de San Miguel', ref: 'Puerta del Sol y belén de la Real Casa de Correos', lines: ['walk'], how: 'Sol y la Plaza Mayor quedan a 5 min; San Ginés, el Mercado de San Miguel y Cortylandia, a 7–8 min.', time: '5–8 min' },
        { to: 'Gran Vía', ref: 'Gran Vía (Callao)', lines: ['walk'], how: 'cruzando Sol y subiendo por la calle Preciados hasta Callao.', time: '11 min' },
        { to: 'Palacio Real y Catedral de la Almudena', ref: 'Palacio Real', lines: ['walk', 'ml2'], how: '15 min por la Plaza Mayor y la Calle Mayor. En metro: de <b>Sol</b>, 1 parada hasta <b>Ópera</b> y 5 min a pie.', time: '15 min' },
        { to: 'Museo del Prado', ref: 'Museo del Prado', lines: ['walk'], how: 'bajando por la calle de las Huertas, que es peatonal, hasta el Paseo del Prado.', time: '16 min' },
        { to: 'Cibeles y Puerta de Alcalá', ref: 'Cibeles y belén de CentroCentro', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas: 2 paradas hasta <b>Banco de España</b> (Cibeles) o 3 hasta <b>Retiro</b> (Puerta de Alcalá). A pie son como 20 min.', time: '12 min' },
        { to: 'Parque del Retiro', ref: 'Parque del Retiro y Palacio de Cristal', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas, 3 paradas hasta <b>Retiro</b>, en la entrada del parque.', time: '15 min' },
        { to: 'Templo de Debod', ref: 'Templo de Debod', lines: ['ml3'], how: 'de <b>Sol</b>, dirección Moncloa, 2 paradas hasta <b>Plaza de España</b> y 8 min a pie.', time: '20 min' },
        { to: 'Plaza de Colón (sale el Naviluz)', ref: 'Plaza de Colón (sale el Naviluz)', lines: ['ml2'], how: 'de <b>Sol</b>, dirección Las Rosas, 2 paradas hasta <b>Banco de España</b> y 10 min a pie subiendo por el Paseo de Recoletos.', time: '20 min' },
        { to: 'Estadio Santiago Bernabéu', ref: 'Estadio Santiago Bernabéu', lines: ['ml1', 'ml10'], how: 'de <b>Sol</b> o <b>Tirso de Molina</b>, línea 1 dirección Pinar de Chamartín hasta <b>Tribunal</b>; ahí línea 10 hacia el norte, 4 paradas hasta <b>Santiago Bernabéu</b>, frente al estadio.', time: '25 min' },
        { to: 'Cabalgata de Reyes (5 ene)', lines: ['ml1', 'ml10'], how: 'el desfile baja por la Castellana, de Nuevos Ministerios a Cibeles. Línea 1 hasta <b>Tribunal</b> y línea 10 hacia el norte, 2 paradas, hasta <b>Gregorio Marañón</b>. También sirven <b>Rubén Darío</b> (línea 5) y <b>Colón</b> (línea 4). Las estaciones de Cibeles se llenan o cierran.', time: '20 min' }
      ]
    }],
    trips: [
      '<b>Del aeropuerto al llegar (3 ene):</b> aterrizamos a las 23:20 en la terminal 4. A esa hora, con los patojos y las maletas, lo mejor es irnos de una vez en taxi: tarifa fija de 33 € por carro hasta el hotel. El metro (línea 8) funciona hasta la 1:30, pero son dos cambios.',
      '<b>Al aeropuerto en tren (7 ene):</b> del hotel, línea 1 de Tirso de Molina a Atocha (3 paradas). De ahí, el Cercanías C-1 o C-10 va directo a la T4 desde Atocha (29 min), Recoletos, Nuevos Ministerios (22 min) y Chamartín (15 min). Cuesta 2,60 € por persona (hay que chequearlo), sin suplemento. El boleto se compra en las máquinas rojas de Renfe; la tarjeta Multi no sirve. Aguas: no pasa por Sol.',
      '<b>En bus:</b> el Exprés Aeropuerto sale de Atocha y de Cibeles las 24 horas, tarda como 40 minutos y cuesta 5 € por persona; se paga al subir.',
      '<b>En taxi:</b> tarifa fija de 33 € por carro (no por persona) entre el centro y el aeropuerto. Para 5 con maletas, dos taxis o una van.',
      '<b>Aguas con la T4S:</b> nuestro vuelo sale de la T4S, que es otro edificio. Nos registramos en la T4 y después de seguridad agarramos un trenecito interno: échenle 25–30 minutos más. Como volamos a las 11:50, tenemos que estar en la T4 a las 8:50.'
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
      { name: 'Gloucester Road', lat: 51.49432, lng: -0.18266, lines: ['picc', 'dist', 'circ'], note: 'La estación de su hotel, a 5 min a pie.' },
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
      { name: 'St Pancras International', lat: 51.5318, lng: -0.1262, lines: ['euro'], note: 'De aquí sale el tren Eurostar a París el 26, a las 15:31. Está pegada al metro King’s Cross St Pancras.', kind: 'R', q: 'St Pancras International, London' },
      { name: 'Ashburn Gardens', lat: 51.4949, lng: -0.1853, lines: ['b74'], note: 'Parada de bus sobre Cromwell Road, a unos 4 min del hotel (posición aproximada). El 74 va a South Kensington, Knightsbridge (Harrods), Hyde Park Corner, Marble Arch y Baker Street.', kind: 'B', q: 'Ashburn Gardens bus stop, Cromwell Road, London' },
      { name: 'High Street Kensington (bus)', lat: 51.5008, lng: -0.1921, lines: ['b9'], note: 'Frente a la estación de metro. El 9 pasa por el Royal Albert Hall, Knightsbridge, Hyde Park Corner, Green Park, Piccadilly Circus y Trafalgar Square.', kind: 'B', q: 'High Street Kensington Station bus stop, London' }
  ] },
  'Disneyland Paris': { q: ' RER, France', list: [
      { name: 'Val d’Europe', lat: 48.85494, lng: 2.7728, lines: ['rerA'], note: 'Centro comercial Val d’Europe y outlet La Vallée Village.', kind: 'R' },
      { name: 'Marne-la-Vallée Chessy', lat: 48.86918, lng: 2.78291, lines: ['rerA', 'tgv'], note: 'La estación de los parques. RER A a París y TGV al aeropuerto.', kind: 'R', q: 'Gare de Marne-la-Vallée Chessy' },
      { name: 'Chessy Sud · andén K', lat: 48.86561, lng: 2.78288, lines: ['b2231'], note: 'De aquí sale el bus 2231 al hotel, como 20 min. Está junto a la estación de tren.', kind: 'B', q: '48.86561,2.78288' },
      { name: 'Villages Nature (bus)', lat: 48.83131, lng: 2.80566, lines: ['b2231'], note: 'Parada del hotel. El bus 2231 va a la estación de los parques. Preguntemos en recepción cuál parada nos queda más cerca de la casita.', kind: 'B', q: '48.83131,2.80566' }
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
      { name: 'Gare du Nord', lat: 48.88075, lng: 2.35719, lines: ['rerB', 'm4'], note: 'Aquí llega el Eurostar de Christofer y Fabián el 26, a las 18:49. RER B al aeropuerto.', kind: 'R' },
      { name: 'Sébastopol–Étienne Marcel (bus)', lat: 48.86356, lng: 2.35061, lines: ['p29'], note: 'A la vuelta del apartamento del Louvre. El 29 va al Centro Pompidou, el Marais, la Plaza de los Vosges y Bastille; en sentido contrario, a la Ópera y las Galerías Lafayette (parada Havre–Haussmann).', kind: 'B', q: '48.86356,2.35061' },
      { name: 'Grenier Saint-Lazare (bus)', lat: 48.86287, lng: 2.35421, lines: ['p38'], note: 'A 4 min del apartamento. El 38 (dirección Porte d’Orléans) va a Châtelet, la Isla de la Cité (Notre-Dame y Sainte-Chapelle) y el Jardín de Luxemburgo.', kind: 'B', q: '48.86287,2.35421' },
      { name: 'Châtelet (bus)', lat: 48.85841, lng: 2.34884, lines: ['p72', 'p69'], note: 'El 72 va por la orilla del Sena: Louvre, Concorde, Grand Palais y Pont d’Iéna, al pie de la Torre Eiffel. El 69 pasa por el Louvre y el Museo de Orsay y termina en el Campo de Marte, detrás de la torre.', kind: 'B', q: '48.85841,2.34884' },
      { name: 'Pont d’Iéna (bus)', lat: 48.86093, lng: 2.29196, lines: ['p72'], note: 'Entre la Torre Eiffel y el Trocadero. El 72 regresa a Châtelet por la orilla del Sena.', kind: 'B', q: '48.86093,2.29196' },
      { name: 'Champ de Mars (bus)', lat: 48.85506, lng: 2.2968, lines: ['p69'], note: 'Detrás de la Torre Eiffel. El 69 regresa al Louvre, Châtelet y el Marais.', kind: 'B', q: '48.85506,2.2968' },
      { name: 'Saint-Philippe-du-Roule (bus)', lat: 48.87341, lng: 2.31015, lines: ['p52'], note: 'Junto al apartamento de Año Nuevo. El 52 va al Arco del Triunfo; en sentido contrario, a la Madeleine y la Ópera.', kind: 'B', q: '48.87341,2.31015' },
      { name: 'Haussmann–Courcelles (bus)', lat: 48.87509, lng: 2.30796, lines: ['p22', 'p52'], note: 'A 2 min del apartamento de Año Nuevo. El 22 va directo al Arco del Triunfo y al Trocadero, con la mejor vista de la Torre Eiffel.', kind: 'B', q: '48.87509,2.30796' }
  ] },
  'Praga': { q: ', Praha', list: [
      { name: 'I. P. Pavlova', lat: 50.07488, lng: 14.43064, lines: ['pC', 't22'], note: 'El metro de nuestro hotel, a 5 min. También para el tranvía 22.' },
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
    <p class="transit-foot">Son precios de 2026 que chequeé en diciembre. «Ruta en vivo» les abre Google Maps con el transporte de ese momento.</p>`;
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
  return `<p class="map-help">Les busqué lugares conocidos que sí valen la pena, muchá. Los precios son más o menos, por persona: confirmen ahí mismo.</p>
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
  'Londres': 'Christofer y Fabián, aquí van solo ustedes: los totales son para los dos.',
  'Disneyland Paris': 'Les saqué la cuenta para los seis: 4 adultos, Santiago (10 años) y Joaquín (4).',
  'París': 'Les saqué la cuenta para los seis: 4 adultos, Santiago (10 años) y Joaquín (4).',
  'Praga': 'Les saqué la cuenta para los cinco: 3 adultos, Santiago (10 años) y Joaquín (4). Christofer ya regresó.',
  'Madrid': 'Les saqué la cuenta para los cinco: 3 adultos, Santiago (10 años) y Joaquín (4).'
};
const tours = {
  'Londres': [
    { name: 'Torre de Londres', sum: 'Como £76 los dos', total: 'Para ustedes dos: como £76.', ref: 'Torre de Londres', date: '2026-12-23', when: 'Mié 23 dic', short: 'Como £38', entrada: 'e-tower',
      price: 'Como £38 por adulto comprando en línea (aprox.).',
      where: 'Entrada y taquilla del lado oeste de la torre, a 3 min de la estación Tower Hill.',
      note: 'Cierra del 24 al 26 de diciembre: por eso se las puse para el 23.', href: 'https://www.hrp.org.uk/tower-of-london/', link: 'Comprar' },
    { name: 'Tower Bridge (mirador de vidrio)', sum: 'Como £32 los dos', total: 'Para ustedes dos: como £32.', ref: 'Tower Bridge', date: '2026-12-23', when: 'Mié 23 dic', short: 'Como £16',
      price: 'Entre £13 y £18 por adulto según la fuente (hay que chequearlo).',
      where: 'Se entra por la torre norte del puente, la del lado de la Torre de Londres.',
      note: 'Cruzar el puente a pie es gratis.', href: 'https://www.towerbridge.org.uk', link: 'Comprar' },
    { name: 'London Eye', sum: 'desde £58 los dos', total: 'Para ustedes dos: desde £58 comprando en línea.', ref: 'London Eye', date: '2026-12-24', when: 'Jue 24 dic', short: 'desde £29',
      price: 'Desde £29 por adulto en línea y £39 en taquilla. Sube en las fechas más llenas.',
      where: 'La taquilla y la cola están en el edificio County Hall, al pie de la rueda, cruzando el puente de Westminster.',
      href: 'https://www.londoneye.com', link: 'Comprar' },
    { name: 'Abadía de Westminster', sum: 'Como £60 los dos', total: 'Para ustedes dos: como £60.', ref: 'Abadía de Westminster', date: '2026-12-24', when: 'Jue 24 dic', short: 'Como £30',
      price: 'Como £30 por adulto (entre £29 y £32 según la fuente).',
      where: 'La entrada de visitantes es la puerta norte, frente a la plaza del Parlamento.',
      note: 'El 24 puede cerrar temprano a visitantes por los servicios de Navidad: chequeen el horario. Entrar a un servicio religioso es gratis.', href: 'https://www.westminster-abbey.org', link: 'Comprar' },
    { name: 'Winter Wonderland', sum: '£2 a £16.50 los dos', total: 'Para ustedes dos: de £2 a £16.50 la entrada, sin contar los juegos.', ref: 'Winter Wonderland en Hyde Park', short: '£1 a £8.25', entrada: 'e-wonderland',
      price: 'La entrada cuesta de £1 a £8.25 según la hora, y es gratis si en la misma compra reservan £25 en juegos o comida. Los juegos se pagan aparte.',
      where: 'Dentro de Hyde Park. La puerta más cercana al metro es la de Hyde Park Corner; se entra con boleto con hora.',
      note: 'Cierra el 25 de diciembre.', href: 'https://hydeparkwinterwonderland.com', link: 'Comprar' },
    { name: 'Sky Garden', ref: 'Sky Garden', short: 'gratis', entrada: 'e-skygarden',
      price: 'Gratis, pero solo con reserva en línea.',
      where: 'Entrada al pie del edificio «Walkie Talkie» (20 Fenchurch Street), por Philpot Lane.',
      href: 'https://skygarden.london', link: 'Reservar' },
    { name: 'Tour de Stamford Bridge (Chelsea)', sum: '£64 los dos', total: 'Para ustedes dos: £64 reservando en línea.', ref: 'Stamford Bridge (Chelsea)', short: '£32',
      price: '£32 por adulto reservando en línea y £35 en taquilla.',
      where: 'El tour sale del museo del Chelsea, dentro del estadio, entrando por Fulham Road.',
      href: 'https://tours.chelseafc.com', link: 'Reservar' },
    { name: 'Estudios de Harry Potter (Warner Bros)', sum: 'desde £112 los dos', total: 'Para ustedes dos: desde £112, solo las entradas.', short: 'desde £56',
      price: 'Desde £56 por adulto, solo la entrada. Con bus desde Londres, como £125.',
      where: 'Queda fuera de Londres: tren de Euston a Watford Junction (20 min) y ahí el bus del estudio. No aparece en el mapa.',
      note: 'Se agota con semanas de anticipación.', href: 'https://www.wbstudiotour.co.uk', link: 'Comprar' }
  ],
  'Disneyland Paris': [
    { name: 'Entradas a los dos parques', ref: 'Disneyland Park (entrada y castillo)', date: ['2026-12-27', '2026-12-28'], when: '27 al 29 dic', short: 'ya pagadas',
      price: 'Ya las pagamos: el paquete nos incluye 3 días en los 2 parques para los seis.',
      where: 'Las entradas de los dos parques están una frente a la otra, a 3 min de la estación Marne-la-Vallée Chessy. Lleven los boletos en la app de Disneyland Paris.' },
    { name: 'Premier Access (saltarse la fila)', sum: '48 a 150 € los seis por juego', total: 'Los seis: de 48 a 150 € por cada juego. Chequeemos la estatura mínima de cada juego para Joaquín.', short: '8 a 25 € por juego',
      price: 'De 8 a 25 € por persona y por juego; el precio cambia según el día.',
      where: 'Se compra en la app de Disneyland Paris, estando ya dentro del parque.' },
    { name: 'Comida con personajes', sum: '400 a 600 € los seis', total: 'Los seis: de 400 a 600 € (4 adultos; Santiago y Joaquín pagan precio de niño, de 3 a 11 años).', short: '80 a 120 € adulto', entrada: 'e-disney-food',
      price: 'De 80 a 120 € por adulto y de 40 a 60 € por niño (aprox.). Auberge de Cendrillon ronda los 99 €.',
      where: 'Auberge de Cendrillon está en Fantasyland, dentro de Disneyland Park. Se reserva en la app.' },
    { name: 'Aqualagon', short: 'incluido',
      price: 'Incluido en la estadía del hotel.',
      where: 'Dentro de Les Villages Nature, el hotel. Lleven su calzoneta o traje de baño.' }
  ],
  'París': [
    { name: 'Torre Eiffel', sum: '165,20 € los seis', total: 'Los seis hasta la cima: 165,20 € (4 adultos 146,80 €; Santiago y Joaquín 9,20 € cada uno). Solo hasta el segundo piso: 106 €. Christofer y Fabián, si tienen menos de 25 años pagan 18,40 € en vez de 36,70 €.', ref: 'Torre Eiffel', date: '2026-12-29', when: 'Mar 29 dic', short: '36,70 € adulto', entrada: 'e-eiffel',
      price: 'Hasta la cima en ascensor: 36,70 € adultos, 18,40 € de 12 a 24 años y 9,20 € de 4 a 11 años; menores de 4 gratis. Solo hasta el segundo piso: 23,50 €, 11,80 € y 6 €.',
      where: 'Con el boleto comprado se pasa el control de seguridad de la explanada, debajo de la torre, y se sube por el pilar que indica el boleto.',
      note: 'Se agotan con semanas de anticipación.', href: 'https://www.toureiffel.paris', link: 'Comprar' },
    { name: 'Museo del Louvre', sum: '128 € los seis', total: 'Los seis: 128 € (4 adultos). Santiago y Joaquín entran gratis, pero también necesitan su boleto con hora.', ref: 'Museo del Louvre', date: '2026-12-30', when: 'Mié 30 dic', short: '32 € adulto', entrada: 'e-louvre',
      price: '32 € por adulto (es el precio para visitantes de fuera de Europa desde 2026). Menores de 18 años gratis.',
      where: 'Con boleto con hora se entra por la Pirámide. La entrada del Carrousel, subterránea, por el 99 de la Rue de Rivoli, suele tener menos cola.',
      note: 'Cierra los martes.', href: 'https://www.louvre.fr', link: 'Comprar' },
    { name: 'Sainte-Chapelle', sum: '88 € los seis', total: 'Los seis: 88 € (4 adultos). Santiago y Joaquín entran gratis.', ref: 'Sainte-Chapelle', date: '2026-12-30', when: 'Mié 30 dic', short: '22 € adulto', entrada: 'e-chapelle',
      price: '22 € por adulto (precio para visitantes de fuera de Europa). Menores de 18 gratis. Se reserva con hora.',
      where: 'Entrada en el 10 del Boulevard du Palais, dentro del Palacio de Justicia; hay control de seguridad.',
      href: 'https://www.sainte-chapelle.fr', link: 'Comprar' },
    { name: 'Notre-Dame', sum: 'gratis', total: 'Entrar a la catedral: gratis para los seis. Las torres: 64 € los 4 adultos; los patojos no deberían pagar (hay que chequearlo). Son más de 400 gradas: con Joaquín nos va a costar.', ref: 'Notre-Dame', date: '2026-12-30', when: 'Mié 30 dic', short: 'gratis', entrada: 'e-notredame',
      price: 'La catedral es gratis. Subir a las torres cuesta 16 € por adulto, con hora reservada.',
      where: 'Se entra por la fachada principal, en la plaza. Sin reserva la cola puede ser larga.',
      href: 'https://www.notredamedeparis.fr', link: 'Reservar' },
    { name: 'Barco por el Sena', sum: '74 € los seis', total: 'Los seis: 74 € en línea (4 adultos 60 €; Santiago y Joaquín 7 € cada uno). En el muelle serían 86 €.', ref: 'Barcos Vedettes du Pont Neuf', date: '2026-12-30', when: 'Mié 30 dic, en la noche', short: '15 € adulto', entrada: 'e-sena',
      price: '15 € por adulto y 7 € por niño de 4 a 12 años comprando en línea (17 € y 9 € en el muelle). Menores de 4 gratis. Dura 1 hora.',
      where: 'El muelle está en la punta de la Isla de la Cité (Square du Vert-Galant): se baja por las gradas que hay a media altura del Pont Neuf.',
      href: 'https://www.vedettesdupontneuf.com', link: 'Comprar' },
    { name: 'Subir al Arco del Triunfo', sum: '64 € los seis', total: 'Los seis: 64 € (4 adultos). Santiago y Joaquín entran gratis.', ref: 'Arco del Triunfo', date: '2026-12-31', when: 'Jue 31 dic', short: '16 € adulto',
      price: '16 € por adulto en temporada baja (octubre a marzo); menores de 18 gratis. Una fuente dice que el ascensor no funciona: son 284 gradas.',
      where: 'Ni se les ocurra cruzar la rotonda: se llega por el túnel peatonal que sale de la banqueta de los Campos Elíseos. La taquilla está abajo, en el túnel.',
      note: 'El 31 puede cerrar temprano por la fiesta de Año Nuevo: chequeemos.', href: 'https://www.paris-arc-de-triomphe.fr', link: 'Comprar' },
    { name: 'Jardin d’Acclimatation', sum: 'Como 42 € los seis', total: 'Los seis: como 42 € de entrada si los patojos pagan igual (hay que chequearlo), más los juegos.', ref: 'Jardin d’Acclimatation', short: '7 € la entrada',
      price: '7 € la entrada; cada juego cuesta un boleto de 4,50 €, o hay pase ilimitado desde 15 €.',
      where: 'Entrada principal a 8 min a pie de la estación Les Sablons.',
      href: 'https://www.jardindacclimatation.fr', link: 'Comprar' }
  ],
  'Praga': [
    { name: 'Reloj Astronómico y torre del Ayuntamiento', sum: 'gratis verlo', total: 'Subir a la torre: como 1 140 Kč los 3 adultos (aprox.); los patojos pagan menos (hay que chequearlo).', ref: 'Plaza de la Ciudad Vieja, Reloj Astronómico y mercado', date: '2027-01-01', when: 'Vie 1 ene', short: 'gratis verlo',
      price: 'Ver el show del reloj desde la plaza es gratis. Subir a la torre cuesta como 380 Kč por adulto (aprox., hay que chequearlo).',
      where: 'La entrada a la torre está en el mismo edificio del reloj, a la vuelta, por la oficina de turismo.' },
    { name: 'Castillo de Praga', sum: '1 400 Kč los cinco', total: 'Los cinco: 1 400 Kč, como 57 € (boleto familiar de 950 Kč para 2 adultos con Santiago y Joaquín, más 1 adulto de 450 Kč). Sin el familiar serían 1 650 Kč; los menores de 6 años, como Joaquín, no pagan.', ref: 'Castillo de Praga y Catedral de San Vito', date: '2027-01-02', when: 'Sáb 2 ene', short: '450 Kč adulto', entrada: 'e-castillo',
      price: 'Circuito principal: 450 Kč por adulto, 300 Kč de 6 a 16 años y 950 Kč el boleto familiar. Vale 2 días.',
      where: 'Hay taquillas en el segundo y el tercer patio. Llegando en el tranvía 22 (parada Pražský hrad) se entra por el norte, directo al segundo patio.',
      note: 'Entrar a los patios y ver el cambio de guardia es gratis.', href: 'https://www.hrad.cz', link: 'Comprar' },
    { name: 'Torre mirador de Petřín y laberinto', sum: '750 Kč los cinco', total: 'Los cinco: 750 Kč la torre (familiar de 500 Kč más 1 adulto de 250 Kč). Con el laberinto de espejos: 900 Kč. Joaquín no paga.', ref: 'Torre mirador de Petřín y laberinto', date: '2027-01-02', when: 'Sáb 2 ene', short: '250 Kč adulto',
      price: 'Torre: 250 Kč adultos, 170 Kč de 6 a 15 años y 500 Kč familiar. Torre más laberinto de espejos: 300, 200 y 600 Kč. El ascensor de la torre cuesta 150 Kč más.',
      where: 'Arriba de la colina, a 5 min de la estación alta del funicular. Se paga ahí mismo.' },
    { name: 'Funicular de Petřín', sum: 'Como 300 Kč los adultos', total: 'Los 3 adultos: como 300 Kč por viaje (aprox.); el precio de los patojos tenemos que chequearlo.', ref: 'Funicular de Petřín (abajo)', date: '2027-01-02', when: 'Sáb 2 ene', short: 'Como 90–100 Kč',
      price: 'Como 90 a 100 Kč por viaje (hay que chequearlo). El boleto normal de transporte no sirve.',
      where: 'La estación de abajo está junto a la parada de tranvía Újezd.' },
    { name: 'Zoológico de Praga', sum: 'Como 1 050 Kč los adultos', total: 'Los 3 adultos: como 1 050 Kč (aprox.); los patojos pagan menos (hay que chequearlo).', ref: 'Zoológico de Praga', short: 'Como 350 Kč',
      price: 'Como 350 Kč por adulto (aprox., hay que chequearlo).',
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
      note: 'Las entradas oficiales se agotan con semanas de anticipación. Chequeemos si el 5 cierra temprano por la Cabalgata.', href: 'https://www.patrimonionacional.es', link: 'Comprar' },
    { name: 'Tour del Bernabéu', sum: '135 a 150 € los cinco', total: 'Los cinco: entre 135 y 150 € (3 adultos y Santiago con precio de niño). Joaquín, con 4 años, normalmente no paga (hay que chequearlo).', ref: 'Estadio Santiago Bernabéu', date: '2027-01-06', when: 'Mié 6 ene', short: 'desde 35 € adulto', entrada: 'e-bernabeu',
      price: 'Tour clásico desde 35 a 39 € por adulto y como 30 a 33 € hasta los 14 años, comprando en línea.',
      where: 'El boleto indica la puerta de entrada al estadio; la estación de metro Santiago Bernabéu sale enfrente.',
      href: 'https://www.realmadrid.com/tour-bernabeu', link: 'Comprar' },
    { name: 'Museo del Prado', sum: '45 € los cinco', total: 'Los cinco: 45 € (3 adultos). Santiago y Joaquín entran gratis.', ref: 'Museo del Prado', date: '2027-01-06', when: 'Mié 6 ene', short: '15 € adulto', entrada: 'e-prado',
      price: '15 € por adulto; menores de 18 gratis. Gratis para todos de lunes a sábado de 18:00 a 20:00 y domingos y feriados de 17:00 a 19:00, con cola larga.',
      where: 'Las taquillas están en la Puerta de Goya, del lado norte; se entra por la Puerta de los Jerónimos.',
      note: 'El 6 de enero tiene horario reducido: chequeemos.', href: 'https://www.museodelprado.es', link: 'Comprar' },
    { name: 'Naviluz (bus de las luces de Navidad)', sum: '77 € los cinco', total: 'Los cinco: 77 € el 3 o el 4 de enero (3 adultos 60 € y Santiago 17 €; Joaquín, menor de 7, gratis). El 6 de enero: 69 €.', ref: 'Plaza de Colón (sale el Naviluz)', short: '18–20 € adulto',
      price: 'Del 21 de diciembre al 4 de enero: 20 € adultos y 17 € patojos de 7 a 11 años. El 6 de enero: 18 € y 15 €. Menores de 7 gratis. Solo se compra en línea.',
      where: 'Sale de la Plaza de Colón. Este año se llama City Tour Navidad.',
      note: 'No funciona el 5 de enero. Nos sirve el 4 en la noche o el 6.' }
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
    ${t.total ? `<p class="tour-total"><b>Nuestra cuenta:</b> ${t.total}</p>` : ''}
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
  return `<p class="map-help">${tourGroup[place] || ''} Son precios de 2026 que chequeé en diciembre. Pueden cambiar, así que confirmen al comprar.</p>
    <ul class="tour-list">${list.map((t, i) => tourItemHtml({ ...t, place, i })).join('')}</ul>`;
}

// ---------- Warning para Christofer y Fabián: carteristas (pickpockets) ----------
const warning = {
  intro: 'Muchá, las ciudades a las que vamos son seguras, pero a los turistas les sacan el celular y la billetera sin que se den cuenta. No se los digo para asustarlos, sino para que vayan bien buzos. Casi nunca hay violencia. Estas reglas son para todo el viaje y para todos nosotros.',
  rules: [
    '<b>El celular, nunca en la mano junto a la calle.</b> Pasan ladrones en bicicleta eléctrica o en moto y se lo arrebatan a uno. Para ver el mapa, párense pegados a una pared o métanse a una tienda.',
    '<b>Nada en los bolsillos de atrás.</b> Lleven celular y billetera en un bolsillo delantero o en uno interior con zíper.',
    '<b>Mochila al frente</b> en el metro y donde haya un montón de gente. El bolso, cruzado, cerrado y por delante.',
    '<b>No dejen el celular sobre la mesa</b> del restaurante, ni la mochila colgada en la silla.',
    '<b>Pasaportes en la caja fuerte del hotel.</b> Anden con la foto en el celular, una sola tarjeta y poco efectivo. La otra tarjeta, guardada aparte.',
    '<b>Si un desconocido los toca, los empuja, les ofrece algo o les pide firmar:</b> pónganse la mano en el bolsillo y sigan caminando.'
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
      '<b>El arrebato en bici o moto:</b> van pegados a la banqueta y arrancan el celular de la mano o de la oreja.',
      '<b>El empujón o el «perdón»:</b> uno choca o estorba y otro saca la billetera.',
      '<b>La puerta del metro:</b> roban justo cuando suena el aviso de cierre y saltan al andén.',
      '<b>El mapa sobre la mesa:</b> ponen un papel encima del celular, preguntan algo y se llevan las dos cosas.',
      '<b>El juego de los tres vasitos</b> en el puente de Westminster: es pura estafa. Los que «ganan» son cómplices y les roban a los que se quedan viendo.',
      '<b>La mancha:</b> alguien avisa de una mancha en la ropa y «ayuda» a limpiarla.',
      '<b>Firmas, donaciones y pulseras «de regalo»:</b> son distracción.',
      '<b>En el cajero:</b> alguien mira la clave u ofrece ayuda. Usen cajeros dentro de un banco y tapen el teclado.'
    ] },
    { title: 'Antes de salir de Guatemala', items: [
      '<b>iPhone:</b> activen «Buscar mi iPhone» y «Protección en caso de robo» (Ajustes › Face ID y código). <b>Android:</b> «Encontrar mi dispositivo» y «Bloqueo por detección de robo».',
      '<b>Pongan un código de desbloqueo de 6 dígitos</b>, que no sea 123456 ni una fecha. No lo escriban a la vista en el metro.',
      '<b>Apunten en un papel</b> (no solo en el celular): el IMEI del teléfono (se ve marcando *#06#), los teléfonos del banco para bloquear tarjetas y el número del otro.',
      '<b>Enciendan el respaldo de fotos</b> en iCloud o Google Fotos.',
      '<b>Tómenle foto al pasaporte</b>, guárdenla en el celular y mándenla a nuestro chat.',
      '<b>Paguen con tarjeta o con el celular:</b> en Londres casi no van a necesitar efectivo.',
      '<b>Seguro de viaje:</b> chequeemos que cubra robo.'
    ] },
    { title: 'Si les roban: qué hacer', items: [
      '<b>No los persigan ni se pongan a pelear.</b> El celular se repone, ustedes no.',
      '<b>Desde el celular del otro</b>, entren a icloud.com/find (o google.com/android/find) y márquenlo como perdido.',
      '<b>Bloqueen las tarjetas</b> en la app del banco o por teléfono.',
      '<b>Llamen a la compañía del celular</b> para bloquear la línea.',
      '<b>Denuncia en Londres:</b> <a href="tel:999">999</a> si está pasando o hay peligro; <a href="tel:101">101</a> o met.police.uk si ya pasó. En el metro o el tren, un mensaje de texto al 61016 (policía de transporte). Pidan el número de denuncia (crime reference number): lo exige el seguro.',
      '<b>Ojo después del robo:</b> llegan mensajes falsos de «Apple» o de «la policía» pidiendo la clave. No la den nunca.',
      '<b>Si se pierde el pasaporte:</b> pongan la denuncia y llamen a la Embajada de Guatemala en Londres, <a href="tel:+442073513042">+44 20 7351 3042</a>. Los demás teléfonos están en la pestaña Ayuda.',
      '<b>Avísennos de una vez</b> desde el celular del otro. No se me preocupen, muchá: lo arreglamos juntos.'
    ] },
    { id: 'paris', title: 'En París · 26 dic y del 29 dic al 1 ene', items: [
      '<b>Gare du Nord</b>, donde llega el Eurostar el 26: no acepten ayuda con las maletas ni en las máquinas de boletos.',
      '<b>Metro y RER:</b> mochila al frente. En los torniquetes, uno estorba adelante y otro roba por detrás.',
      '<b>Torre Eiffel, Trocadero, Louvre y Sacré-Cœur:</b> las firmas con tabla, la pulsera que amarran a la fuerza y el «anillo de oro» encontrado en el suelo son trucos. Digan «non, merci» y sigan su camino.',
      '<b>Emergencias en Francia:</b> <a href="tel:112">112</a>.',
      '<b>Madrugada del 1 de enero:</b> nos vamos al aeropuerto todos juntos en la van reservada, de puerta a puerta. Nada de andar en metro a esa hora con maletas.'
    ] },
    { id: 'praga', title: 'En Praga · del 1 al 3 de enero', items: [
      '<b>Tranvía 22</b>, el que sube al Castillo: es el más famoso por los ladrones. Lleven la mochila al frente y nada en los bolsillos de atrás, sobre todo al subir y al bajar.',
      '<b>Puente de Carlos:</b> es angosto y va lleno. Ojo cuando se paren a ver a los músicos o a tomarse fotos.',
      '<b>Reloj Astronómico:</b> cuando da la hora, todos miran hacia arriba y ahí es cuando roban. Tengan la mano en el bolsillo.',
      '<b>Plaza de la Ciudad Vieja, Plaza de Wenceslao y los mercados de Navidad</b>, por el gentío.',
      '<b>Nunca cambien pisto en la calle:</b> los que ofrecen «buen cambio» dan billetes que no valen. Saquen coronas en el cajero de un banco o paguen con tarjeta.',
      '<b>Taxis:</b> no agarren los que esperan en la calle junto a los lugares turísticos. Pidan Bolt o Uber desde el celular.',
      '<b>Si les roban:</b> emergencias <a href="tel:112">112</a> (atienden en inglés); policía <a href="tel:158">158</a>. La denuncia se pone en una estación de policía; pidan una copia para el seguro.'
    ] },
    { id: 'madrid', title: 'En Madrid · del 3 al 7 de enero', items: [
      '<b>Puerta del Sol, Plaza Mayor, Gran Vía y Callao:</b> son las zonas con más carteristas, y en estas fechas van llenas por las luces y el mercado de Navidad.',
      '<b>Cabalgata de Reyes, 5 de enero:</b> es el gentío más grande de todo el viaje. Lleven celular y billetera en un bolsillo delantero con zíper, la mochila al frente y a los patojos siempre de la mano.',
      '<b>Metro:</b> estaciones de Sol, Callao, Gran Vía y Atocha. Roban al entrar y salir del vagón y en las escaleras eléctricas.',
      '<b>El Rastro</b> (el mercado de los domingos) y los alrededores del Palacio Real.',
      '<b>La ramita de romero «de regalo»</b> o la pulsera: después exigen pisto y, mientras tanto, otro saca la billetera. No la reciban.',
      '<b>Firmas con tabla</b> «para una asociación»: tapan el bolsillo o el celular con la tabla. Digan «no, gracias» y sigan su camino.',
      '<b>Terrazas y restaurantes:</b> no dejen el celular sobre la mesa ni el bolso colgado en la silla.',
      '<b>Si les roban:</b> emergencias <a href="tel:112">112</a>; Policía Nacional <a href="tel:091">091</a>. La denuncia se pone en una comisaría; la del centro está en la calle Leganitos 19, junto a la Plaza de España. Si se pierde un pasaporte, la Embajada de Guatemala en Madrid está en la pestaña Ayuda.'
    ] }
  ]
};

function warningHtml() {
  return `<section class="warn-box" id="warning">
    <p class="warn-title"><span>⚠️ WARNING</span> Christofer y Fabián</p>
    <p class="warn-head">Carteristas (pickpockets): pónganse buzos, muchá</p>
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
    row('<span class="map-pin">1</span>', 'Lugar para visitar', 'Círculo morado con número. Tóquenlo y les sale el nombre y cómo llegar.'),
    (tours[place] || []).some((t) => t.ref) ? row('<span class="map-pin tour">2</span>', 'Lugar con tour o entrada', 'Número naranja. Al tocarlo sale el precio y dónde se toma.') : '',
    ...m.hotels.map((h, i) => row(`<span class="map-pin hotel">${hotelLabel(m, i)}</span>`, m.hotels.length > 1 ? `Hotel ${i + 1}` : (place === 'Londres' ? 'Su hotel' : 'Nuestro hotel'), h.name)),
    has((p) => p.xmas) ? row('<span class="map-pin xmas">🎄</span>', 'Villa o lugar navideño', 'Dice qué hay y hasta cuándo abre.') : '',
    has((p) => p.food === 'r') ? row('<span class="map-pin food">🍴</span>', 'Restaurante recomendado', 'Dice qué pedir y cuánto cuesta más o menos.') : '',
    has((p) => p.food === 'd') ? row('<span class="map-pin food food-d">🍰</span>', 'Postre famoso', 'Dice qué probar y cuánto cuesta.') : '',
    has((p) => p.shop) ? row('<span class="map-pin food shop">🛍️</span>', 'Tienda de ropa u outlet', `Marcas de renombre a buen precio.${has((p) => p.far) ? ' Los outlets quedan fuera del centro: se ven al alejar el mapa.' : ''}`) : '',
    ...kinds.map((k, i) => row(`<span class="map-pin station">${k}</span>`, stopNames[k], i === 0 ? 'Cuadrito oscuro. Tóquenlo para ver qué líneas pasan.' : '')),
    row('<span class="map-pin visited">✓</span>', 'Ya fuimos', 'Se pone verde al marcar ✓ en la lista de lugares.'),
    row('<span class="map-pin fav">3</span>', 'Favorito', 'Borde dorado al marcar ★ en la lista de lugares.'),
    row('<span class="map-key-dot"></span>', 'Ustedes', 'Punto azul: dónde andan ahorita, si activan el botón 📍.')
  ];
  const buttons = [
    row('<span class="map-key-btn">📍</span>', 'Mi ubicación', 'Les enseña dónde andan. El celular pide permiso la primera vez.'),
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
  'Londres': 'El 25 todo está cerrado. Las grandes rebajas empiezan el 26 (Boxing Day), cabal el día que ustedes nos caen en París.',
  'Disneyland Paris': 'Las dos quedan juntas, a una parada de tren de Disney: podemos ver las dos de un solo.',
  'París': 'Las rebajas de invierno en Francia empiezan el 6 de enero, cuando ya no vamos a estar: en París no esperemos grandes descuentos, ni modo. El 1 de enero casi todo cierra.',
  'Praga': 'El 1 de enero las tiendas grandes cierran por ley; el 2 abren normal.',
  'Madrid': 'Las rebajas de invierno suelen empezar el 7 de enero en las tiendas y el 6 en la noche por internet, cabal cuando ya se nos acaba el viaje (fechas por confirmar). El 6 es feriado y muchas tiendas cierran: compremos el 4 o el 5.'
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
        gpsNote(entry, 'Buscando dónde andan…');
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
      ? 'Para ver dónde andan, permitan la ubicación. En iPhone: Ajustes → Privacidad y seguridad → Localización → Safari (o Sitios web de Safari) → Mientras se usa la app. Luego toquen 📍 otra vez.'
      : 'No pude encontrar dónde andan. Chequeen que la localización esté encendida y toquen 📍 otra vez.';
    gps.maps.forEach((e) => { if (e.wantCenter) { gpsNote(e, msg); e.wantCenter = false; } });
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
}

function showPosition() {
  if (!gps.pos) return;
  gps.maps.forEach((e) => {
    if (!e.dot) {
      e.ring = L.circle(gps.pos, { radius: gps.acc, color: '#2a7de1', weight: 1, fillColor: '#2a7de1', fillOpacity: 0.12, interactive: false }).addTo(e.map);
      e.dot = L.circleMarker(gps.pos, { radius: 8, color: 'white', weight: 3, fillColor: '#2a7de1', fillOpacity: 1 }).bindPopup('<b>Están aquí</b>').addTo(e.map);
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
      gpsNote(e, `Ahora están a unos ${lejos.toLocaleString('es')} km de ${e.m.label || e.m.city}. Cuando estemos allá, el punto azul les enseña dónde andan.`);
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
  { label: 'Viajeros', value: 'Somos 6: Krystel, Christofer, Fabián, Santiago, José Joaquín y yo. Christofer y Fabián, ustedes se adelantan a Londres el 21 de diciembre. Christofer, vos te regresás a Guate el 1 de enero; los demás nos regresamos el 7.' },
  { label: 'Check-in', value: 'Háganlo en línea, de una vez, en iberia.com; se abre 24 h antes de cada vuelo. París → Praga: en airfrance.com. Praga → Madrid: en la reserva de Kiwi.com.', href: 'https://www.iberia.com' },
  { label: 'Equipaje', value: 'El 25 de diciembre vamos sin maleta facturada. El 7 de enero volvemos con 1 maleta facturada por persona. Christofer, el 1 de enero tu vuelo París → Madrid no incluye maleta facturada y es un boleto aparte del regreso a Guatemala. De Praga a Madrid, el 3 de enero, la reserva de Kiwi dice solo un accesorio personal; chequeemos qué maletas están incluidas.' },
  { label: 'Palabras que salen en la app', list: [
    '<b>Terminal (T4, T4S, T2F):</b> el edificio del aeropuerto de donde sale o a donde llega el vuelo.',
    '<b>Check-in en línea:</b> nos registramos al vuelo con el celular, desde el día anterior, y nos da la tarjeta de embarque.',
    '<b>Tarjeta de embarque:</b> el pase con código que enseñamos para subir al avión.',
    '<b>Escala:</b> la parada intermedia donde cambiamos de avión.',
    '<b>Trasbordo propio:</b> al cambiar de avión nadie nos lleva: nos toca irnos solitos de un vuelo al otro.',
    '<b>Maleta facturada:</b> la maleta grande que entregamos en el mostrador y viaja en la bodega.',
    '<b>Tarifa fija:</b> el taxi nos cobra lo mismo aunque haya un gran tráfico.',
    '<b>Eurostar:</b> el tren rápido de Londres a París, el que toman Christofer y Fabián.',
    '<b>RER y Cercanías:</b> los trenes que salen del centro hacia las afueras y el aeropuerto, en París y en Madrid.',
    '<b>ETA:</b> el permiso electrónico para entrar al Reino Unido.'
  ] },
  { label: 'Nuestra agencia', value: 'Town Tkt Office · Av. La Reforma 8-60 zona 9, Edificio Galerías Reforma · Tel. 2202-4949', href: 'tel:+50222024949' }
];

const telHref = (tel) => `tel:${tel.replace(/[^+\d]/g, '')}`;

function stayActionsHtml(h) {
  if (!h.q) return '';
  const i = stays.indexOf(h);
  return `<div class="hotel-actions"><a class="chip-btn" href="${directionsUrl(h, '')}" target="_blank" rel="noopener">Cómo llegar</a><button type="button" class="chip-btn" data-taxi="${i}">Enséñenselo al taxista</button></div>`;
}

// ---------- "Hoy": antes del viaje, cómo vamos; durante el viaje, el plan del día ----------
function daysUntil(iso, fromIso) {
  const [y1, m1, d1] = fromIso.split('-').map(Number);
  const [y2, m2, d2] = iso.split('-').map(Number);
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000);
}

// Mensaje para la familia: abre la pestaña Hoy antes del viaje y la cierra durante el viaje.
const familyHtml = `<article class="family-note">
    <p class="family-title">Familia querida:</p>
    <p>Soñamos mucho con este viaje. Y cada vez que lo imaginamos, antes que las ciudades o las luces de Navidad, los vimos a ustedes: sus risas, sus ocurrencias, sus caras al descubrir algo por primera vez.</p>
    <p>Le damos gracias a Dios por regalarnos estos días, y le pedimos que nos acerquen más. Que volvamos a casa conociéndonos mejor y queriéndonos todavía más.</p>
    <p>Habrá momentos de cansancio, de frío y de prisa. Cuando lleguen, tratémonos con cariño. Escuchémonos con respeto y no olvidemos lo valioso que es cada uno, tal como es. Esta familia no estaría completa si faltara alguno de ustedes.</p>
    <p>Y guarden esto en el corazón, para este viaje y para toda la vida: pase lo que pase, estén donde estén, siempre van a poder contar con nosotros. Siempre.</p>
    <p>Que Dios nos cuide en cada camino. Los queremos muchísimo.</p>
    <p class="family-amen">Con todo nuestro amor,<br />Krystel y Miguel</p>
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
      <h2>¡Ya regresamos, familia!</h2>
      <p class="muted trip-ref">Se nos acabó el viaje el 7 de enero, ni modo. Aquí les dejo todo guardadito de recuerdo.</p>`;
    return null;
  }

  if (!onTrip) {
    const first = daysUntil(TRIP_FIRST, t);
    const rest = daysUntil('2026-12-25', t);
    const left = pendientes.filter((it) => !isChecked(it)).length;
    section.innerHTML = `
      ${familyHtml}
      <p class="section-label">Hoy · ${longDate}</p>
      <h2>¡Ya casi nos vamos, muchá!</h2>
      <div class="stat-row">
        <div class="stat"><strong>${first}</strong><span>${plural(first, 'día', 'días')} para que salgan ustedes, Christofer y Fabián</span><em>Lun 21 dic · 6:15 PM</em></div>
        <div class="stat"><strong>${rest}</strong><span>${plural(rest, 'día', 'días')} para que salgamos los demás</span><em>Vie 25 dic · 6:15 PM</em></div>
      </div>
      ${warnBanner('Christofer y Fabián: lean esto de los carteristas antes de irse, porfa.')}
      <button type="button" class="main-btn pend-btn" data-goto="pendientes">${left ? `Échenle un ojo a los pendientes · ${plural(left, 'falta', 'faltan')} ${left}` : '¡Ya está todo listo, muchá! · ver listas'}</button>`;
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
    ? `Día ${dayNumber} de 18 · Christofer y Fabián, ya andan de viaje. Los demás ya mero los alcanzamos: salimos en ${restDays} ${plural(restDays, 'día', 'días')}.`
    : `Día ${dayNumber} de 18${dayPlace[dayNumber] ? ` · ${dayPlace[dayNumber] === 'Disneyland Paris' ? 'Disney' : dayPlace[dayNumber]}` : ''}`;

  const dayHtml = (it) => {
    const plan = it.plan || [];
    return `<article class="day-card${it.free ? ' free' : ''}" data-day="${it.day}">
      <span class="day-date">${it.date}</span>
      <span class="day-title">${it.title}</span>
      ${letterHtml(it)}
      <p class="day-text">${it.text}</p>
      ${plan.length ? `<ul class="day-plan">${plan.map((line) => `<li>${line}</li>`).join('')}</ul>` : ''}
      ${tourChipsHtml(toursOn(t).filter((x) => (x.place === 'Londres') === !!it.free))}
    </article>`;
  };

  section.innerHTML = `
    <p class="section-label">Hoy · ${longDate}</p>
    <h2>${todays.length ? todays[todays.length - 1].title : 'Nuestro día de viaje'}</h2>
    <div class="day-list plain">${todays.map(dayHtml).join('')}</div>
    ${t <= '2026-12-26' ? warnBanner('Christofer y Fabián: buzos con los carteristas. Denle otra leída a mis 6 reglas.') : t <= '2027-01-01' ? warnBanner('Muchá, buzos con los carteristas en París: metro y lugares turísticos.', 'paris') : t <= '2027-01-03' ? warnBanner('Muchá, buzos con los carteristas en Praga: tranvía 22, Puente de Carlos y el Reloj.', 'praga') : warnBanner(t === '2027-01-05' ? 'Hoy es la Cabalgata: el gentío más grande del viaje. ¡Buzos con los carteristas, muchá!' : 'Muchá, buzos con los carteristas en Madrid: Sol, Gran Vía y el metro.', 'madrid')}
    ${tonight.length ? `<p class="rec-sub">${tonight.some((h) => h.place === 'Londres') ? 'Christofer y Fabián, hoy en la noche duermen en' : 'Hoy en la noche dormimos en'}</p>
    <div class="hotel-list">${tonight.map((h) => `<article class="hotel-card${h.pending ? ' pending' : ''}">
      <span class="hotel-city">${h.city}</span>
      <span class="hotel-name">${h.name || h.pending}</span>
      ${h.addr && h.q ? `<p>${h.q}${h.tel ? `<br />Tel: <a href="${telHref(h.tel)}">${h.tel}</a>` : ''}</p>` : ''}
      ${stayActionsHtml(h)}
    </article>`).join('')}</div>` : ''}
    <div class="today-actions">
      ${place ? `<button type="button" class="main-btn" data-open-place="${place}">Mapa y lugares de ${place === 'Disneyland Paris' ? 'Disney' : place}</button>` : ''}
      ${tomorrow.map((it) => `<p class="today-next"><b>Mañana:</b> ${it.title} · ${it.date}</p>`).join('')}
      ${restDays > 0 ? `<p class="today-next"><b>Los demás</b> salimos en ${restDays} ${plural(restDays, 'día', 'días')}, el viernes 25.</p>` : ''}
    </div>
    ${familyHtml}`;
  return place;
}

// ---------- Pestañas ----------
const icon = (paths) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const tabs = [
  { id: 'hoy', label: 'Hoy', icon: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'), chips: [] },
  { id: 'viaje', label: 'Viaje', icon: icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), chips: [{ id: 'dias', label: 'Día a día' }, { id: 'hoteles', label: 'Hoteles' }, { id: 'vuelos', label: 'Vuelos' }] },
  { id: 'lugares', label: 'Lugares', icon: icon('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'), chips: recs.map((r) => ({ place: r.place, label: r.place === 'Disneyland Paris' ? 'Disney' : r.place })) },
  { id: 'listas', label: 'Listas', icon: icon('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'), chips: [{ id: 'pendientes', label: 'Pendientes' }, { id: 'traslados', label: 'Traslados' }, { id: 'entradas', label: 'Entradas' }, { id: 'clima', label: 'Clima y maleta' }] },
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
      ${it.taxi !== undefined ? `<button type="button" class="chip-btn check-taxi" data-taxi="${it.taxi}">Enséñenselo al taxista</button>` : ''}
    </li>`).join('')}</ul>`;
}

const checkGroups = {
  pendientes: () => pendientes,
  traslados: () => traslados.flatMap((g) => g.items),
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
  document.getElementById('trasladosList').innerHTML = traslados.map((g) => `<p class="rec-sub">${g.group}</p>${checkListHtml(g.items)}`).join('');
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
    out.innerHTML = '<p class="muted">Pongan una cantidad.</p>';
  } else {
    const inQ = amount * rates[from];
    out.innerHTML = currencies.filter((c) => c.code !== from).map((c) => `
      <div class="fx-row${c.code === 'GTQ' ? ' main' : ''}"><span>${c.name}</span><strong>${c.sign} ${fmt(inQ / rates[c.code])}</strong></div>`).join('');
  }
  document.getElementById('fxNote').textContent = `Cambio aproximado${ratesDate ? `, actualizado el ${ratesDate.split('-').reverse().join('/')}` : ' (referencia de diciembre de 2026)'}: €1 ≈ Q${fmt(rates.EUR)} · £1 ≈ Q${fmt(rates.GBP)} · 100 Kč ≈ Q${fmt(rates.CZK * 100)}. El banco siempre nos cobra un poquito más de comisión.`;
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
    const isToday = dayIso(d.day) === today;
    const isPast = today <= TRIP_LAST && dayIso(d.day) < today;
    return `
    <article class="day-card${d.free ? ' free' : ''}${isToday ? ' today' : ''}${isPast ? ' past' : ''}" data-day="${d.day}">
      <span class="day-date">${d.date}${isToday ? ' <b class="today-badge">Hoy</b>' : ''}</span>
      <span class="day-title">${d.title}</span>
      ${letterHtml(d)}
      <p class="day-text">${d.text}</p>
      ${d.plan ? `<details class="day-more"${isToday ? ' open' : ''}><summary>qué vamos a hacer ese día</summary>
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
          <span class="rec-toggle"><span class="when-closed">Échenle un ojo al mapa y a lo que les recomiendo</span><span class="when-open">Ocultar</span></span>
        </summary>
        <div class="rec-body">
        ${r.place === 'Londres' ? warningHtml() : ''}
        ${r.place === 'París' ? warnBanner('Familia, buzos con los carteristas en París: denle otra leída a mis reglas.', 'paris') : ''}
        ${r.place === 'Praga' ? warnBanner('Familia, buzos con los carteristas en Praga: tranvía 22, Puente de Carlos y el Reloj.', 'praga') : ''}
        ${r.place === 'Madrid' ? warnBanner('Familia, buzos con los carteristas en Madrid: Sol, Gran Vía, el metro y la Cabalgata.', 'madrid') : ''}
        ${maps[r.place] ? `<p class="rec-sub">Mapa · toquen un número o un dibujo para ver qué es y cómo llegar</p>
        <div class="rec-map" data-place="${r.place}"></div>
        <p class="map-gps-note" data-place="${r.place}" hidden></p>
        ${mapKeyHtml(r.place)}
        ${maps[r.place].note ? `<p class="map-note">${maps[r.place].note}</p>` : ''}
        <details class="map-details"><summary>Lista de lugares del mapa · <span class="map-count">${visitedText(r.place)}</span></summary>
        <p class="map-help">Márquenle ★ a sus favoritos y ✓ a donde ya fuimos. Solo se guarda en su celular.</p>
        <ul class="map-list">${mapListHtml(r.place)}</ul></details>
        ${maps[r.place].places.some((p) => p.xmas) ? `<details class="map-details"><summary>🎄 Villas navideñas del mapa · ${maps[r.place].places.filter((p) => p.xmas).length}</summary>
        <p class="map-help">Toquen el nombre para verla de cerca en el mapa. Son fechas de este año; las que dicen «por confirmar» las encontré en una sola fuente.</p>
        <ul class="st-list xmas-list">${xmasListHtml(r.place)}</ul></details>` : ''}
        ${stations[r.place] ? `<details class="map-details"><summary>Estaciones del mapa · ${stations[r.place].list.length}</summary>
        <p class="map-help">Toquen el nombre de una estación para verla de cerca en el mapa.</p>
        <ul class="st-list">${stationListHtml(r.place)}</ul></details>` : ''}` : ''}
        <p class="rec-tip"><b>Ojo:</b> ${r.tip}</p>
        <p class="rec-sub">Tóquenle a un tema para abrirlo</p>
        <div class="sec-list">
        ${sec('ver', '⭐', 'Qué les recomiendo ver y hacer', count(r.items.length, 'recomendación', 'recomendaciones'), listHtml(r.items))}
        ${sec('tours', '🎟', 'Tours y entradas', (tours[r.place] || []).length ? `${count(tours[r.place].length, 'lugar', 'lugares')} · precios y dónde se toman` : '', toursHtml(r.place))}
        ${sec('navidad', '🎄', 'Navidad', 'Villas, luces y qué hacer en estas fechas', listHtml(r.xmas, 'rec-xmas'))}
        ${sec('comida', '🍴', 'Dónde podemos ir a comer', maps[r.place] ? `${count(foodPlaces(r.place).filter((x) => x.p.food === 'r').length, 'restaurante', 'restaurantes')} · ${count(foodPlaces(r.place).filter((x) => x.p.food === 'd').length, 'postre', 'postres')}` : '', foodHtml(r.place))}
        ${sec('tiendas', '🛍️', 'Tiendas de ropa y outlets', maps[r.place] ? count(maps[r.place].places.filter((p) => p.shop).length, 'tienda', 'tiendas') : '', shopHtml(r.place))}
        ${sec('mover', '🚇', 'Cómo nos movemos', 'Metro, tren, boletos y aeropuerto', transitHtml(r.place))}
        ${sec('hotel', '🏨', r.nearby2 ? 'Desde nuestro hotel 1' : (r.place === 'Londres' ? 'Desde su hotel' : 'Desde nuestro hotel'), r.hotel, listHtml(r.nearby, 'rec-nearby'))}
        ${sec('hotel', '🏨', 'Desde nuestro hotel 2', r.hotel2, listHtml(r.nearby2, 'rec-nearby'))}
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
  if (taxi) { showTaxi(destinos[taxi.dataset.taxi] || stays[Number(taxi.dataset.taxi)]); return; }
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
  // La van del 1 de enero sale en dos listas: se marcan las dos.
  document.querySelectorAll(`[data-check="${box.dataset.check}"]`).forEach((el) => {
    el.checked = box.checked;
    el.closest('.check-item').classList.toggle('on', box.checked);
  });
  updateCheckCounts();
  updateBadge();
  renderToday();
});

shareButton.addEventListener('click', async () => {
  const data = {
    title: 'Nuestro Viaje',
    text: 'Familia, ¡miren cuánto falta para el viaje, muchá!',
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

// Si la app quedó abierta de un día para otro, se recarga al volver para mostrar el día correcto.
const openedOn = isoOf(new Date());
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && isoOf(new Date()) !== openedOn) window.location.reload();
});
