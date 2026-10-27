import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles as globalStyles, obtenerColorEstado } from '../styles/globalStyles';
import { tarjetaStyles } from '../styles/tarjetaStyles';

export default function TarjetaReserva({
  reserva,
  modoAdmin = false,
  onModificarCliente,
  onCancelarCliente,
  onCambiarEstadoAdmin,
}) {
  const esActiva = reserva.estado === 'Pendiente' || reserva.estado === 'Confirmada';

  return (
    <View style={globalStyles.tarjeta}>
      {/* Encabezado: Código/Hora y Estado */}
      <View style={globalStyles.filaEntre}>
        <Text style={tarjetaStyles.tituloTarjeta}>
          {modoAdmin ? `${reserva.hora} h  •  ${reserva.codigo}` : reserva.codigo}
        </Text>
        <View
          style={[
            globalStyles.badgeEstado,
            { backgroundColor: obtenerColorEstado(reserva.estado) },
          ]}
        >
          <Text style={globalStyles.textoBadge}>{reserva.estado}</Text>
        </View>
      </View>

      {/* Datos del cliente (visibles en modo Administrador) */}
      {modoAdmin && (
        <Text style={tarjetaStyles.nombreCliente}>
          Cliente: {reserva.clienteNombre} ({reserva.personas} pers.)  •  Tel: {reserva.clienteTelefono}
        </Text>
      )}

      {/* Fecha y Comensales */}
      <Text style={globalStyles.detalleReserva}>
        Fecha: <Text style={globalStyles.negrita}>{reserva.fecha}</Text>  |  Hora:{' '}
        <Text style={globalStyles.negrita}>{reserva.hora}</Text>  |  Mesa:{' '}
        <Text style={globalStyles.negrita}>{reserva.personas} personas</Text>
      </Text>

      {/* Bloque de Peticiones Especiales / Alergias */}
      {reserva.comentarios ? (
        <View style={tarjetaStyles.cajaNotas}>
          <Text style={tarjetaStyles.tituloNotas}>
            Peticiones especiales / Alergias / Ubicación:
          </Text>
          <Text style={tarjetaStyles.textoNotas}>"{reserva.comentarios}"</Text>
        </View>
      ) : null}

      {/* Botones de Acción para el Cliente */}
      {!modoAdmin && esActiva && (
        <View style={tarjetaStyles.filaBotones}>
          <TouchableOpacity
            style={tarjetaStyles.botonAccionModificar}
            onPress={() => onModificarCliente(reserva)}
          >
            <Text style={tarjetaStyles.textoBoton}>Modificar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={tarjetaStyles.botonAccionCancelar}
            onPress={() => onCancelarCliente(reserva.codigo)}
          >
            <Text style={tarjetaStyles.textoBoton}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Botones de Gestión de Estado para el Administrador */}
      {modoAdmin && (
        <View style={tarjetaStyles.filaBotonesAdmin}>
          <TouchableOpacity
            style={[tarjetaStyles.botonAdmin, tarjetaStyles.botonAprobar]}
            onPress={() => onCambiarEstadoAdmin(reserva.codigo, 'Confirmada')}
          >
            <Text style={tarjetaStyles.textoBoton}>Aprobar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[tarjetaStyles.botonAdmin, tarjetaStyles.botonCompletada]}
            onPress={() => onCambiarEstadoAdmin(reserva.codigo, 'Completada')}
          >
            <Text style={tarjetaStyles.textoBoton}>Completada</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[tarjetaStyles.botonAdmin, tarjetaStyles.botonNoShow]}
            onPress={() => onCambiarEstadoAdmin(reserva.codigo, 'No Show')}
          >
            <Text style={tarjetaStyles.textoBoton}>No Show</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[tarjetaStyles.botonAdmin, tarjetaStyles.botonRechazar]}
            onPress={() => onCambiarEstadoAdmin(reserva.codigo, 'Cancelada')}
          >
            <Text style={tarjetaStyles.textoBoton}>Rechazar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

