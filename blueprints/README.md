# 🏠 Casa Sordos — Blueprints de Alertas Visuales para Home Assistant

Plantillas (blueprints) oficiales de **[casasordo.es](https://casasordo.es)** para **Home Assistant**, pensadas para personas sordas o con pérdida auditiva y configurables al 100 % desde la interfaz visual, sin necesidad de conocimientos técnicos ni de editar código YAML.

Cada evento del hogar se convierte en una **alerta visual mediante luces de colores** (con restauración automática del estado previo de tus bombillas) y un **aviso en el móvil** (normal o crítico para saltar el modo silencio / No molestar).

---

## 📋 Los 7 blueprints incluidos

Haz clic en el botón **Importar** del blueprint que quieras añadir a tu Home Assistant:

| Aviso | Color y patrón | Dispositivo necesario | Archivo | Importar |
|-------|----------------|-----------------------|---------|----------|
| 🚨 **Puerta abierta** | 🔴 Rojo (`[255, 0, 0]`) — parpadeo 30 s (repetible) | Sensor de contacto / apertura (`binary_sensor`) | [`open_door.yaml`](open_door.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fopen_door.yaml) |
| 💧 **Fuga de agua** | 🔵 Azul (`[0, 80, 255]`) — parpadeo en bloques hasta secarse | Sensor de fuga de agua (p. ej. Aqara SJCGQ11LM) | [`water_leak.yaml`](water_leak.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fwater_leak.yaml) |
| 🔔 **Timbre** | 🟡 Amarillo (`[255, 190, 0]`) — parpadeo 30 s | Botón Zigbee Aqara WXKG11LM (ZHA) o entidad de timbre | [`doorbell.yaml`](doorbell.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fdoorbell.yaml) |
| 📞 **Telefonillo** | ⚪ Blanco frío (`6500 K`) — parpadeo 30 s | Sensor de vibración Aqara DJT11LM (ZHA) o `binary_sensor` | [`intercom.yaml`](intercom.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fintercom.yaml) |
| 👕 **Lavadora** | 🟢 Verde (`[0, 255, 0]`) — luz fija 5 min | Enchufe inteligente con medición en W (p. ej. NOUS A1Z) | [`washing_machine.yaml`](washing_machine.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fwashing_machine.yaml) |
| 🍽️ **Lavavajillas** | 🟢 Verde (`[0, 255, 0]`) — luz fija 5 min | Enchufe inteligente con medición en W (p. ej. NOUS A1Z) | [`dishwasher.yaml`](dishwasher.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fdishwasher.yaml) |
| 👶 **Bebé (movimiento en la cuna)** | 🟣 Violeta (`[150, 0, 255]`) — parpadeo 30 s día / 60 s noche | Sensor de movimiento/presencia (p. ej. Aqara P1 RTCGQ14LM) | [`crying_baby.yaml`](crying_baby.yaml) | [![Importar blueprint](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2FFranz-89%2Fcasa-sordos%2Fblob%2Fmain%2Fblueprints%2Fcrying_baby.yaml) |

---

## 🎯 Código de colores Casa Sordos

Todos los colores, brillos y duraciones vienen preconfigurados según la guía de **[casasordo.es](https://casasordo.es)**, pero puedes ajustarlos desde los desplegables de cada automatización:

| Color | Significado | Comportamiento por defecto |
|-------|-------------|----------------------------|
| 🔴 **Rojo** `[255, 0, 0]` | Puerta o ventana abierta | Parpadeo 30 s tras 5 min abierta; se repite cada 5 min hasta cerrar |
| 🔵 **Azul** `[0, 80, 255]` | Fuga de agua | Parpadeo 30 s en bloques cada 2 min hasta que se seca (aviso crítico activado) |
| 🟡 **Amarillo** `[255, 190, 0]` | Timbre | Parpadeo 30 s inmediato |
| ⚪ **Blanco frío** `6500 K` | Telefonillo | Parpadeo 30 s inmediato (se distingue claramente del timbre amarillo) |
| 🟢 **Verde** `[0, 255, 0]` | Lavadora / Lavavajillas terminado | Luz fija 5 min al finalizar el ciclo |
| 🟣 **Violeta** `[150, 0, 255]` | Bebé (movimiento en la cuna) | Parpadeo 30 s al 100 % de día (09:00–20:00) y 60 s al 60 % de noche (20:00–09:00) |

---

## 📦 Requisitos previos

1. **Home Assistant 2024.10.0 o superior.**
2. **Coordinador Zigbee con ZHA:** compatible con **SLZB-06P10U** o cualquier otro coordinador Zigbee configurado con **ZHA** (o sensores compatibles en Home Assistant).
3. **Bombillas inteligentes RGB:** compatibles con Home Assistant (se recomiendan bombillas **RGB + blanco regulable / RGB+CCT** para reproducir tanto los colores como los 6500 K del telefonillo).
4. **App oficial de Home Assistant en el móvil** (`mobile_app`): necesaria si quieres recibir notificaciones (con soporte para avisos de alta prioridad o críticos que saltan el modo silencio / No molestar).

Más información sobre el proyecto, guías paso a paso y dispositivos recomendados en **[casasordo.es](https://casasordo.es)**.

---

## 🚀 Cómo configurarlos en 3 pasos

Cada blueprint está organizado en tres secciones claras:

1. **Sensor:** elige el sensor o dispositivo que dispara la alerta y sus tiempos.
2. **Luces:** elige en **Luces de aviso** una o varias bombillas (y ajusta color, brillo o duración si lo necesitas).
3. **Avisos al móvil** *(sección plegada por defecto)*: selecciona los móviles que recibirán el aviso, activa **Aviso crítico** si quieres que salte el modo silencio/No molestar y personaliza el texto si lo deseas.

---

## 💡 Cómo se restauran las luces después de cada aviso

Antes de cambiar el color o hacer parpadear tus bombillas, cada blueprint guarda automáticamente una **instantánea temporal** (`scene.create`) del estado de todas las luces seleccionadas:

- Si una luz estaba **apagada**, al terminar el aviso vuelve a quedar **apagada**.
- Si una luz estaba **encendida**, al terminar el aviso recupera exactamente el **color y el brillo** que tenía antes.

---

## ⚙️ Consejos de ajuste (sin tocar código)

### Lavadora y lavavajillas
1. Pon un ciclo normal y abre en Home Assistant el **historial del sensor de potencia (W)** del enchufe inteligente.
2. Fíjate en dos datos de la gráfica:
   - **Consumo en reposo vs en marcha:** ajusta **Potencia de inicio (W)** por encima del consumo en reposo (por defecto `12 W` / `20 s` en lavadora y `25 W` / `30 s` en lavavajillas).
   - **Pausas durante el lavado o secado:** ajusta **Potencia de fin (W)** y **Tiempo de fin (minutos)** para cubrir esas pausas sin falsos avisos (por defecto `< 4 W` durante `4 min` en lavadora y `< 6 W` durante `12 min` en lavavajillas).
3. El **Tiempo máximo del ciclo** (por defecto `6 h` en lavadora y `5 h` en lavavajillas) evita que la espera quede colgada indefinidamente si ocurre un corte.

### Timbre (Aqara WXKG11LM en ZHA)
- En ZHA, el botón Aqara WXKG11LM **no crea una entidad** que cambie de estado al pulsar: las pulsaciones llegan únicamente como eventos `zha_event`.
- Selecciona el dispositivo en el campo **Botón Zigbee (ZHA, opcional)**; el blueprint reacciona a cualquier pulsación (simple, doble, larga…) e ignora los eventos de soltar (`release`).
- Si usas otro timbre que sí tenga entidad (`binary_sensor`, `event`, `button` o `input_button`), selecciónala en **Entidades del timbre (opcional)**.

### Telefonillo (Aqara DJT11LM en ZHA)
- Pega el sensor en la parte del auricular que más vibre al sonar el telefonillo.
- En ZHA, la entidad `binary_sensor` del Aqara DJT11LM puede resultar inestable, por lo que se recomienda seleccionarlo en **Sensor de vibración Zigbee (ZHA, opcional)**.
- Por defecto responde al comando `vibration` (puedes añadir `tilt` o `drop`, o vaciar la lista para aceptar cualquier comando de movimiento). Puedes ajustar la sensibilidad desde la configuración del dispositivo en ZHA. Ten en cuenta que el sensor tiene una pausa interna de unos 60 segundos entre detecciones continuas de vibración.

### Bebé (movimiento en la cuna)
- Este blueprint detecta **movimiento** cerca de la cuna con un sensor PIR/presencia (no detecta llanto ni sonido).
- Muchos sensores PIR Zigbee (incluido el Aqara P1 en ZHA) reportan de forma instantánea y no siempre permiten cambiar su intervalo de detección en ZHA; por eso el parámetro **Segundos en movimiento antes de avisar** viene en `0` por defecto.
- Usa **No repetir durante (minutos)** (por defecto `2`) para evitar que las luces parpadeen sin parar si el bebé se mueve de forma continua.

---

## 🔧 Solución de problemas

### Las notificaciones no llegan al móvil
- Comprueba que tienes instalada la app oficial de **Home Assistant** y la sesión iniciada en el móvil.
- El blueprint calcula la acción de envío a partir del nombre del dispositivo (`notify.mobile_app_<nombre>`). Si renombraste el móvil en Home Assistant después de vincularlo, puede que el nombre de la acción no coincida: revisa el nombre del dispositivo en **Ajustes → Dispositivos y servicios → Mobile App** o prueba el servicio `notify.mobile_app_...` en **Herramientas para desarrolladores → Acciones**.
- Si activaste **Aviso crítico** en iOS, asegúrate de haber concedido el permiso de *Notificaciones críticas* a la app de Home Assistant en los ajustes de iOS. En Android, revisa que el canal `alarm_stream` / `casa_sordos_avisos` tenga permisos de notificación y vibración.

### Una luz no parpadea o no vuelve a su estado anterior
- Verifica en **Herramientas para desarrolladores → Estados** que todas las bombillas seleccionadas están disponibles (`on` u `off`, no `unavailable`).
- Las bombillas que solo tienen blanco fijo (sin color ni temperatura de color) no pueden mostrar colores; si el fallo ocurre solo en una bombilla, el blueprint seguirá ejecutándose con las demás gracias a la tolerancia a errores.

### El timbre o el telefonillo no disparan la automatización
- Ve a **Herramientas para desarrolladores → Eventos**, escribe `zha_event` y pulsa **Empezar a escuchar**. Pulsa el botón o golpea suavemente el telefonillo para confirmar que el evento llega y qué `command` emite.
- Si es un Aqara DJT11LM y emite otro comando distinto a `vibration`, añádelo en **Comandos que activan el aviso** o deja ese campo vacío.

---

## 🌐 Más información

Guías completas de instalación, sensores recomendados y ayuda para personas sordas en **[casasordo.es](https://casasordo.es)**.
