import { USUARIOS_INICIALES, RESERVAS_INICIALES } from '../constants/restauranteConfig';

const API_URL = 'http://172.29.25.33:5000';

export const inicializarDatos = async () => {
  try {
    const [resUsuarios, resReservas] = await Promise.all([
      fetch(`${API_URL}/api/usuarios`),
      fetch(`${API_URL}/api/reservas`),
    ]);

    if (!resUsuarios.ok || !resReservas.ok) {
      throw new Error('Error al consultar el backend Flask');
    }

    const usuarios = await resUsuarios.json();
    const reservas = await resReservas.json();
    return { usuarios, reservas };
  } catch (error) {
    console.error('Error al cargar datos del servidor:', error);
    return { usuarios: USUARIOS_INICIALES, reservas: RESERVAS_INICIALES };
  }
};

export const persistirUsuarios = async (listaUsuarios) => {
  try {
    const resActuales = await fetch(`${API_URL}/api/usuarios`);
    const actuales = resActuales.ok ? await resActuales.json() : [];
    const mapaActuales = new Map(actuales.map((u) => [u.correo, u]));

    for (const usuario of listaUsuarios) {
      const existente = mapaActuales.get(usuario.correo);
      if (!existente) {
        await fetch(`${API_URL}/api/registro`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(usuario),
        });
      } else if (
        existente.nombre !== usuario.nombre ||
        existente.telefono !== usuario.telefono ||
        existente.password !== usuario.password ||
        existente.rol !== usuario.rol
      ) {
        await fetch(`${API_URL}/api/usuarios/${encodeURIComponent(usuario.correo)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(usuario),
        });
      }
    }
  } catch (error) {
    console.error('Error guardando usuarios:', error);
  }
};

export const persistirReservas = async (listaReservas) => {
  try {
    const resActuales = await fetch(`${API_URL}/api/reservas`);
    const actuales = resActuales.ok ? await resActuales.json() : [];
    const mapaActuales = new Map(actuales.map((r) => [r.codigo, r]));

    for (const reserva of listaReservas) {
      const existente = mapaActuales.get(reserva.codigo);
      if (!existente) {
        await fetch(`${API_URL}/api/reservas`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reserva),
        });
      } else if (
        existente.clienteCorreo !== reserva.clienteCorreo ||
        existente.clienteNombre !== reserva.clienteNombre ||
        existente.clienteTelefono !== reserva.clienteTelefono ||
        existente.fecha !== reserva.fecha ||
        existente.hora !== reserva.hora ||
        existente.personas !== reserva.personas ||
        existente.comentarios !== reserva.comentarios ||
        existente.estado !== reserva.estado ||
        existente.mensajeNotificacion !== reserva.mensajeNotificacion
      ) {
        await fetch(`${API_URL}/api/reservas/${encodeURIComponent(reserva.codigo)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reserva),
        });
      }
    }
  } catch (error) {
    console.error('Error guardando reservas:', error);
  }
};
