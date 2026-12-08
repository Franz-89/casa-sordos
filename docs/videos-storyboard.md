# Vídeos de Casa Sordos — storyboard

Notas de producción (no se publican):
- Sin audio: el vídeo se entiende solo con imagen y texto. Exportar SIN pista de audio.
- 1920×1080, 30 fps, H.264 MP4 (CRF ~26, objetivo 2-6 MB por vídeo) + póster JPG (1920×1080) por vídeo.
- Texto: subtítulos grandes en la parte inferior (mín. 52 px, máx. 2 líneas, fondo oscuro semitransparente,
  alto contraste). Cada subtítulo en pantalla al menos 3,5 s (más si es largo: ~0,25 s por palabra + 1,5 s).
  Además, un título de escena arriba a la izquierda cuando se indique.
- Estilo igual que la web: fondo blanco frío, texto pizarra, acento verde azulado (tomar colores y fuente del
  bloque :root de C:\WebDev\deaf-house-web\index.html; fuente Figtree). Animaciones suaves (fade/slide, spring),
  nada brusco ni parpadeos rápidos salvo la simulación de la luz de aviso (máx. 2 parpadeos por segundo).
- Colores de aviso: rojo #E53935, azul #1E63FF, verde #19B34B, violeta #8E2BFF, amarillo #FFC400, blanco #FFFFFF.
- Imágenes disponibles: C:\WebDev\deaf-house-web\assets\img\gen\ (hero-salon-amarillo, aviso-rojo, aviso-azul,
  aviso-verde, aviso-violeta, aviso-blanco, cerebro, sensores). Para simular un aviso: imagen de la estancia +
  capa de color que late (mix-blend-mode: color / overlay) y se ve cómo la luz "se enciende".
- Aparatos dibujados como formas simples y genéricas (caja blanca = cerebro, barra negra con antena = antena
  Zigbee, router, bombilla, sensores). Sin logotipos ni imitaciones de logotipos de marcas o de Home Assistant.
  Las pantallas de Home Assistant se muestran como maquetas simples con los textos en español indicados.
- Tarjeta final de cada vídeo (3 s): "casasordo.es" + nombre del paso siguiente.

---

## 0. intro — "Tu casa te avisa con luz" (~40 s) — para la página de inicio

1. Título grande: "Tu casa puede avisarte con luz". Subtítulo: "Una guía para personas sordas."
2. Imagen salón (hero-salon-amarillo, empieza sin color). Sub: "Alguien llama al timbre." → la capa amarilla
   parpadea. Sub: "Las luces parpadean en amarillo."
3. Imagen cocina (aviso-azul). Sub: "Hay agua en el suelo." → capa azul parpadea. Sub: "Azul: fuga de agua."
4. Imagen lavadero (aviso-verde). Sub: "La lavadora ha terminado." → verde fijo. Sub: "Verde fijo: tarea terminada."
5. Esquema animado: Sensor → Cerebro → Luces (+ móvil). Subs: "Los sensores notan algo." / "El cerebro decide
   qué hacer." / "Las luces te avisan. Y el móvil, si quieres."
6. Tres datos que entran uno a uno: "Sin internet" · "Sin cuotas mensuales" · "Unos 470 €". Sub: "Paso a paso,
   sin técnicos."
7. Tarjeta final: "casasordo.es — Empieza por el paso 1: Principios".

## 1. principios — "El lenguaje de las luces" (~50 s)

1. Título: "Paso 1 · Principios".
2. Leyenda de colores que aparece fila a fila (muestra de color + texto): Rojo — Puerta abierta · Azul — Agua ·
   Verde — Tarea terminada · Violeta — Bebé · Amarillo — Timbre · Blanco — Telefonillo.
   Sub: "Cada color significa siempre lo mismo, en toda la casa."
3. Humo: icono de detector con luz estroboscópica. Sub: "El humo va aparte: detector certificado con luz y
   vibrador."
4. Zigbee: plano de casa visto desde arriba; bombillas y enchufes (siempre con corriente) se unen con líneas
   formando una malla; sensores a pila se conectan al nodo más cercano; un pulso recorre la malla hasta la antena.
   Subs: "Zigbee es una red sin cables dentro de casa." / "Bombillas y enchufes repiten la señal." / "Funciona
   sin internet."
5. Interruptor de pared con una tapa encima; una X sobre la mano que lo apaga. Sub: "No apagues nunca las
   bombillas desde la pared."
6. Plano con un sofá y una cama: la luz bien colocada se ve (check), la que está junto a una ventana soleada no
   (X). Sub: "Pon las luces donde las veas desde el sofá y la cama."
7. Tarjeta final → "Paso 2: Compras".

## 2. compras — "Qué comprar" (~50 s)

1. Título: "Paso 2 · Compras".
2. Lista que se construye como un ticket, cada línea con su precio y la suma creciendo:
   Cerebro: Home Assistant Green — 179 € / Antena Zigbee: SLZB-06P10U — 46 € / 2 bombillas de colores — 73 € /
   Sensores — unos 140 € / Memoria USB para copias — 10 € / Router (solo si no tienes) — 25 €.
   Total: "Unos 470 €". Nota pequeña: "Precios aproximados, diciembre 2026."
   Subs: "Esto es todo lo que necesitas." / "Sin cuotas mensuales."
3. Bombillas: una blanca tachada, una de colores con check. Sub: "Las bombillas tienen que ser de colores (RGB)."
4. Sensores (imagen sensores.jpg con etiquetas que aparecen): puerta · botón (timbre) · vibración (telefonillo) ·
   agua · enchufe (lavadora) · movimiento (bebé). Sub: "Compra solo los sensores que necesites."
5. Router: Sub: "Si ya tienes el router de tu compañía de internet, sirve."
6. Tarjeta final → "Paso 3: Instalación".

## 3. instalacion — "Conectar el cerebro" (~60 s)

1. Título: "Paso 3 · Instalación". Sub: "Unos 30 minutos."
2. Esquema animado de conexiones (se dibujan los cables uno a uno):
   router —cable de red— cerebro. Sub: "Conecta el cerebro al router con el cable de red."
   cerebro —corriente. Sub: "Enchúfalo. Se enciende solo. Espera unos 5 minutos."
   router —cable de red— antena. Sub: "Conecta la antena al router con otro cable de red."
   cerebro USB —USB-C— antena. Sub: "Dale corriente a la antena desde un USB del cerebro."
3. Maqueta de navegador escribiendo "homeassistant.local:8123". Sub: "En el ordenador o el móvil, abre el
   navegador y escribe esta dirección." Sub: "Si no carga, usa la dirección IP que aparece en tu router."
4. Maqueta de pantalla de bienvenida → formulario usuario/contraseña. Sub: "Crea tu usuario y contraseña.
   Apúntalos en papel."
5. Maqueta "Ajustes → Dispositivos y servicios" con una tarjeta "Descubierto: SMLIGHT SLZB" y botón "Añadir";
   luego "Zigbee Home Automation" → "Crear una red nueva". Subs: "Ve a Ajustes → Dispositivos y servicios." /
   "Añade la antena y crea una red Zigbee nueva."
6. Check grande. Sub: "Listo: tu casa ya tiene cerebro y antena." Tarjeta final → "Paso 4: Sensores".

## 4. sensores — "Añadir bombillas y sensores" (~50 s)

1. Título: "Paso 4 · Sensores".
2. Orden: primero bombilla y enchufe, luego sensores. Sub: "Primero las bombillas y los enchufes: repiten la
   señal."
3. Maqueta: botón "Añadir dispositivo" → "Buscando dispositivos Zigbee…". Sub: "Pulsa Añadir dispositivo."
4. Sensor dibujado con un botón: un dedo (forma simple, sin mano realista) lo mantiene pulsado, contador 5 s, el
   LED parpadea. Sub: "Mantén pulsado el botón del sensor unos 5 segundos, hasta que parpadee."
   Sub: "Los sensores Aqara se duermen: pulsa el botón cada pocos segundos hasta que termine."
5. Campo de nombre que se rellena "Puerta entrada". Sub: "Ponle un nombre claro."
6. Prueba: bombilla cambia de color con un control en la maqueta; puerta se abre y el estado pasa de "Cerrada" a
   "Abierta". Sub: "Comprueba que todo responde."
7. Tarjeta final → "Paso 5: Avisos".

## 5. avisos — "Activar los avisos" (~55 s)

1. Título: "Paso 5 · Avisos". Sub: "Cada aviso es una receta lista para usar."
2. Tarjeta web de un aviso (muestra roja "Puerta abierta") con botón "Importar en Home Assistant"; clic →
   maqueta HA "Importar blueprint". Sub: "Pulsa Importar en el aviso que quieras."
3. Formulario de la receta con tres campos que se rellenan: Sensor: "Puerta entrada" / Luces de aviso: "Luz salón"
   / Móviles: "Mi móvil" → botón "Guardar". Sub: "Elige el sensor, las luces y tu móvil. Guarda."
4. Demostración: imagen aviso-rojo; reloj "5:00" corriendo; la capa roja parpadea; aparece una notificación de
   móvil "Puerta abierta"; después la luz vuelve a su estado. Subs: "Si la puerta sigue abierta 5 minutos…" /
   "…las luces parpadean en rojo y te llega un aviso." / "Después, las luces vuelven como estaban."
5. Rejilla de los 7 avisos con su color. Sub: "Hay 7 avisos. Activa solo los que necesites."
6. Tarjeta final: "casasordo.es — Extra: copias de seguridad".
