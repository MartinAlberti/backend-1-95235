# Clase 05 corregida · Punto de partida de la clase 06


## Correcciones previas

- ServiceDAO devuelve datos o null; propaga errores; repository utiliza la dependencia y unifica `updateService`.
- ServiceService completa CRUD. BookingDAO, BookingRepository y BookingService completan capas faltantes; se retiran managers obsoletos.
- Controllers corrigen manager inexistente, GET pendiente, verificación de status y return de 404. 
- Middleware protege body, comprueba campos básicos y evita modificar identificadores; valida IDs numéricos. App expone aliases sin versión. Se corrige `.env.example` y puerto.
- Los archivos JSON originales se mantienen. No se cambia el modelo de persistencia ni se agrega el reto de estado hasta la clase 06.

El DAO devuelve documento/objeto, array o null; el service arma la respuesta de negocio y ante excepciones registra y relanza el mismo error; el controller responde HTTP. Un error inesperado nunca debe transformarse en un 200 o 404.

**Alcance:** FileSystem conserva sus limitaciones de concurrencia. Las pruebas HTTP con Express requieren instalar las dependencias; las pruebas de capas no.

## Validaciones de esta etapa

Se mantienen los middlewares originales con comprobaciones básicas: presencia de campos, PUT no vacío, campos permitidos, cuatro strings para las reservas (se usa trim) e IDs numéricos. La validación avanzada de tipos y formatos se trabajará con Zod en otra clase.
