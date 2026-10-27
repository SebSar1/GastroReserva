# Manual Completo del Proyecto — GastroReserva

Este documento explica desde cero cómo funciona **GastroReserva**, cómo está estructurada su arquitectura de archivos, qué hace cada bloque de código y cómo operan los flujos de usuario (Cliente y Administrador).

---

## 1. Descripción General del Proyecto

**GastroReserva** es una aplicación móvil multiplataforma desarrollada con **React Native** y **Expo (SDK 58)** para gestionar de manera integral las reservas de mesas de un restaurante.

La aplicación permite operar con dos roles principales dentro del mismo sistema:

1. **Rol Cliente**:
   - Registrarse e iniciar sesión.
   - Consultar disponibilidad por fecha (próximos 7 días) y por turno horario, respetando los días de descanso del local y el cupo máximo de mesas por hora.
   - Crear nuevas reservas indicando cantidad de personas y peticiones especiales (alergias, ubicación de mesa, celebraciones).
   - Recibir avisos internos cuando el restaurante confirma o actualiza el estado de una reserva.
   - Consultar el historial separado en reservas próximas y pasadas/canceladas, pudiendo modificar o cancelar reservas activas.
   - Actualizar sus datos de contacto en su perfil.

2. **Rol Administrador (Gerente / Host)**:
   - Visualizar el panel operativo por fecha con métricas en tiempo real (reservas confirmadas, pendientes y total de comensales).
   - Monitorear la ocupación de mesas por cada turno horario.
   - Filtrar las reservas por estado (`Todos`, `Pendiente`, `Confirmada`, `Completada`, `No Show`, `Cancelada`) y cambiar el estado de cualquier reserva con un toque (lo cual notifica automáticamente al cliente).
   - Registrar reservas manuales en recepción o por teléfono (*walk-ins*).
   - Consultar el directorio de clientes registrados junto con su conteo histórico de reservas.

---

## 2. Estructura de Carpetas y Archivos

El proyecto sigue una arquitectura modular sencilla y ordenada, separando **pantallas**, **componentes reutilizables**, **configuración/constantes**, **servicios de persistencia** y **hojas de estilos**:

```text
GastroReserva/
├── App.js                           # Componente raíz: estado global, sesión y navegación por rol
├── index.js                         # Punto de entrada de Expo que registra el componente App
├── app.json                         # Configuración del proyecto Expo (nombre, íconos, orientación)
├── package.json                     # Dependencias y scripts de ejecución del proyecto
├── MANUAL_PROYECTO.md               # Este manual explicativo detallado
└── src/
    ├── components/
    │   └── TarjetaReserva.js        # Componente reutilizable para mostrar una reserva (Cliente y Admin)
    ├── constants/
    │   └── restauranteConfig.js     # Reglas de negocio, horarios, calendario de 7 días y datos semilla
    ├── screens/
    │   ├── AuthScreen.js            # Pantalla de Login, Registro de clientes y accesos rápidos de prueba
    │   ├── ClienteScreen.js         # Portal del Cliente (Nueva Reserva, Historial, Perfil y Avisos)
    │   └── AdminScreen.js           # Panel del Administrador (Agenda, Registro Manual, Clientes)
    ├── services/
    │   └── storageService.js        # Persistencia local con AsyncStorage para usuarios y reservas
    └── styles/
        ├── globalStyles.js          # Estilos compartidos en toda la app y función de colores por estado
        ├── authStyles.js            # Estilos exclusivos de AuthScreen.js
        ├── clienteStyles.js         # Estilos exclusivos de ClienteScreen.js
        ├── adminStyles.js           # Estilos exclusivos de AdminScreen.js
        └── tarjetaStyles.js         # Estilos exclusivos de TarjetaReserva.js
```

---

## 3. Explicación Detallada Archivo por Archivo

### 3.1. Archivos Raíz de Configuración y Entrada

#### `index.js`
Es el punto de arranque técnico de la aplicación. Importa `registerRootComponent` desde `expo` y registra el componente `App` (`App.js`) como componente principal tanto para Expo Go como para compilaciones nativas.

#### `app.json`
Define los metadatos de la aplicación para Expo:
- Nombre y `slug`: `"GastroReserva"`
- Orientación bloqueada en vertical (`"portrait"`)
- Rutas a los recursos gráficos en `assets/` (ícono principal, ícono adaptativo de Android y `favicon` web).

#### `package.json`
Contiene las dependencias del proyecto alineadas con **Expo SDK 58**:
- `expo` (`~58.0.19`) y `expo-status-bar` (`~58.0.3`)
- `react` (`19.3.0`) y `react-native` (`0.88.0`)
- `@react-native-async-storage/async-storage` (`2.2.0`): librería oficial para almacenar datos en el dispositivo de forma persistente.

---

### 3.2. `App.js` (Controlador Principal y Estado Global)

`App.js` actúa como el coordinador central de la aplicación:

1. **Estados Globales (`useState`)**:
   - `usuarioActivo`: almacena el objeto del usuario que ha iniciado sesión (`null` si nadie ha ingresado).
   - `usuarios`: lista completa de clientes registrados.
   - `reservas`: lista completa de reservas del restaurante.

2. **Carga Inicial (`useEffect`)**:
   - Al abrir la aplicación, invoca `inicializarDatos()` de `storageService.js` para recuperar los usuarios y reservas guardados en `AsyncStorage` (o cargar los datos iniciales de prueba si es la primera vez que se abre la app).

3. **Funciones Manejadoras**:
   - `manejarGuardarReservas(nuevaLista)`: actualiza el estado `reservas` en memoria y lo guarda en `AsyncStorage` mediante `persistirReservas()`.
   - `manejarRegistrarUsuario(nuevoUsuario)`: agrega un nuevo cliente a la lista de usuarios, lo persiste en `AsyncStorage`, inicia su sesión automáticamente y muestra una alerta de bienvenida.
   - `manejarActualizarPerfil(nuevoNombre, nuevoTelefono)`: valida que los campos no estén vacíos y actualiza los datos del usuario activo tanto en memoria como en `AsyncStorage`.

4. **Enrutamiento Condicional por Rol**:
   - Si `usuarioActivo` es `null` -> muestra `<AuthScreen />`.
   - Si `usuarioActivo.rol === 'admin'` -> muestra `<AdminScreen />`.
   - Si `usuarioActivo.rol === 'cliente'` -> muestra `<ClienteScreen />`.

---

### 3.3. `src/constants/restauranteConfig.js` (Reglas de Negocio y Datos Iniciales)

Centraliza todas las constantes operativas del restaurante para que sean fáciles de ajustar:

- **`HORARIOS_OPERATIVOS`**: arreglo con los turnos disponibles para reservar (`['12:30', '13:30', '14:30', '19:00', '20:00', '21:00']`).
- **`CAPACIDAD_MAXIMA_POR_HORA`**: define el límite máximo de mesas permitidas por cada turno horario (`3` mesas por turno).
- **`obtenerCalendarioDias()`**: función dinámica que genera un arreglo con los próximos 7 días a partir de la fecha actual del dispositivo:
  - Calcula la fecha en formato ISO (`YYYY-MM-DD`).
  - Genera una etiqueta legible (`Hoy (DD/MM)` para el día actual o `Lun DD/MM`, `Mar DD/MM`, etc. para los días siguientes).
  - Aplica la regla de negocio donde el quinto día (`i === 4`) el restaurante figura como `cerrado: true` por descanso semanal.
- **`CALENDARIO_DIAS` y `HOY_ISO`**: exportan la lista de los 7 días calculados y la fecha ISO del día actual.
- **`USUARIOS_INICIALES` y `RESERVAS_INICIALES`**: datos de demostración precargados (clientes *Carlos Mendoza* y *Laura Gómez*, con las reservas `RES-1001` y `RES-1002`) para probar el sistema inmediatamente.

---

### 3.4. `src/services/storageService.js` (Persistencia Local con AsyncStorage)

Gestiona la lectura y escritura en el almacenamiento interno del teléfono usando dos claves:
- `@gastro_usuarios_db`
- `@gastro_reservas_db`

Expone tres funciones asíncronas:
1. **`inicializarDatos()`**:
   - Lee ambas claves desde `AsyncStorage`.
   - Si existen datos previos, los convierte de texto JSON a arreglos de JavaScript con `JSON.parse()`.
   - Si alguna clave aún no existe (`null`), guarda en `AsyncStorage` los valores semilla (`USUARIOS_INICIALES` o `RESERVAS_INICIALES`) y los retorna.
   - Incluye un bloque `try / catch` para que, ante cualquier fallo de lectura, la aplicación continúe funcionando con los datos iniciales en memoria.
2. **`persistirUsuarios(listaUsuarios)`**: convierte la lista actualizada de usuarios a JSON (`JSON.stringify`) y la guarda en `@gastro_usuarios_db`.
3. **`persistirReservas(listaReservas)`**: convierte la lista actualizada de reservas a JSON y la guarda en `@gastro_reservas_db`.

---

### 3.5. `src/components/TarjetaReserva.js` (Componente Reutilizable)

Representa visualmente una reserva individual y se adapta según la propiedad `modoAdmin`:

- **Información común (Cliente y Admin)**:
  - Encabezado con el código de reserva (y la hora destacada cuando está en modo Admin) junto a una insignia (*badge*) cuyo color de fondo depende del estado (`obtenerColorEstado(reserva.estado)`).
  - Línea de resumen con fecha, hora y cantidad de personas.
  - Caja destacada de notas si la reserva tiene comentarios (alergias, ubicación o peticiones especiales).
- **Modo Cliente (`modoAdmin = false`)**:
  - Si la reserva está activa (`Pendiente` o `Confirmada`), muestra los botones **Modificar** (que carga los datos en el formulario del cliente) y **Cancelar**.
- **Modo Administrador (`modoAdmin = true`)**:
  - Muestra el nombre completo y teléfono del cliente.
  - Despliega cuatro botones de gestión rápida para cambiar el estado de la reserva: **Aprobar** (`Confirmada`), **Completada**, **No Show** y **Rechazar** (`Cancelada`).

---

### 3.6. `src/screens/AuthScreen.js` (Autenticación y Registro)

Es la pantalla de bienvenida e ingreso a la aplicación:

- **Alternancia Login / Registro**: controlada por el estado booleano `modoRegistro`.
- **`manejarLogin()`**:
  - Normaliza el correo (`trim().toLowerCase()`).
  - Verifica primero si corresponde a las credenciales del administrador (`admin@restaurante.com` / `admin123`).
  - Si no es admin, busca coincidencias en la lista de `usuarios` registrados. Si las credenciales son válidas, ejecuta `onLoginExitoso(cliente)`.
- **`manejarRegistro()`**:
  - Valida que nombre, correo, teléfono y contraseña estén completos.
  - Verifica que el correo no esté registrado previamente.
  - Crea un nuevo objeto usuario con `rol: 'cliente'` y un `id` único basado en `Date.now()`, invocando `onRegistrarUsuario(nuevoCliente)`.
- **Caja de Accesos Rápidos para Pruebas**:
  - Incluye dos botones (**Cargar Cliente** y **Cargar Admin**) que autocompletan las credenciales de prueba para facilitar la demostración de ambos roles sin escribir manualmente.

---

### 3.7. `src/screens/ClienteScreen.js` (Portal de Reservas para Clientes)

Organiza la experiencia del cliente en tres pestañas internas (`NUEVA`, `HISTORIAL`, `PERFIL`) más una barra de notificaciones:

1. **Banners de Notificación Interna**:
   - Filtra las reservas del usuario que tengan `mensajeNotificacion` no vacío y las muestra en la parte superior con un botón **OK** (`cerrarNotificacion`) para marcarlas como leídas.
2. **Pestaña 1 — Nueva Reserva / Modificar (`NUEVA`)**:
   - **Selector de Fecha**: carrusel horizontal con los 7 días de `CALENDARIO_DIAS`, diferenciando visualmente el día seleccionado y los días en que el restaurante está cerrado.
   - **Validación de Día Cerrado**: si el cliente elige un día de descanso, oculta los horarios y muestra un aviso indicando que el restaurante permanece cerrado.
   - **Grilla de Horarios con Control de Cupo**: calcula mediante `contarMesasOcupadas(fecha, hora)` cuántas reservas activas (`Pendiente` o `Confirmada`) existen en ese turno. Muestra cuántas mesas quedan disponibles (`X disp.`) o bloquea el botón (`LLENO`) si alcanzó `CAPACIDAD_MAXIMA_POR_HORA`.
   - **Contador de Personas**: botones `-` y `+` que permiten elegir entre 1 y 12 comensales.
   - **Comentarios y Envío (`procesarReserva`)**: genera un código único (`RES-XXXX`) al crear una reserva nueva o actualiza la reserva existente si `codigoEditando` está activo, guardando los cambios en `AsyncStorage`.
3. **Pestaña 2 — Historial (`HISTORIAL`)**:
   - Separa las reservas del cliente en **Reservas Próximas** (`Pendiente`, `Confirmada`) y **Reservas Pasadas / Canceladas** (`Completada`, `Cancelada`, `No Show`) usando el componente `<TarjetaReserva />`.
4. **Pestaña 3 — Perfil (`PERFIL`)**:
   - Permite al cliente actualizar su nombre y teléfono de contacto (manteniendo el correo electrónico como identificador fijo de solo lectura).

---

### 3.8. `src/screens/AdminScreen.js` (Panel de Administración del Restaurante)

Proporciona al gerente o *host* el control operativo del restaurante dividido en tres pestañas (`AGENDA`, `MANUAL`, `CLIENTES`):

1. **Pestaña 1 — Agenda Diaria (`AGENDA`)**:
   - **Selector de Fecha Operativa**: permite cambiar entre los 7 días del calendario.
   - **Tarjetas de Métricas**: calculan en tiempo real el total de reservas **Confirmadas**, **Pendientes** y el total de **Comensales** esperados en la fecha seleccionada.
   - **Ocupación por Turno**: muestra cada horario operativo con la relación `ocupadas/CAPACIDAD_MAXIMA_POR_HORA mesas`, resaltando en rojo los turnos que ya están llenos.
   - **Filtro por Estado**: permite filtrar la lista de reservas del día por estado (`Todos`, `Pendiente`, `Confirmada`, `Completada`, `No Show`, `Cancelada`) ordenadas cronológicamente por hora.
   - **Cambio de Estado (`cambiarEstadoReserva`)**: actualiza el estado de la reserva seleccionada y genera automáticamente un `mensajeNotificacion` para que el cliente reciba el aviso en su portal.
2. **Pestaña 2 — Registro Manual (`MANUAL`)**:
   - Permite registrar reservas presenciales o telefónicas ingresando nombre, teléfono, correo opcional, fecha, horario, número de personas y notas.
   - Verifica que el turno tenga cupo disponible y registra la reserva directamente con estado `Confirmada`.
3. **Pestaña 3 — Directorio de Clientes (`CLIENTES`)**:
   - Lista todos los clientes registrados en la plataforma mostrando su nombre, correo, teléfono y una insignia con la cantidad total de reservas que han realizado.

---

### 3.9. Carpeta `src/styles/` (Arquitectura de Estilos Centralizada)

Ninguna pantalla ni componente define estilos dentro de su propio archivo; todos los estilos están organizados dentro de `src/styles/`:

- **`src/styles/globalStyles.js`**:
  - Exporta la función `obtenerColorEstado(estado)`, que asigna un color semántico a cada estado (`#16a34a` verde para `Confirmada`, `#d97706` ámbar para `Pendiente`, `#dc2626` rojo para `Cancelada`, `#2563eb` azul para `Completada`, `#6b7280` gris para `No Show`).
  - Exporta `styles` con los elementos visuales transversales: contenedores principales, tarjetas blancas con bordes redondeados, inputs de formulario, botones primarios y secundarios, barra superior de navegación, barra de pestañas (*tabs*) y carrusel de fechas (*chips*).
- **`src/styles/authStyles.js`**:
  - Contiene los estilos de la cabecera de login, insignia de marca, contenedor de autenticación y la caja de botones de acceso rápido de demostración.
- **`src/styles/clienteStyles.js`**:
  - Contiene los estilos del banner de notificaciones, aviso de local cerrado, grilla de botones de horario, indicadores de cupo disponible/lleno y el selector numérico (`-` / `+`) de comensales.
- **`src/styles/adminStyles.js`**:
  - Contiene los estilos de las tarjetas de métricas del día, la grilla de ocupación por turno, los chips de filtro por estado y las tarjetas del directorio de clientes.
- **`src/styles/tarjetaStyles.js`**:
  - Contiene los estilos internos de cada tarjeta de reserva: encabezados, bloque resaltado para notas/alergias y las filas de botones de acción tanto para el cliente como para el administrador.

---

## 4. Credenciales de Prueba y Ejecución

### Cómo ejecutar el proyecto
```bash
# Iniciar el servidor de desarrollo de Expo
npx expo start
```

### Credenciales precargadas
- **Administrador / Host**:
  - Correo: `admin@restaurante.com`
  - Contraseña: `admin123`
- **Cliente de Prueba 1**:
  - Correo: `carlos@correo.com`
  - Contraseña: `123`
- **Cliente de Prueba 2**:
  - Correo: `laura@correo.com`
  - Contraseña: `123`

