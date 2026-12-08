# Casa Sordos — contenido del sitio (fuente de verdad)

Notas para quien construye el sitio (no se publican):
- Idioma: español de España. Tuteo. Frases cortas: el público es sordo y no técnico; muchas personas
  sordas tienen la lengua de signos como primera lengua, así que el texto debe ser muy claro y visual.
- Sin emojis en los títulos del nuevo diseño (los iconos los pone el sistema); se pueden mantener los
  círculos de color del código de colores como muestras de color reales.
- Los precios son aproximados y se marcan con la fecha.
- Nombres de archivo iguales que el sitio actual: index.html, chapter1.html … chapter5.html, backups.html,
  nabu.html, colors.html.
- Menú: Inicio · 1. Principios · 2. Compras · 3. Instalación · 4. Sensores · 5. Avisos · Copias de seguridad ·
  Acceso desde fuera · Colores.
- Pie: "Casa Sordos · Proyecto de vivienda accesible · España". Enlace a los blueprints en GitHub.

---

## Inicio (index.html)

Título: Guía para adaptar tu casa si eres sordo o sorda
Subtítulo: Luces de colores que avisan del timbre, del agua, de la lavadora o del bebé. Paso a paso, sin técnicos
y sin internet.

Dato clave: unos 470 € para la casa completa (precios aproximados, diciembre 2026) · 7 avisos · funciona sin internet.

Botón principal: Empezar la guía → chapter1.html
Botón secundario: Ver el código de colores → colors.html

### Qué vas a conseguir
- Ver los sonidos de tu casa: cada aviso enciende las luces de un color.
- Más seguridad: agua en el suelo o una puerta abierta se ven al momento.
- Avisos también en el móvil (opcional).
- Ir poco a poco: empieza por lo que más necesitas y amplía cuando quieras.
- Saber qué comprar y qué no comprar.

### Cómo funciona (3 piezas)
1. Sensores: notan algo (agua, una puerta, el timbre, la lavadora).
2. El cerebro (Home Assistant Green) decide qué hacer.
3. Las bombillas de colores te avisan, y el móvil si quieres.
Todo habla por Zigbee, una red sin cables que funciona dentro de casa, sin internet.

### Los avisos
- Rojo — Puerta abierta (más de 5 minutos)
- Azul — Fuga de agua
- Verde — Lavadora o lavavajillas terminados
- Violeta — Bebé moviéndose en la cuna
- Amarillo — Timbre
- Blanco — Telefonillo
Humo: no va con este sistema; usa un detector certificado con avisador luminoso y vibrador (ver Compras).

### La guía en 5 pasos
1. Principios — Cómo funciona el lenguaje de luces y qué es Zigbee.
2. Compras — Qué comprar, qué no comprar y cuánto cuesta.
3. Instalación — Conectar el cerebro y la antena Zigbee.
4. Sensores — Añadir bombillas y sensores y probarlos.
5. Avisos — Activar los 7 avisos con un clic.
Extras: Copias de seguridad · Acceso desde fuera de casa · Código de colores para imprimir.

### Por qué así
- Gastas menos: sin cuotas mensuales.
- Más privacidad: todo funciona dentro de casa, sin internet.
- La casa se adapta a ti, no al revés.

Cierre: "Empieza hoy por un aviso" → Empezar la guía.

---

## 1. Principios básicos (chapter1.html)

Entradilla: Lo que necesitas entender antes de comprar nada.

### Qué problemas resolvemos
Seguridad (primero):
- Fuga de agua
- Puerta abierta
- Humo (con un detector aparte, ver Compras)
Vida diaria:
- Timbre y telefonillo
- Lavadora y lavavajillas terminados
- Bebé moviéndose en la cuna

### La idea clave: las luces como lenguaje
Las luces no solo iluminan: aquí son el sistema de avisos. Regla de oro: cada color significa siempre lo mismo,
en toda la casa. Así no hay dudas ni estrés.
(Lista de colores igual que en Inicio.) Enlace: Ver el código de colores completo → colors.html

### Qué es Zigbee
Zigbee es una red sin cables pensada para domótica: sensores, bombillas y enchufes.
- Bajo consumo: los sensores funcionan con una pila de botón que dura más de un año.
- Red en malla: las bombillas y los enchufes repiten la señal, así que cuantos más tengas, mejor llega a toda la casa.
- Local: funciona sin internet.
- Compatible: hay muchas marcas.

### Consejos importantes
Bombillas siempre con corriente: no apagues nunca el interruptor de la pared. La bombilla se "apaga" desde
Home Assistant, pero sigue conectada esperando avisos. Truco: pon una tapa o una pegatina en el interruptor.
Dónde poner las luces:
- Sí: donde las veas desde el sofá, la cama y la cocina.
- No: junto a ventanas con mucho sol directo (los colores no se ven bien).

Navegación: ← Inicio · Siguiente: Compras →

---

## 2. Qué necesito comprar (chapter2.html)

Entradilla: Lista de compra, lo que no hace falta y un presupuesto real.

### Primero: el detector de humo va aparte
Es el único aviso que NO conectamos a Home Assistant. Por seguridad y normativa, el detector de humo debe ser
autónomo y certificado, y no depender de un sistema casero.
Para una persona sorda hacen falta dos piezas que se hablan por radio:
- Detectores de humo certificados con radio (uno en cada zona que quieras proteger), por ejemplo
  Ei Electronics Ei650RF (sistema RadioLINK).
- Un avisador para personas sordas: luz estroboscópica y almohadilla vibratoria bajo la almohada, por ejemplo
  Ei Electronics Ei170RF (https://www.firetradesupplies.com/es-es/products/ei-170rf-radiolink-strobe-y-almohadilla-vibratoria).
  Suena cuando cualquier detector RadioLINK detecta humo.
Antes de comprar, confirma con la tienda que los detectores son compatibles con el Ei170RF y el tipo de enchufe
(se vende también con enchufe británico).

### Compra los modelos de esta guía
Recomendamos los productos indicados: están probados juntos. Otros pueden funcionar, pero no podemos garantizar
el mismo resultado.

### ¿Necesito internet?
- Internet: no es obligatorio.
- Router: sí. El cerebro y la antena Zigbee se conectan al router con cable. Si ya tienes el router de tu compañía
  de internet, sirve y no hace falta comprar otro: solo necesitas 2 puertos de cable libres.
- Si no tienes router:
  - TP-Link TL-WR840N — básico y barato (https://amzn.eu/d/ef2KHfD)
  - TP-Link Archer C6 — más alcance; recomendado si quieres avisos en el móvil en toda la casa (https://amzn.eu/d/eizh2vA)

### Lista de compra
1. El cerebro
   - Home Assistant Green — el ordenador central. Muy fácil de usar. (https://www.home-assistant.io/green/)
2. La antena Zigbee
   - SMLIGHT SLZB-06P10U — la antena que habla con bombillas y sensores. Se conecta al router con cable de red y
     se alimenta por USB-C (desde el propio Home Assistant Green) o por PoE. Con antena externa: más alcance que un
     pincho USB. (https://smlight.tech/es/slzb06p10 ; tiendas: https://smlight.tech/distributors)
     En algunas tiendas aparece como "SLZB-06P10".
3. Bombillas de colores (muy importante)
   - Deben ser RGB (de colores). No compres bombillas solo blancas: los colores son el lenguaje.
   - Sugerencia: Philips Hue White and Color Ambiance (https://amzn.eu/d/a4XoHBo)
4. Sensores (compra solo los que necesites)
   - Puerta abierta — Aqara sensor de puertas y ventanas (https://amzn.eu/d/fBOnWQS)
   - Timbre — Aqara botón inalámbrico (https://amzn.eu/d/2lnSrDx)
   - Telefonillo — Aqara sensor de vibración (https://amzn.eu/d/a5Q7dvN)
   - Fuga de agua — Aqara sensor de inundación (https://amzn.eu/d/42J3XkX)
   - Lavadora y lavavajillas — NOUS A1Z enchufe con medición de consumo (https://amzn.eu/d/eRtdWT7)
   - Bebé — Aqara sensor de movimiento P1 (https://amzn.eu/d/ddySgRY)

### Presupuesto (ejemplo real, precios aproximados de diciembre 2026)
- Home Assistant Green — 179 €
- SMLIGHT SLZB-06P10U — 46 €
- 2 bombillas Philips Hue de colores — 73 €
- Router básico (solo si no tienes) — 25 €
- Sensores: puerta, botón, vibración, agua, 2 enchufes y movimiento — unos 140 €
- Memoria USB para las copias de seguridad — 10 €
Total: unos 470 €. Sin cuotas mensuales.
(Excluye los detectores de humo, que van aparte.)

Navegación: ← Principios · Siguiente: Instalación →

---

## 3. Instalar el cerebro (chapter3.html)

Entradilla: Conectar Home Assistant Green y la antena Zigbee. Unos 30 minutos.

### Material
- Home Assistant Green (con su cable de corriente y su cable de red)
- SMLIGHT SLZB-06P10U (antena Zigbee) y un cable USB-A a USB-C
- Un segundo cable de red (Ethernet)
- Tu router, con 2 puertos de cable libres
Tenlo todo encima de la mesa antes de empezar.

### Paso 1 — Conectar el cerebro
1. Conecta el cable de red del router al Home Assistant Green.
2. Conecta el cable de corriente.
3. Espera unos 5 minutos. No tiene botón de encendido: arranca solo al enchufarlo.

### Paso 2 — Conectar la antena Zigbee
1. Conecta la SLZB-06P10U al router con el segundo cable de red.
2. Aliméntala con el cable USB-C conectado a un puerto USB del Home Assistant Green (o a un cargador de móvil).
3. Si puedes, colócala en alto y lejos de otros aparatos, con la antena hacia arriba.

### Paso 3 — Entrar por primera vez
En el ordenador o el móvil, conectado a la misma red wifi de casa:
- Abre cualquier navegador y escribe http://homeassistant.local:8123
- Si no carga: busca la dirección IP del Home Assistant Green en la página de tu router (aparece como
  "homeassistant") y escribe http://IP:8123, por ejemplo http://192.168.1.50:8123.
Después:
1. Pulsa "Crear mi hogar inteligente".
2. Crea tu usuario y contraseña. Apúntalos en papel.
3. Elige idioma Español y país España.
4. Pulsa "Siguiente" hasta terminar.

### Paso 4 — Activar Zigbee
1. Ve a Ajustes → Dispositivos y servicios.
2. En "Descubierto" verás la antena (SMLIGHT SLZB). Pulsa Añadir: sirve para ver su estado y actualizarla.
   Apunta su dirección IP (aparece en la ficha del dispositivo y en tu router).
3. Si también aparece "Zigbee Home Automation", pulsa Añadir y elige crear una red nueva. Ya está.
4. Si no aparece: pulsa "Añadir integración" → Zigbee Home Automation → introducir la conexión a mano:
   - Tipo de radio: ZNP (Texas Instruments)
   - Ruta: socket://IP-DE-LA-ANTENA:6638 (por ejemplo socket://192.168.1.51:6638)
   y elige crear una red nueva.
Si algo falla, abre la página de la antena (escribe su IP en el navegador) y comprueba que el modo es
"Zigbee Coordinator" y la conexión "Ethernet".

Listo: tu casa ya tiene cerebro y antena.

Navegación: ← Compras · Siguiente: Sensores →

---

## 4. Instalar sensores (chapter4.html)

Entradilla: Añadir bombillas y sensores y comprobar que responden.

### Orden recomendado
Primero las bombillas y los enchufes (repiten la señal Zigbee), después los sensores de pila.

### Añadir una bombilla
1. Enrosca la bombilla y enciende el interruptor de la pared.
2. En Home Assistant: Ajustes → Dispositivos y servicios → Zigbee Home Automation → Añadir dispositivo.
3. Una bombilla nueva aparece sola en unos segundos.
4. Si no aparece, o si antes la usaste con un puente Hue: restablécela de fábrica con la app Philips Hue
   (Bluetooth) o con un mando Hue Dimmer (mantén pulsados I y O a 10 cm de la bombilla unos 10 segundos).
5. Ponle un nombre claro, por ejemplo "Luz salón aviso".
Recuerda: tiene que ser de colores (RGB).

### Añadir un sensor
1. En Home Assistant: Añadir dispositivo → Zigbee.
2. Mantén pulsado el botón del sensor unos 5 segundos, hasta que parpadee su luz.
3. Los sensores Aqara se duermen rápido: pulsa su botón una vez cada pocos segundos hasta que termine de añadirse.
4. Ponle un nombre claro, por ejemplo "Puerta entrada".
Hazlo cerca de la antena y después colócalo en su sitio.

### Comprueba que todo responde
- Enciende y apaga la luz desde el móvil.
- Cambia el color de la luz.
- Abre la puerta o moja el sensor de agua y mira si cambia en la pantalla.
Si todo funciona, ya puedes activar los avisos.

### Problemas comunes
- "No aparece el sensor": vuelve a mantener el botón hasta que parpadee y acércate a la antena.
- "La luz no cambia de color": comprueba que es RGB.
- "Va lento": espera unos minutos; la red Zigbee se ajusta sola el primer día.
- "Un sensor Aqara se desconecta": no apagues nunca las bombillas desde la pared (repiten la señal) y vuelve a
  añadir el sensor cerca de su sitio definitivo.

Navegación: ← Instalación · Siguiente: Avisos →

---

## 5. Activar los avisos (chapter5.html)

Entradilla: Cada aviso es una "receta" (blueprint) lista para usar. No hay que programar.

### Qué es un blueprint
Una receta ya preparada. La importas en tu Home Assistant con un clic, eliges tus sensores y tus luces, y listo.

### Cómo importar un aviso
1. Pulsa el botón "Importar" del aviso: abre tu Home Assistant (la primera vez te pide su dirección).
2. Pulsa "Vista previa" y después "Importar blueprint".
Sin el botón: Ajustes → Automatizaciones y escenas → Blueprints → Importar blueprint, y pega el enlace.

### Crear el aviso
1. Ajustes → Automatizaciones y escenas → Blueprints, y pulsa el blueprint.
2. Elige el sensor, las luces de aviso y, si quieres, los móviles.
3. Guarda. El aviso funciona desde ese momento.

### Avisos en el móvil (opcional)
Instala la app Home Assistant (Android o iPhone) y entra con tu usuario. En cada aviso elige tu móvil.
Dentro de casa llegan por la wifi, sin internet:
- iPhone: en la app, Ajustes → Servidores → tu casa → indica el nombre de tu wifi de casa.
- Android: activa la "Conexión persistente" en la app.
Fuera de casa necesitas internet (no hace falta pagar nada).

### Después del aviso
Las luces vuelven solas como estaban: si estaban apagadas, se apagan; si estaban encendidas, recuperan su color.

### Los 7 avisos
- Puerta abierta — Rojo. Si la puerta lleva abierta más de 5 minutos: luces rojas parpadeando 30 s y aviso al
  móvil; se repite cada 5 minutos mientras siga abierta. Necesita: sensor de puerta (Aqara). Archivo: open_door.yaml
- Timbre — Amarillo. Cuando alguien pulsa el timbre: parpadeo amarillo 30 s y aviso. Necesita: botón Aqara (hace
  de timbre). Archivo: doorbell.yaml
- Telefonillo — Blanco. Cuando suena el telefonillo: parpadeo blanco 30 s y aviso. Necesita: sensor de vibración
  Aqara pegado al telefonillo. Archivo: intercom.yaml
- Fuga de agua — Azul. Si hay agua en el suelo: parpadeo azul y aviso urgente al móvil; se repite mientras haya
  agua. Necesita: sensor de inundación Aqara. Archivo: water_leak.yaml
- Lavadora — Verde. Detecta por el consumo cuándo empieza y cuándo termina: luz verde fija 5 min y aviso.
  Necesita: enchufe NOUS A1Z. Archivo: washing_machine.yaml
- Lavavajillas — Verde. Igual que la lavadora. Necesita: enchufe NOUS A1Z. Archivo: dishwasher.yaml
- Bebé — Violeta. Movimiento en la cuna: parpadeo violeta 30 s de día y 60 s de noche (20:00–09:00), con menos
  brillo de noche. Las horas y el brillo se pueden cambiar. Necesita: sensor de movimiento Aqara P1 junto a la cuna. Archivo: crying_baby.yaml
  Nota: hoy no hay sensores de sonido Zigbee fiables en España; un sensor de movimiento junto a la cuna es estable
  y local. Si aparece un buen sensor de sonido, se podrá cambiar sin tocar el resto.

Nota enchufes: lavadoras y lavavajillas consumen mucho al calentar el agua (más de 2000 W). Usa un enchufe con
medición de consumo preparado para 16 A, como el NOUS A1Z, y no lo conectes a una regleta ni a un alargador.

Siguiente (opcional): Copias de seguridad →

---

## Copias de seguridad (backups.html)

Entradilla: Para no empezar de cero si el cerebro se estropea. Se prepara una vez, en 10 minutos.

### Para qué sirve
Si el Home Assistant Green se estropea, o lo cambias por otro, recuperas todo (sensores, luces y avisos) en
unos minutos en lugar de configurarlo desde cero.
Home Assistant ya hace copias automáticas, pero las guarda dentro del propio aparato: si el aparato se rompe, se
pierden con él. Por eso hay que guardar una copia fuera.

### Opción A: memoria USB (recomendada, sin internet)
Compra: una memoria USB pequeña de 32 o 64 GB (unos 10 €).
1. Conecta la memoria USB a tu ordenador y comprueba que está formateada (FAT32 o exFAT, como vienen de fábrica).
   Home Assistant no la formatea.
2. Conéctala a un puerto USB libre del Home Assistant Green.
3. Ve a Ajustes → Sistema → Almacenamiento → Añadir almacenamiento.
4. Tipo: disco local. Elige la memoria. Uso: copias de seguridad. Pulsa Conectar.
5. Ve a Ajustes → Sistema → Copias de seguridad → Copia automática → Configurar.
6. Elige la configuración recomendada (una copia al día, guarda las 3 últimas) y, en Ubicaciones, activa la memoria USB.
7. Pulsa "Crear copia de seguridad" una vez para probar. Si termina sin errores, ya funciona.

### Muy importante: la clave de cifrado
Las copias van cifradas. Sin su clave no se pueden recuperar.
1. En Ajustes → Sistema → Copias de seguridad, busca "Clave de cifrado".
2. Pulsa "Descargar kit de emergencia".
3. Imprímelo o guárdalo en un sitio seguro, fuera del Home Assistant (junto a tu usuario y contraseña).

### Opción B: en la nube (opcional, con internet)
- Home Assistant Link (de pago, ver "Acceso desde fuera"): la forma más fácil; guarda una copia fuera de casa
  automáticamente.
- Google Drive (gratis): Home Assistant tiene una integración oficial, pero pide crear credenciales en Google Cloud;
  solo para quien se maneje con ordenadores. Guía oficial: https://www.home-assistant.io/integrations/google_drive
Puedes usar la memoria USB y la nube a la vez.

### Recuperar la casa en un aparato nuevo
1. Copia el archivo de la copia más reciente de la memoria USB a tu ordenador.
2. Conecta el Home Assistant Green nuevo (capítulo 3, pasos 1 y 2) y abre homeassistant.local:8123.
3. En la pantalla de bienvenida pulsa "Subir copia de seguridad" y elige el archivo.
4. Escribe la clave de cifrado del kit de emergencia.
5. Espera a que termine y entra con tu usuario de siempre.
Para recuperar hace falta conexión a internet durante el proceso.

Siguiente (opcional): Acceso desde fuera →

---

## Acceso desde fuera de casa (nabu.html)

Título: Home Assistant Link (antes Nabu Casa / Home Assistant Cloud) — opcional
Entradilla: Un servicio de pago para usar tu casa cuando no estás en ella.

### Primero, lo importante
Todo lo de esta guía funciona sin internet y sin pagar nada. Las luces de aviso y la seguridad dentro de casa
no lo necesitan nunca. Y los avisos en el móvil también llegan fuera de casa sin pagar, solo con internet.

### Qué añade
- Abrir tu Home Assistant desde cualquier sitio, de forma segura, sin configurar el router.
- Copias de seguridad fuera de casa, automáticas.
- Control por voz con Alexa o Google Home.
- Ayuda a financiar el proyecto Home Assistant.

### Cuánto cuesta
7,50 € al mes o 75 € al año (más IVA), con 31 días de prueba gratis sin tarjeta. (Precios de diciembre 2026.)
Se activa en Ajustes → Home Assistant Link.

### ¿Lo necesito?
- Para las luces de aviso: no.
- Para la seguridad dentro de casa: no.
- Para recibir avisos en el móvil: no.
- Para ver y controlar la casa desde fuera, o para copias en la nube sin complicaciones: sí.

Siguiente: Código de colores →

---

## Código de colores (colors.html)

Título: Código de colores — guía rápida para imprimir y pegar en la nevera.
Botón: Imprimir (window.print, hoja A4 limpia).
- Rojo — Peligro: puerta abierta.
- Azul — Agua: fuga de agua, inundación.
- Verde — Tarea terminada: lavadora, lavavajillas.
- Violeta — Bebé: movimiento en la cuna.
- Amarillo — Timbre.
- Blanco — Telefonillo.
- Humo: detector aparte con luz estroboscópica y vibrador.
