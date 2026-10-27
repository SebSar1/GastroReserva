import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {
  CALENDARIO_DIAS,
  HOY_ISO,
  HORARIOS_OPERATIVOS,
  CAPACIDAD_MAXIMA_POR_HORA,
} from '../constants/restauranteConfig';
import { styles as globalStyles } from '../styles/globalStyles';
import { clienteStyles } from '../styles/clienteStyles';
import TarjetaReserva from '../components/TarjetaReserva';

export default function ClienteScreen({
  usuario,
  reservas,
  onGuardarReservas,
  onActualizarPerfil,
  onCerrarSesion,
}) {
  const [pestana, setPestana] = useState('NUEVA'); // 'NUEVA' | 'HISTORIAL' | 'PERFIL'

  // Estados del formulario de reserva
  const [fecha, setFecha] = useState(HOY_ISO);
  const [hora, setHora] = useState('');
  const [personas, setPersonas] = useState(2);
  const [comentarios, setComentarios] = useState('');
  const [codigoEditando, setCodigoEditando] = useState(null);

  // Estados de edición de perfil
  const [nombrePerfil, setNombrePerfil] = useState(usuario.nombre);
  const [telefonoPerfil, setTelefonoPerfil] = useState(usuario.telefono);

  // Filtrar reservas del cliente actual
  const misReservas = reservas.filter((r) => r.clienteCorreo === usuario.correo);
  const reservasProximas = misReservas.filter(
    (r) => r.estado === 'Pendiente' || r.estado === 'Confirmada'
  );
  const reservasPasadas = misReservas.filter(
    (r) => r.estado === 'Completada' || r.estado === 'Cancelada' || r.estado === 'No Show'
  );
  const notificaciones = misReservas.filter(
    (r) => r.mensajeNotificacion && r.mensajeNotificacion !== ''
  );

  // Lógica de Bloqueo de Disponibilidad por Horario
  const contarMesasOcupadas = (fechaConsulta, horaConsulta) => {
    return reservas.filter(
      (r) =>
        r.fecha === fechaConsulta &&
        r.hora === horaConsulta &&
        (r.estado === 'Pendiente' || r.estado === 'Confirmada') &&
        r.codigo !== codigoEditando
    ).length;
  };

  const procesarReserva = () => {
    const infoDia = CALENDARIO_DIAS.find((d) => d.fechaISO === fecha);
    if (infoDia && infoDia.cerrado) {
      Alert.alert('Restaurante Cerrado', 'No hay atención en la fecha seleccionada.');
      return;
    }
    if (!hora) {
      Alert.alert('Selecciona una Hora', 'Por favor elige un horario disponible.');
      return;
    }
    if (contarMesasOcupadas(fecha, hora) >= CAPACIDAD_MAXIMA_POR_HORA) {
      Alert.alert('Sin Disponibilidad', 'Este horario ya alcanzó el límite de mesas.');
      return;
    }

    if (codigoEditando) {
      const actualizadas = reservas.map((r) =>
        r.codigo === codigoEditando
          ? {
              ...r,
              fecha,
              hora,
              personas,
              comentarios: comentarios.trim(),
              estado: 'Pendiente',
              mensajeNotificacion: `Modificaste la reserva ${codigoEditando}. Pendiente de confirmación.`,
            }
          : r
      );
      onGuardarReservas(actualizadas);
      setCodigoEditando(null);
      Alert.alert('Reserva Actualizada', 'Los cambios han sido enviados al restaurante.');
    } else {
      const nuevoCodigo = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
      const nuevaReserva = {
        codigo: nuevoCodigo,
        clienteCorreo: usuario.correo,
        clienteNombre: usuario.nombre,
        clienteTelefono: usuario.telefono,
        fecha,
        hora,
        personas,
        comentarios: comentarios.trim(),
        estado: 'Pendiente',
        mensajeNotificacion: `Solicitud ${nuevoCodigo} recibida. Te notificaremos cuando el local la confirme.`,
      };
      onGuardarReservas([nuevaReserva, ...reservas]);
      Alert.alert('Reserva Solicitada', `Código asignado: ${nuevoCodigo}`);
    }
    setHora('');
    setPersonas(2);
    setComentarios('');
    setPestana('HISTORIAL');
  };

  const cargarParaModificar = (reserva) => {
    setCodigoEditando(reserva.codigo);
    setFecha(reserva.fecha);
    setHora(reserva.hora);
    setPersonas(reserva.personas);
    setComentarios(reserva.comentarios);
    setPestana('NUEVA');
  };

  const cancelarReserva = (codigo) => {
    const actualizadas = reservas.map((r) =>
      r.codigo === codigo ? { ...r, estado: 'Cancelada', mensajeNotificacion: '' } : r
    );
    onGuardarReservas(actualizadas);
    Alert.alert('Cancelada', `Tu reserva ${codigo} fue cancelada.`);
  };

  const cerrarNotificacion = (codigo) => {
    const actualizadas = reservas.map((r) =>
      r.codigo === codigo ? { ...r, mensajeNotificacion: '' } : r
    );
    onGuardarReservas(actualizadas);
  };

  const diaSeleccionadoObj = CALENDARIO_DIAS.find((d) => d.fechaISO === fecha);

  return (
    <View style={globalStyles.contenedorPrincipal}>
      {/* Cabecera */}
      <View style={globalStyles.barraSuperior}>
        <View>
          <Text style={globalStyles.saludoHeader}>Hola, {usuario.nombre}</Text>
          <Text style={globalStyles.subtituloHeader}>Portal de Reservas para Clientes</Text>
        </View>
        <TouchableOpacity style={globalStyles.botonSalir} onPress={onCerrarSesion}>
          <Text style={globalStyles.textoBotonSalir}>Salir</Text>
        </TouchableOpacity>
      </View>

      {/* Navegación por Pestañas */}
      <View style={globalStyles.barraTabs}>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'NUEVA' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('NUEVA')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'NUEVA' && globalStyles.textoTabActivo]}>
            {codigoEditando ? 'Modificar' : 'Nueva Reserva'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'HISTORIAL' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('HISTORIAL')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'HISTORIAL' && globalStyles.textoTabActivo]}>
            Historial ({misReservas.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'PERFIL' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('PERFIL')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'PERFIL' && globalStyles.textoTabActivo]}>
            Perfil
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={globalStyles.contenedorContenido}>
        {/* Notificaciones Internas */}
        {notificaciones.map((n) => (
          <View key={n.codigo} style={clienteStyles.bannerNotif}>
            <View style={clienteStyles.contenidoNotif}>
              <Text style={clienteStyles.tituloNotif}>Aviso de Estado de Reserva</Text>
              <Text style={clienteStyles.textoNotif}>{n.mensajeNotificacion}</Text>
            </View>
            <TouchableOpacity
              style={clienteStyles.botonOkNotif}
              onPress={() => cerrarNotificacion(n.codigo)}
            >
              <Text style={clienteStyles.textoBotonOk}>OK</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* PESTAÑA 1: NUEVA RESERVA */}
        {pestana === 'NUEVA' && (
          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.tituloSeccion}>
              {codigoEditando ? `Modificando Reserva ${codigoEditando}` : 'Agendar Mesa'}
            </Text>
            <Text style={globalStyles.etiquetaInput}>1. Selecciona la Fecha:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={globalStyles.carruselFechas}
            >
              {CALENDARIO_DIAS.map((d) => {
                const activo = fecha === d.fechaISO;
                return (
                  <TouchableOpacity
                    key={d.fechaISO}
                    style={[
                      globalStyles.chipFecha,
                      activo && globalStyles.chipFechaActivo,
                      d.cerrado && globalStyles.chipFechaCerrado,
                    ]}
                    onPress={() => {
                      setFecha(d.fechaISO);
                      setHora('');
                    }}
                  >
                    <Text
                      style={[
                        globalStyles.textoChipFecha,
                        activo && globalStyles.textoChipActivo,
                        d.cerrado && globalStyles.textoChipCerrado,
                      ]}
                    >
                      {d.etiqueta}
                    </Text>
                    <Text
                      style={[
                        globalStyles.subtextoChip,
                        activo && globalStyles.textoChipActivo,
                        d.cerrado && globalStyles.textoChipCerrado,
                      ]}
                    >
                      {d.cerrado ? 'CERRADO' : 'Abierto'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {diaSeleccionadoObj && diaSeleccionadoObj.cerrado ? (
              <View style={clienteStyles.cajaCerrado}>
                <Text style={clienteStyles.textoCerrado}>
                  El restaurante permanece cerrado en esta fecha. Por favor elige otro día.
                </Text>
              </View>
            ) : (
              <>
                <Text style={globalStyles.etiquetaInput}>
                  2. Selecciona la Hora (Cupo máx: {CAPACIDAD_MAXIMA_POR_HORA} mesas por turno):
                </Text>
                <View style={clienteStyles.grillaHoras}>
                  {HORARIOS_OPERATIVOS.map((h) => {
                    const ocupadas = contarMesasOcupadas(fecha, h);
                    const lleno = ocupadas >= CAPACIDAD_MAXIMA_POR_HORA;
                    const seleccionado = hora === h;
                    return (
                      <TouchableOpacity
                        key={h}
                        disabled={lleno}
                        style={[
                          clienteStyles.botonHora,
                          seleccionado && clienteStyles.botonHoraActivo,
                          lleno && clienteStyles.botonHoraLleno,
                        ]}
                        onPress={() => setHora(h)}
                      >
                        <Text
                          style={[
                            clienteStyles.textoHora,
                            seleccionado && globalStyles.textoChipActivo,
                          ]}
                        >
                          {h}
                        </Text>
                        <Text
                          style={[
                            clienteStyles.textoCupo,
                            seleccionado && globalStyles.textoChipActivo,
                            lleno && clienteStyles.textoCupoLleno,
                          ]}
                        >
                          {lleno ? 'LLENO' : `${CAPACIDAD_MAXIMA_POR_HORA - ocupadas} disp.`}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={globalStyles.etiquetaInput}>3. Cantidad de Personas:</Text>
                <View style={clienteStyles.filaContador}>
                  <TouchableOpacity
                    style={clienteStyles.botonMasMenos}
                    onPress={() => setPersonas(Math.max(1, personas - 1))}
                  >
                    <Text style={clienteStyles.textoMasMenos}>-</Text>
                  </TouchableOpacity>
                  <Text style={clienteStyles.textoCantidad}>{personas} comensales</Text>
                  <TouchableOpacity
                    style={clienteStyles.botonMasMenos}
                    onPress={() => setPersonas(Math.min(12, personas + 1))}
                  >
                    <Text style={clienteStyles.textoMasMenos}>+</Text>
                  </TouchableOpacity>
                </View>

                <Text style={globalStyles.etiquetaInput}>
                  4. Comentarios (Peticiones especiales, alergias, celebración o ubicación):
                </Text>
                <TextInput
                  style={[globalStyles.input, globalStyles.areaTexto]}
                  placeholder="Ej. Mesa junto a la ventana, alergia al maní, cumpleaños..."
                  multiline
                  value={comentarios}
                  onChangeText={setComentarios}
                />

                <TouchableOpacity style={globalStyles.botonPrimario} onPress={procesarReserva}>
                  <Text style={globalStyles.textoBotonPrimario}>
                    {codigoEditando ? 'Guardar Cambios' : 'Confirmar Reserva'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}

        {/* PESTAÑA 2: HISTORIAL DE RESERVAS */}
        {pestana === 'HISTORIAL' && (
          <View>
            <Text style={globalStyles.tituloGrupo}>Reservas Próximas</Text>
            {reservasProximas.length === 0 ? (
              <Text style={globalStyles.detalleReserva}>No tienes reservas activas.</Text>
            ) : (
              reservasProximas.map((r) => (
                <TarjetaReserva
                  key={r.codigo}
                  reserva={r}
                  modoAdmin={false}
                  onModificarCliente={cargarParaModificar}
                  onCancelarCliente={cancelarReserva}
                />
              ))
            )}
            <Text style={[globalStyles.tituloGrupo, clienteStyles.tituloGrupoEspaciado]}>
              Reservas Pasadas / Canceladas
            </Text>
            {reservasPasadas.length === 0 ? (
              <Text style={globalStyles.detalleReserva}>Sin historial previo.</Text>
            ) : (
              reservasPasadas.map((r) => (
                <TarjetaReserva key={r.codigo} reserva={r} modoAdmin={false} />
              ))
            )}
          </View>
        )}

        {/* PESTAÑA 3: PERFIL DEL CLIENTE */}
        {pestana === 'PERFIL' && (
          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.tituloSeccion}>Mi Perfil de Contacto</Text>
            <Text style={globalStyles.etiquetaInput}>Correo Electrónico</Text>
            <TextInput
              style={[globalStyles.input, clienteStyles.inputDeshabilitado]}
              value={usuario.correo}
              editable={false}
            />
            <Text style={globalStyles.etiquetaInput}>Nombre Completo</Text>
            <TextInput
              style={globalStyles.input}
              value={nombrePerfil}
              onChangeText={setNombrePerfil}
            />
            <Text style={globalStyles.etiquetaInput}>Teléfono de Contacto Rápido</Text>
            <TextInput
              style={globalStyles.input}
              keyboardType="phone-pad"
              value={telefonoPerfil}
              onChangeText={setTelefonoPerfil}
            />
            <TouchableOpacity
              style={globalStyles.botonPrimario}
              onPress={() => onActualizarPerfil(nombrePerfil, telefonoPerfil)}
            >
              <Text style={globalStyles.textoBotonPrimario}>Actualizar Datos</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
