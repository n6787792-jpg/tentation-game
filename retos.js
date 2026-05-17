/**
 * ====================================================================
 * BASE DE DATOS CENTRAL DE RETOS
 * ====================================================================
 * 
 * Este archivo centraliza todos los retos para ambos juegos.
 * Importa este archivo en tus HTML con: <script src="retos.js"></script>
 * 
 * Estructura de cada reto:
 * { nivel: 'Suave'|'Caliente'|'Extremo', texto: 'El reto aquí...' }
 * 
 * Si usas {otro} en el texto, el código reemplazará automáticamente
 * por el nombre de otro jugador seleccionado al azar.
 * 
 * ====================================================================
 */

const RETOS = [
    /* ═══════════════════════════════════════════════════════════════
       NIVEL: SUAVE (10 Retos)
       ═══════════════════════════════════════════════════════════════ */
    
    { nivel: 'suave', texto: 'Da un masaje de 2 minutos en los hombros y cuello a {otro}.' },
    { nivel: 'suave', texto: 'Susurra al oído de {otro} tu fantasía más oculta con voz seductora.' },
    { nivel: 'suave', texto: 'Besa lentamente el cuello de {otro} de abajo hacia arriba.' },
    { nivel: 'suave', texto: 'Acaricia el cabello y el rostro de {otro} manteniendo contacto visual por 1 minuto sin hablar.' },
    { nivel: 'suave', texto: 'Dale un beso de piquito a {otro} pero muerde suavemente su labio inferior.' },
    { nivel: 'suave', texto: 'Traza el contorno de los labios de {otro} con tu dedo índice muy despacio.' },
    { nivel: 'suave', texto: 'Quítate los zapatos y calcetines sin usar las manos.' },
    { nivel: 'suave', texto: 'Mantén contacto visual con {otro} durante 60 segundos. El primero en reír o apartar la mirada se quita una prenda.' },
    { nivel: 'suave', texto: 'Dale un beso muy húmedo en la mejilla a {otro}, casi rozando la comisura de los labios.' },
    { nivel: 'suave', texto: 'Pasa tus manos suavemente por la espalda de {otro} por debajo de su ropa durante 30 segundos.' },

    /* ═══════════════════════════════════════════════════════════════
       NIVEL: CALIENTE (10 Retos)
       ═══════════════════════════════════════════════════════════════ */
    
    { nivel: 'caliente', texto: 'Quítate una prenda de ropa ahora mismo (que no sean zapatos ni accesorios).' },
    { nivel: 'caliente', texto: 'Quítale una prenda de ropa a {otro} usando solo una mano.' },
    { nivel: 'caliente', texto: 'Venda los ojos a {otro} y dale a probar algo de beber o comer de tus labios o dedos.' },
    { nivel: 'caliente', texto: 'Haz un baile sensual y provocativo de 30 segundos frente a {otro}.' },
    { nivel: 'caliente', texto: 'Besa a {otro} apasionadamente durante 15 segundos usando mucha lengua.' },
    { nivel: 'caliente', texto: 'Pasa un cubo de hielo (o tus manos muy frías) por el abdomen o pecho de {otro}.' },
    { nivel: 'caliente', texto: 'Dale un masaje en la cara interna de los muslos a {otro} durante 1 minuto.' },
    { nivel: 'caliente', texto: 'Siéntate en el regazo de {otro} y muévete suavemente hasta que sea tu próximo turno.' },
    { nivel: 'caliente', texto: 'Deja una marca de beso o chupetón suave en el cuello o clavícula de {otro}.' },
    { nivel: 'caliente', texto: 'Muerde y chupa suavemente el lóbulo de la oreja de {otro} mientras respiras en su cuello.' },

    /* ═══════════════════════════════════════════════════════════════
       NIVEL: EXTREMO (41 Retos)
       ═══════════════════════════════════════════════════════════════ */
    
    { nivel: 'extremo', texto: 'Quítate la camisa/blusa/top y permanece así durante las próximas 3 rondas.' },
    { nivel: 'extremo', texto: 'Hazle un \'lap dance\' (baile en el regazo) completo y con roce a {otro} durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Toma un trago de tu bebida favorita desde el ombligo o pecho de {otro}.' },
    { nivel: 'extremo', texto: 'Quítale la ropa interior a {otro} sin quitarle los pantalones o la falda.' },
    { nivel: 'extremo', texto: 'Simula tu posición íntima favorita con {otro} (sobre la ropa) durante 30 segundos.' },
    { nivel: 'extremo', texto: 'Deja que {otro} te vende los ojos y te bese en 3 lugares sorpresa de tu cuerpo.' },
    { nivel: 'extremo', texto: 'Desabrocha el pantalón o blusa de {otro} usando única y exclusivamente tus dientes.' },
    { nivel: 'extremo', texto: 'Intercambia discretamente una prenda de ropa interior con {otro} frente a todos.' },
    { nivel: 'extremo', texto: 'Pasa tu lengua muy lentamente desde el ombligo hasta el cuello de {otro}.' },
    { nivel: 'extremo', texto: 'Dense un beso francés apasionado mientras tus manos exploran por dentro de la ropa de {otro} por 30 segundos.' },
    { nivel: 'extremo', texto: 'Venda los ojos a {otro} y usa un cubito de hielo para trazar un camino desde su cuello hasta el borde de su ropa interior.' },
    { nivel: 'extremo', texto: 'Quítale la ropa interior a {otro} usando única y exclusivamente tus dientes.' },
    { nivel: 'extremo', texto: 'Siéntate a horcajadas sobre {otro} (solo en ropa interior) y muévete lentamente durante 1 minuto manteniendo contacto visual.' },
    { nivel: 'extremo', texto: 'Dale un beso francés a {otro} mientras deslizas tus manos dentro de su ropa interior durante 30 segundos.' },
    { nivel: 'extremo', texto: 'Susúrrale al oído a {otro} con lujo de detalles, y de la forma más sucia posible, lo que le harías si estuvieran solos.' },
    { nivel: 'extremo', texto: 'Chupa el dedo índice y medio de {otro} de forma muy sensual mientras lo miras fijamente a los ojos.' },
    { nivel: 'extremo', texto: 'Besa y lame el cuello de {otro} hasta dejarle una marca (chupetón) visible.' },
    { nivel: 'extremo', texto: 'Ata las manos de {otro} con una prenda de ropa y bésalo por todo el torso durante 2 minutos.' },
    { nivel: 'extremo', texto: 'Hazle un baile de striptease completo a {otro} hasta quedar en ropa interior (o menos) al ritmo de una canción lenta.' },
    { nivel: 'extremo', texto: 'Derrama un poco de bebida en el pecho o abdomen de {otro} y bébelo directamente de su piel.' },
    { nivel: 'extremo', texto: 'Pasa tu lengua lentamente por la cara interna de los muslos de {otro} durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Deja que {otro} te quite la prenda que él/ella elija, usando solo una mano y los dientes.' },
    { nivel: 'extremo', texto: 'Simulen su posición íntima favorita (sobre la ropa o en ropa interior) y muévanse al ritmo por 45 segundos.' },
    { nivel: 'extremo', texto: 'Acércate a los labios de {otro} como si fueras a besarlo, pero desvíate al último segundo para morder su oreja. Repite 5 veces.' },
    { nivel: 'extremo', texto: 'Deja que {otro} deslice un cubo de hielo por dentro de tu ropa interior hasta que se derrita.' },
    { nivel: 'extremo', texto: 'Arrodíllate frente a {otro} y desabrocha su pantalón lentamente, besando su abdomen.' },
    { nivel: 'extremo', texto: 'Besa a {otro} en los labios, luego en el cuello, bajando lentamente hasta llegar a la línea de su ropa interior.' },
    { nivel: 'extremo', texto: 'Dale la espalda a {otro}, inclínate ligeramente y deja que te frote o te dé nalgadas suaves durante 30 segundos.' },
    { nivel: 'extremo', texto: 'Mete tu mano en el bolsillo delantero de {otro} (o dentro de su ropa si no tiene bolsillos) y déjala ahí por los próximos 3 turnos.' },
    { nivel: 'extremo', texto: 'Haz que {otro} se acueste y bésalo desde los tobillos, subiendo lentamente hasta los labios.' },
    { nivel: 'extremo', texto: 'Pide a {otro} que se siente en el suelo y siéntate sobre su cara (con ropa interior) por 10 segundos.' },
    { nivel: 'extremo', texto: 'Muerde suavemente la parte interna del muslo de {otro}.' },
    { nivel: 'extremo', texto: 'Venda los ojos de {otro}. Guía su mano por tu cuerpo hasta llevarla a tu zona más sensible y déjala ahí 30 segundos.' },
    { nivel: 'extremo', texto: 'Besa a {otro} apasionadamente mientras lo acorralas contra la pared, presionando tu cuerpo fuertemente contra el suyo.' },
    { nivel: 'extremo', texto: 'Deja caer unas gotas de cera de vela (¡asegúrate de que sea cera para masajes o no queme!) en el pecho de {otro}.' },
    { nivel: 'extremo', texto: 'Intercambien ropa interior con {otro} en menos de 1 minuto frente a los demás (pueden usar una manta para cubrirse a medias).' },
    { nivel: 'extremo', texto: 'Pasa tus pezones (con o sin ropa, tú decides) rozando lentamente la espalda descubierta de {otro}.' },
    { nivel: 'extremo', texto: 'Mete un dedo en la boca de {otro} y haz que te mire mientras lo succiona.' },
    { nivel: 'extremo', texto: 'Recuéstate y deja que {otro} te haga un masaje erótico usando sus muslos y su cuerpo, no sus manos.' },
    { nivel: 'extremo', texto: 'Toma la mano de {otro} y ponla debajo de tu ropa interior mientras lo besas frente a todos.' },
    { nivel: 'extremo', texto: 'Desabotona la camisa/pantalón de {otro} muy lentamente, besando cada centímetro de piel que vaya quedando expuesta.' },
    { nivel: 'extremo', texto: 'Gime al oído de {otro} de la manera más realista posible durante 10 segundos.' },
    { nivel: 'extremo', texto: 'Usa una venda o bufanda para atar a {otro} a una silla y bésalo por todo el cuerpo, deteniéndote justo antes de sus zonas íntimas.' },
    { nivel: 'extremo', texto: 'Frota tu entrepierna (con ropa) contra la de {otro} al ritmo de una canción durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Deja que {otro} te dé una palmada fuerte en el trasero y luego bese el lugar para que "sane".' },
    { nivel: 'extremo', texto: 'Ponte a gatas en la cama o el suelo y deja que {otro} recorra tu espalda con su lengua.' },
    { nivel: 'extremo', texto: 'Hazle a {otro} un chupetón en la parte interna del muslo.' },
    { nivel: 'extremo', texto: 'Quítate una prenda de ropa interior y guárdala en el bolsillo de {otro} hasta que acabe el juego.' },
    { nivel: 'extremo', texto: 'Coman un dulce o fruta usando solo sus bocas, acercándose hasta besarse apasionadamente al terminar.' },
    { nivel: 'extremo', texto: 'Susurra a {otro} qué es lo que más te excita de su cuerpo y demuéstrale por qué tocándolo ahí.' },
    { nivel: 'extremo', texto: 'Deja que {otro} use su lengua para dibujar un camino húmedo desde tu barbilla, bajando por tu cuello y torso, deteniéndose justo en el borde de tu ropa interior.' },
    { nivel: 'extremo', texto: 'Quítate la ropa interior en este momento sin quitarte los pantalones o falda, y dásela a {otro} para que la sostenga durante 2 rondas.' },
    { nivel: 'extremo', texto: 'Ponte frente a {otro}, introduce uno de tus dedos en su boca y deja que lo succione sensualmente mientras se miran fijamente a los ojos por 45 segundos.' },
    { nivel: 'extremo', texto: 'Siéntate a horcajadas sobre el regazo de {otro} (ambos solo en ropa interior si es posible) y simula movimientos pélvicos lentos durante 1 minuto completo.' },
    { nivel: 'extremo', texto: 'Desabotona o baja el cierre de la prenda inferior de {otro} usando exclusivamente tus dientes, sin usar las manos para nada.' },
    { nivel: 'extremo', texto: 'Deja que {otro} te vende los ojos. Él o ella elegirá una zona sensible de su propio cuerpo y colocará tus labios allí para que la beses apasionadamente por 30 segundos.' },
    { nivel: 'extremo', texto: 'Introduce tu mano completamente dentro de la ropa interior de {otro} por la parte trasera y dale un masaje firme en los glúteos durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Quítate la camisa o top. Deja que {otro} presione su pecho desnudo o su cuerpo firmemente contra el tuyo mientras te abraza por detrás durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Acuéstate boca arriba. {otro} debe colocarse encima de ti (cuerpo a cuerpo), sostener tus muñecas contra el suelo y morder suavemente tu cuello.' },
    { nivel: 'extremo', texto: 'Usa tus labios y lengua para lamer y recorrer muy despacio la cara interna del muslo de {otro}, llegando lo más arriba que te atrevas sin tocar su zona íntima.' },
    { nivel: 'extremo', texto: 'Ponte de espaldas a {otro}, inclínate hacia adelante y permite que te dé 5 nalgadas con la intensidad que elija, seguidas de besos calientes en la zona afectada.' },
    { nivel: 'extremo', texto: 'Coloca tu mano directamente sobre la entrepierna de {otro} (por encima de la ropa) y presiona o haz masajes circulares lentos durante 45 segundos.' },
    { nivel: 'extremo', texto: 'Besa a {otro} al estilo francés de la manera más intensa y húmeda posible, mientras dejas que sus manos exploren libremente debajo de tu ropa interior.' },
    { nivel: 'extremo', texto: 'Recuesta a {otro} en un mueble o cama, ponte sobre él/ella y haz un sutil roce de entrepiernas al ritmo de una respiración agitada por 1 minuto.' },
    { nivel: 'extremo', texto: 'Susúrrale al oído a {otro}, con voz ronca y detalles muy explícitos, exactamente qué posición, lugar y ritmo elegirías para pasar una noche entera a solas con él/ella.' },
    { nivel: 'extremo', texto: 'Derrama unas gotas de una bebida alcohólica o dulce sobre el abdomen o la clavícula de {otro} y búscalas usando solo tu lengua hasta dejar la piel seca.' },
    { nivel: 'extremo', texto: 'Permite que {otro} te ate las manos a la espalda con una prenda. Mientras estás indefenso(a), él/ella debe morder y besar tus zonas más sensibles durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Ponte de rodillas frente a {otro} mientras está sentado(a). Desabrocha su prenda inferior lentamente y dale besos húmedos en la base del vientre, justo arriba del vello.' },
    { nivel: 'extremo', texto: 'Quítate una prenda de ropa superior o inferior y quédate únicamente en ropa interior por el resto de la partida.' },
    { nivel: 'extremo', texto: 'Pasa la punta de tu lengua muy lentamente alrededor de los pezones de {otro} (por debajo de la ropa o directamente sobre la piel) hasta que cambien de textura.' },
    { nivel: 'extremo', texto: 'Toma la mano de {otro} y guíala directamente hacia el interior de tu ropa interior, colocándola sobre tu zona más sensible para que la sostenga durante 30 segundos.' },
    { nivel: 'extremo', texto: 'Haz un striptease lento e improvisado para {otro} durante 45 segundos, asegurándote de rozar su cuerpo de espaldas justo antes de quitarte una prenda clave.' },
    { nivel: 'extremo', texto: 'Siéntate en el suelo y deja que {otro} se coloque directamente sobre tu rostro (en ropa interior) simulando una posición de sumisión erótica por 15 segundos.' },
    { nivel: 'extremo', texto: 'Muerde con firmeza pero con cuidado el labio inferior de {otro} mientras tiras de él, seguido de un beso francés extremadamente pasional.' },
    { nivel: 'extremo', texto: 'Coloca un cubo de hielo dentro de tu boca y dale un beso profundo y húmedo a {otro}, pasando el hielo de una boca a otra hasta que se derrita por completo.' },
    { nivel: 'extremo', texto: 'Acaricia la zona íntima de {otro} por encima de la ropa usando movimientos rápidos e intensos hasta que su respiración se acelere notablemente.' },
    { nivel: 'extremo', texto: 'Ponte a gatas en el suelo. {otro} debe posicionarse detrás de ti, sujetar tus caderas firmemente y simular un ritmo de embestida erótica por 30 segundos.' },
    { nivel: 'extremo', texto: 'Deja que {otro} deslice sus dedos suavemente por la línea interna de tus muslos, deteniéndose a milímetros de tu ropa interior para generar pura tensión durante 1 minuto.' },
    { nivel: 'extremo', texto: 'Dale un masaje erótico a {otro} utilizando únicamente el roce de tus pechos, hombros o muslos contra su cuerpo, sin usar tus manos.' },
    { nivel: 'extremo', texto: 'Quítale una prenda a {otro} utilizando únicamente tus dientes y ayúdale a deslizarla por completo fuera de su cuerpo.' },
    { nivel: 'extremo', texto: 'Gime muy cerca del oído de {otro} simulando el sonido real que haces en tu momento de máximo placer durante 15 segundos continuos.' },
    { nivel: 'extremo', texto: 'Párate frente a {otro} pegando completamente tu pecho y pelvis al suyo. Mantengan un contacto visual penetrante sin moverse ni hablar mientras los demás cuentan 45 segundos.' },
    { nivel: 'extremo', texto: 'Permite que {otro} te tape los ojos y te explore con sus manos por debajo de la ropa libremente. Tienes que adivinar qué parte exacta de tu cuerpo está tocando en cada momento.' },
    { nivel: 'extremo', texto: 'Presiona tu cuerpo contra el de {otro} contra la pared más cercana. Pasa tus manos por dentro de sus pantalones o falda y aprieta sus glúteos con fuerza.' },
    { nivel: 'extremo', texto: 'Intercambia tu prenda de ropa interior con la de {otro} en este instante. Pueden cubrirse con una manta o una chaqueta mientras realizan el cambio.' },
    { nivel: 'extremo', texto: 'Sostén un dulce o un trozo de fruta firmemente con tus labios y deja que {otro} lo muerda y lo devore directo de tu boca hasta que terminen en un beso largo.' },
    { nivel: 'extremo', texto: 'Deja que {otro} sople aire caliente muy de cerca directamente en tu zona íntima por encima de la ropa interior durante 30 segundos.' },
    { nivel: 'extremo', texto: 'Desabrocha el sostén, top o camisa de {otro} y bésale apasionadamente el pecho, dejando marcas leves de mordiscos en la zona.' },
    { nivel: 'extremo', texto: 'Siéntate en el regazo de {otro} dando la espalda a él/ella y permite que pase sus manos por todo tu torso y vientre por debajo de la ropa por 1 minuto.' },
    { nivel: 'extremo', texto: 'Quítate una prenda íntima y colócala directamente en la cara o el cuello de {otro} durante todo su próximo turno.' }

    /* ═══════════════════════════════════════════════════════════════
       ESPACIO PARA MÁS RETOS (comienza aquí con los tuyos)
       
       Ejemplo para agregar 500 retos más:
       
       { nivel: 'Suave', texto: 'Tu reto aquí...' },
       { nivel: 'Caliente', texto: 'Tu reto aquí...' },
       { nivel: 'Extremo', texto: 'Tu reto aquí...' },
       
       ═══════════════════════════════════════════════════════════════ */
];

// Exportar para uso en ambos juegos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RETOS;
}
