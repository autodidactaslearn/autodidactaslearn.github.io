# Conectar el concurso (unos 10 minutos, gratis)

La web es estática. Los datos y videos llegan a la cuenta de Google del proyecto: una hoja de cálculo y una carpeta privada de Drive.

1. Con la cuenta de Google de Autodidactas, abre https://script.google.com y crea un proyecto.
2. Pega el contenido de `Code.gs`.
3. En Configuración del proyecto, activa "Mostrar el archivo de manifiesto appsscript.json" y pega el `appsscript.json` de esta carpeta.
4. Elige la función `configurar`, pulsa Ejecutar y acepta los permisos. El registro muestra el enlace de la hoja.
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier persona.
6. Copia la dirección que termina en `/exec` y pégala en `js/config.js`, en `ENVIO_URL`.

## Límites contra robots

En 24 horas se aceptan como máximo 150 inscripciones, 12 videos por niño y 2 GB de videos en total. Además, siempre se deja 1 GB libre en Drive. Al llegar a un límite, el celular guarda el video y lo vuelve a intentar. Los números están al inicio de `Code.gs`.

Para detener todo de inmediato: Configuración del proyecto > Propiedades de la secuencia de comandos > agrega `PAUSA` con el valor `si`. Para reabrir, borra la propiedad.

Si cambias `Code.gs`: guarda y entra a Implementar > Administrar implementaciones > lápiz > Versión: Nueva versión > Implementar. Así la dirección `/exec` no cambia.

## Uso diario

- Hoja **Logros**: abre el video desde su enlace y elige oro, plata o bronce. El niño verá su medalla y podrá descargar su diploma.
- Hoja **Participantes**: revisa la foto (columna oculta) y escribe `si` en la última columna para que aparezca en el mural. Sin ese `si`, no se publica.
- Hoja **Donaciones** (se crea sola con la primera): cada fila es una persona o institución que quiere ayudar. Escríbele a su correo con los datos del depósito y cambia `por responder` por `respondido`.
- Para retirar a alguien: borra su fila en ambas hojas y su video en Drive.

La cuenta gratuita de Google trae 15 GB. Un video de 3 minutos grabado desde la web pesa unos 14 MB; uno de la cámara puede pesar 200 MB o más.
