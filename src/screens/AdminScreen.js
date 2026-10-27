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
import { adminStyles } from '../styles/adminStyles';
import TarjetaReserva from '../components/TarjetaReserva';

export default function AdminScreen({
  usuarios,
  reservas,
  onGuardarReservas,
  onCerrarSesion,
}) {
  const [pestana, setPestana] = useState('AGENDA'); // 'AGENDA' | 'MANUAL' | 'CLIENTES'
  const [fechaFiltro, setFechaFiltro] = useState(HOY_ISO);
  const [estadoFiltro, setEstadoFiltro] = useState('Todos');

  // Estados para crear reserva manual (Walk-in / Telefónica)
  const [nombreManual, setNombreManual] = useState('');
  const [telefonoManual, setTelefonoManual] = useState('');
  const [correoManual, setCorreoManual] = useState('');
  const [fechaManual, setFechaManual] = useState(HOY_ISO);
  const [horaManual, setHoraManual] = useState(HORARIOS_OPERATIVOS[0]);
  const [personasManual, setPersonasManual] = useState('2');
  const [comentariosManual, setComentariosManual] = useState('');

  // Reservas del día seleccionado
  const reservasDelDia = reservas.filter((r) => r.fecha === fechaFiltro);
  const reservasFiltradas = reservasDelDia
    .filter((r) => (estadoFiltro === 'Todos' ? true : r.estado === estadoFiltro))
    .sort((a, b) => a.hora.localeCompare(b.hora));

  // Métricas operativas del día
  const totalConfirmadas = reservasDelDia.filter((r) => r.estado === 'Confirmada').length;
  const totalPendientes = reservasDelDia.filter((r) => r.estado === 'Pendiente').length;
  const totalComensales = reservasDelDia
    .filter((r) => r.estado === 'Confirmada' || r.estado === 'Pendiente' || r.estado === 'Completada')
    .reduce((acc, r) => acc + Number(r.personas || 0), 0);

  const contarOcupacionHora = (fechaConsulta, horaConsulta) => {
    return reservas.filter(
      (r) =>
        r.fecha === fechaConsulta &&
        r.hora === horaConsulta &&
        (r.estado === 'Pendiente' || r.estado === 'Confirmada')
    ).length;
  };

  const cambiarEstadoReserva = (codigo, nuevoEstado) => {
    const actualizadas = reservas.map((r) => {
      if (r.codigo !== codigo) return r;
      let mensaje = '';
      if (nuevoEstado === 'Confirmada') {
        mensaje = `Tu reserva ${codigo} para el ${r.fecha} a las ${r.hora} ha sido CONFIRMADA por el restaurante.`;
      } else if (nuevoEstado === 'Cancelada') {
        mensaje = `Tu reserva ${codigo} fue rechazada o cancelada por el restaurante.`;
      } else if (nuevoEstado === 'Completada') {
        mensaje = `Gracias por tu visita en la reserva ${codigo}.`;
      }
      return {
        ...r,
        estado: nuevoEstado,
        mensajeNotificacion: mensaje,
      };
    });
    onGuardarReservas(actualizadas);
  };

  const registrarReservaManual = () => {
    if (!nombreManual.trim() || !telefonoManual.trim()) {
      Alert.alert('Datos requeridos', 'Ingresa el nombre y teléfono del cliente.');
      return;
    }
    const ocupadas = contarOcupacionHora(fechaManual, horaManual);
    if (ocupadas >= CAPACIDAD_MAXIMA_POR_HORA) {
      Alert.alert('Horario lleno', 'Este turno ya alcanzó la capacidad máxima de mesas.');
      return;
    }
    const nuevoCodigo = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const nueva = {
      codigo: nuevoCodigo,
      clienteCorreo: correoManual.trim().toLowerCase() || 'recepcion@restaurante.com',
      clienteNombre: nombreManual.trim(),
      clienteTelefono: telefonoManual.trim(),
      fecha: fechaManual,
      hora: horaManual,
      personas: Math.max(1, parseInt(personasManual, 10) || 2),
      comentarios: comentariosManual.trim(),
      estado: 'Confirmada',
      mensajeNotificacion: `Reserva ${nuevoCodigo} registrada y confirmada en recepción.`,
    };
    onGuardarReservas([nueva, ...reservas]);
    setNombreManual('');
    setTelefonoManual('');
    setCorreoManual('');
    setPersonasManual('2');
    setComentariosManual('');
    setFechaFiltro(fechaManual);
    setPestana('AGENDA');
    Alert.alert('Reserva Registrada', `Se creó la reserva ${nuevoCodigo} como Confirmada.`);
  };

  return (
    <View style={globalStyles.contenedorPrincipal}>
      {/* Cabecera */}
      <View style={globalStyles.barraSuperior}>
        <View>
          <Text style={globalStyles.saludoHeader}>Panel de Administración</Text>
          <Text style={globalStyles.subtituloHeader}>Control de Mesas, Turnos y Reservas</Text>
        </View>
        <TouchableOpacity style={globalStyles.botonSalir} onPress={onCerrarSesion}>
          <Text style={globalStyles.textoBotonSalir}>Salir</Text>
        </TouchableOpacity>
      </View>

      {/* Pestañas de Navegación */}
      <View style={globalStyles.barraTabs}>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'AGENDA' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('AGENDA')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'AGENDA' && globalStyles.textoTabActivo]}>
            Agenda ({reservasDelDia.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'MANUAL' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('MANUAL')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'MANUAL' && globalStyles.textoTabActivo]}>
            Registro Manual
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[globalStyles.tabItem, pestana === 'CLIENTES' && globalStyles.tabItemActivo]}
          onPress={() => setPestana('CLIENTES')}
        >
          <Text style={[globalStyles.textoTab, pestana === 'CLIENTES' && globalStyles.textoTabActivo]}>
            Clientes ({usuarios.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={globalStyles.contenedorContenido}>
        {/* PESTAÑA 1: AGENDA DIARIA */}
        {pestana === 'AGENDA' && (
          <View>
            {/* Selector de Fecha */}
            <Text style={globalStyles.tituloGrupo}>Seleccionar Fecha Operativa:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={globalStyles.carruselFechas}
            >
              {CALENDARIO_DIAS.map((d) => {
                const activo = fechaFiltro === d.fechaISO;
                return (
                  <TouchableOpacity
                    key={d.fechaISO}
                    style={[
                      globalStyles.chipFecha,
                      activo && globalStyles.chipFechaActivo,
                      d.cerrado && globalStyles.chipFechaCerrado,
                    ]}
                    onPress={() => setFechaFiltro(d.fechaISO)}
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

            {/* Resumen de Métricas */}
            <View style={adminStyles.filaMetricas}>
              <View style={adminStyles.tarjetaMetrica}>
                <Text style={adminStyles.valorMetrica}>{totalConfirmadas}</Text>
                <Text style={adminStyles.etiquetaMetrica}>Confirmadas</Text>
              </View>
              <View style={adminStyles.tarjetaMetrica}>
                <Text style={adminStyles.valorMetrica}>{totalPendientes}</Text>
                <Text style={adminStyles.etiquetaMetrica}>Pendientes</Text>
              </View>
              <View style={adminStyles.tarjetaMetrica}>
                <Text style={adminStyles.valorMetrica}>{totalComensales}</Text>
                <Text style={adminStyles.etiquetaMetrica}>Comensales</Text>
              </View>
            </View>

            {/* Disponibilidad por Turno */}
            <View style={globalStyles.tarjeta}>
              <Text style={globalStyles.tituloGrupo}>
                Ocupación por Turno (Máx. {CAPACIDAD_MAXIMA_POR_HORA} mesas):
              </Text>
              <View style={adminStyles.grillaOcupacion}>
                {HORARIOS_OPERATIVOS.map((h) => {
                  const ocupadas = contarOcupacionHora(fechaFiltro, h);
                  const lleno = ocupadas >= CAPACIDAD_MAXIMA_POR_HORA;
                  return (
                    <View
                      key={h}
                      style={[
                        adminStyles.itemOcupacion,
                        lleno && adminStyles.itemOcupacionLleno,
                      ]}
                    >
                      <Text style={adminStyles.horaOcupacion}>{h}</Text>
                      <Text
                        style={[
                          adminStyles.detalleOcupacion,
                          lleno && adminStyles.detalleOcupacionLleno,
                        ]}
                      >
                        {ocupadas}/{CAPACIDAD_MAXIMA_POR_HORA} mesas
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* Filtro por Estado */}
            <View style={adminStyles.barraFiltros}>
              {['Todos', 'Pendiente', 'Confirmada', 'Completada', 'No Show', 'Cancelada'].map(
                (estado) => {
                  const activo = estadoFiltro === estado;
                  return (
                    <TouchableOpacity
                      key={estado}
                      style={[
                        adminStyles.chipFiltro,
                        activo && adminStyles.chipFiltroActivo,
                      ]}
                      onPress={() => setEstadoFiltro(estado)}
                    >
                      <Text
                        style={[
                          adminStyles.textoChipFiltro,
                          activo && adminStyles.textoChipFiltroActivo,
                        ]}
                      >
                        {estado}
                      </Text>
                    </TouchableOpacity>
                  );
                }
              )}
            </View>

            {/* Listado de Reservas */}
            <Text style={globalStyles.tituloGrupo}>
              Reservas del Día ({reservasFiltradas.length})
            </Text>
            {reservasFiltradas.length === 0 ? (
              <Text style={globalStyles.detalleReserva}>
                No hay reservas registradas para el filtro seleccionado.
              </Text>
            ) : (
              reservasFiltradas.map((r) => (
                <TarjetaReserva
                  key={r.codigo}
                  reserva={r}
                  modoAdmin={true}
                  onCambiarEstadoAdmin={cambiarEstadoReserva}
                />
              ))
            )}
          </View>
        )}

        {/* PESTAÑA 2: REGISTRO MANUAL (RECEPCIÓN / TELÉFONO) */}
        {pestana === 'MANUAL' && (
          <View style={globalStyles.tarjeta}>
            <Text style={globalStyles.tituloSeccion}>Nueva Reserva en Recepción</Text>

            <Text style={globalStyles.etiquetaInput}>Nombre del Cliente</Text>
            <TextInput
              style={globalStyles.input}
              placeholder="Ej. Roberto Andrade"
              value={nombreManual}
              onChangeText={setNombreManual}
            />

            <Text style={globalStyles.etiquetaInput}>Teléfono de Contacto</Text>
            <TextInput
              style={globalStyles.input}
              placeholder="Ej. 0998887766"
              keyboardType="phone-pad"
              value={telefonoManual}
              onChangeText={setTelefonoManual}
            />

            <Text style={globalStyles.etiquetaInput}>Correo Electrónico (Opcional)</Text>
            <TextInput
              style={globalStyles.input}
              placeholder="cliente@correo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={correoManual}
              onChangeText={setCorreoManual}
            />

            <Text style={globalStyles.etiquetaInput}>Fecha</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={globalStyles.carruselFechas}
            >
              {CALENDARIO_DIAS.filter((d) => !d.cerrado).map((d) => {
                const activo = fechaManual === d.fechaISO;
                return (
                  <TouchableOpacity
                    key={d.fechaISO}
                    style={[globalStyles.chipFecha, activo && globalStyles.chipFechaActivo]}
                    onPress={() => setFechaManual(d.fechaISO)}
                  >
                    <Text
                      style={[
                        globalStyles.textoChipFecha,
                        activo && globalStyles.textoChipActivo,
                      ]}
                    >
                      {d.etiqueta}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={globalStyles.etiquetaInput}>Horario</Text>
            <View style={adminStyles.barraFiltros}>
              {HORARIOS_OPERATIVOS.map((h) => {
                const activo = horaManual === h;
                return (
                  <TouchableOpacity
                    key={h}
                    style={[adminStyles.chipFiltro, activo && adminStyles.chipFiltroActivo]}
                    onPress={() => setHoraManual(h)}
                  >
                    <Text
                      style={[
                        adminStyles.textoChipFiltro,
                        activo && adminStyles.textoChipFiltroActivo,
                      ]}
                    >
                      {h}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={globalStyles.etiquetaInput}>Número de Personas</Text>
            <TextInput
              style={globalStyles.input}
              keyboardType="number-pad"
              value={personasManual}
              onChangeText={setPersonasManual}
            />

            <Text style={globalStyles.etiquetaInput}>Notas / Peticiones Especiales</Text>
            <TextInput
              style={[globalStyles.input, globalStyles.areaTexto]}
              placeholder="Ubicación de mesa, alergias, ocasión especial..."
              multiline
              value={comentariosManual}
              onChangeText={setComentariosManual}
            />

            <TouchableOpacity
              style={globalStyles.botonPrimario}
              onPress={registrarReservaManual}
            >
              <Text style={globalStyles.textoBotonPrimario}>Registrar Reserva Confirmada</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* PESTAÑA 3: DIRECTORIO DE CLIENTES */}
        {pestana === 'CLIENTES' && (
          <View>
            <Text style={globalStyles.tituloGrupo}>Clientes Registrados</Text>
            {usuarios.map((u) => {
              const cantReservas = reservas.filter((r) => r.clienteCorreo === u.correo).length;
              return (
                <View key={u.id || u.correo} style={adminStyles.tarjetaClienteDir}>
                  <View>
                    <Text style={adminStyles.nombreClienteDir}>{u.nombre}</Text>
                    <Text style={adminStyles.datoClienteDir}>Correo: {u.correo}</Text>
                    <Text style={adminStyles.datoClienteDir}>Teléfono: {u.telefono}</Text>
                  </View>
                  <View style={adminStyles.badgeReservasCliente}>
                    <Text style={adminStyles.textoBadgeReservas}>{cantReservas} reservas</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
