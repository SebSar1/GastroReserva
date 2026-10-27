// Horarios operativos en los que se permiten reservas
export const HORARIOS_OPERATIVOS = ['12:30', '13:30', '14:30', '19:00', '20:00', '21:00'];

// Capacidad máxima de mesas/reservas permitidas por cada turno horario
export const CAPACIDAD_MAXIMA_POR_HORA = 3;

// Genera los próximos 7 días para el selector de calendario
export const obtenerCalendarioDias = () => {
  const dias = [];
  const nombresDias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  for (let i = 0; i < 7; i++) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + i);
    const yyyy = fecha.getFullYear();
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const dd = String(fecha.getDate()).padStart(2, '0');
    const fechaISO = `${yyyy}-${mm}-${dd}`;
    const etiqueta = i === 0 ? `Hoy (${dd}/${mm})` : `${nombresDias[fecha.getDay()]} ${dd}/${mm}`;

    // Regla de negocio: el 5to día el restaurante cierra por descanso
    const cerrado = i === 4;
    dias.push({ fechaISO, etiqueta, cerrado });
  }
  return dias;
};

export const CALENDARIO_DIAS = obtenerCalendarioDias();
export const HOY_ISO = CALENDARIO_DIAS[0].fechaISO;

// Datos iniciales para pruebas
export const USUARIOS_INICIALES = [
  {
    id: '1',
    nombre: 'Carlos Mendoza',
    correo: 'carlos@correo.com',
    telefono: '0991234567',
    password: '123',
    rol: 'cliente',
  },
  {
    id: '2',
    nombre: 'Laura Gómez',
    correo: 'laura@correo.com',
    telefono: '0987654321',
    password: '123',
    rol: 'cliente',
  },
];

export const RESERVAS_INICIALES = [
  {
    codigo: 'RES-1001',
    clienteCorreo: 'carlos@correo.com',
    clienteNombre: 'Carlos Mendoza',
    clienteTelefono: '0991234567',
    fecha: HOY_ISO,
    hora: '19:00',
    personas: 4,
    comentarios: 'Cumpleaños de mi esposa. Mesa cerca de la ventana. Alergia al maní.',
    estado: 'Confirmada',
    mensajeNotificacion:
      'Tu reserva RES-1001 para hoy a las 19:00 ha sido CONFIRMADA por el restaurante.',
  },
  {
    codigo: 'RES-1002',
    clienteCorreo: 'laura@correo.com',
    clienteNombre: 'Laura Gómez',
    clienteTelefono: '0987654321',
    fecha: HOY_ISO,
    hora: '13:30',
    personas: 2,
    comentarios: 'Almuerzo ejecutivo, requerimos mesa en zona tranquila.',
    estado: 'Pendiente',
    mensajeNotificacion: '',
  },
];
