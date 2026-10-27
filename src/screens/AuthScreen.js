import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { styles as globalStyles } from '../styles/globalStyles';
import { authStyles } from '../styles/authStyles';

export default function AuthScreen({ usuarios, onLoginExitoso, onRegistrarUsuario }) {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');

  const manejarLogin = () => {
    const correoLimpio = correo.trim().toLowerCase();
    // Verificación de Administrador / Host del Restaurante
    if (correoLimpio === 'admin@restaurante.com' && password === 'admin123') {
      onLoginExitoso({ nombre: 'Gerente / Host', correo: correoLimpio, rol: 'admin' });
      return;
    }
    // Verificación de Clientes Registrados
    const cliente = usuarios.find(
      (u) => u.correo.toLowerCase() === correoLimpio && u.password === password
    );
    if (cliente) {
      onLoginExitoso(cliente);
    } else {
      Alert.alert('Error de Acceso', 'Correo electrónico o contraseña incorrectos.');
    }
  };

  const manejarRegistro = () => {
    if (!nombre.trim() || !correo.trim() || !telefono.trim() || !password.trim()) {
      Alert.alert('Campos Incompletos', 'Por favor completa todos los datos solicitados.');
      return;
    }
    const correoLimpio = correo.trim().toLowerCase();
    const existe = usuarios.some((u) => u.correo.toLowerCase() === correoLimpio);
    if (existe || correoLimpio === 'admin@restaurante.com') {
      Alert.alert('Correo duplicado', 'Ya existe una cuenta con este correo electrónico.');
      return;
    }
    const nuevoCliente = {
      id: String(Date.now()),
      nombre: nombre.trim(),
      correo: correoLimpio,
      telefono: telefono.trim(),
      password: password,
      rol: 'cliente',
    };
    onRegistrarUsuario(nuevoCliente);
  };

  return (
    <ScrollView contentContainerStyle={authStyles.contenedorAuth}>
      <View style={authStyles.cabecera}>
        <View style={authStyles.insigniaMarca}>
          <Text style={authStyles.textoInsigniaMarca}>RESTAURANTE & RESERVAS</Text>
        </View>
        <Text style={authStyles.logo}>GastroReserva</Text>
        <Text style={authStyles.subtitulo}>
          Sistema Móvil de Gestión Integral de Reservas
        </Text>
      </View>

      <View style={globalStyles.tarjeta}>
        <Text style={globalStyles.tituloSeccion}>
          {modoRegistro ? 'Registro de Nuevo Cliente' : 'Iniciar Sesión'}
        </Text>

        {modoRegistro && (
          <>
            <Text style={globalStyles.etiquetaInput}>Nombre Completo</Text>
            <TextInput
              style={globalStyles.input}
              placeholder="Ej. Sebastián Sarasti"
              value={nombre}
              onChangeText={setNombre}
            />
            <Text style={globalStyles.etiquetaInput}>Número de Teléfono</Text>
            <TextInput
              style={globalStyles.input}
              placeholder="Ej. 0991234567"
              keyboardType="phone-pad"
              value={telefono}
              onChangeText={setTelefono}
            />
          </>
        )}

        <Text style={globalStyles.etiquetaInput}>Correo Electrónico</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="usuario@correo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={globalStyles.etiquetaInput}>Contraseña</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Ingresa tu contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {!modoRegistro ? (
          <>
            <TouchableOpacity style={globalStyles.botonPrimario} onPress={manejarLogin}>
              <Text style={globalStyles.textoBotonPrimario}>Ingresar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={globalStyles.botonSecundario}
              onPress={() => setModoRegistro(true)}
            >
              <Text style={globalStyles.textoBotonSecundario}>
                ¿No tienes cuenta? Regístrate como cliente
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity style={globalStyles.botonPrimario} onPress={manejarRegistro}>
              <Text style={globalStyles.textoBotonPrimario}>Crear Cuenta</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={globalStyles.botonSecundario}
              onPress={() => setModoRegistro(false)}
            >
              <Text style={globalStyles.textoBotonSecundario}>
                Ya tengo cuenta, volver al Login
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Accesos Rápidos para Demostración */}
      <View style={authStyles.cajaDemo}>
        <Text style={authStyles.tituloDemo}>Accesos Rápidos para Pruebas:</Text>
        <View style={authStyles.filaDemo}>
          <TouchableOpacity
            style={authStyles.botonDemoCliente}
            onPress={() => {
              setModoRegistro(false);
              setCorreo('carlos@correo.com');
              setPassword('123');
            }}
          >
            <Text style={authStyles.textoBotonDemo}>Cargar Cliente</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={authStyles.botonDemoAdmin}
            onPress={() => {
              setModoRegistro(false);
              setCorreo('admin@restaurante.com');
              setPassword('admin123');
            }}
          >
            <Text style={authStyles.textoBotonDemo}>Cargar Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
