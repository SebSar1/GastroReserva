import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, Alert } from 'react-native';
import {
inicializarDatos,
persistirUsuarios,
persistirReservas,
} from './src/services/storageService';
import AuthScreen from './src/screens/AuthScreen';
import ClienteScreen from './src/screens/ClienteScreen';
import AdminScreen from './src/screens/AdminScreen';
import { styles as globalStyles } from './src/styles/globalStyles';
export default function App() {
const [usuarioActivo, setUsuarioActivo] = useState(null);
const [usuarios, setUsuarios] = useState([]);
const [reservas, setReservas] = useState([]);
useEffect(() => {
const cargar = async () => {
  const datos = await inicializarDatos();
setUsuarios(datos.usuarios);
setReservas(datos.reservas);
};
cargar();
}, []);
const manejarGuardarReservas = async (nuevaLista) => {
setReservas(nuevaLista);
await persistirReservas(nuevaLista);
};
const manejarRegistrarUsuario = async (nuevoUsuario) => {
const nuevaLista = [...usuarios, nuevoUsuario];
setUsuarios(nuevaLista);
await persistirUsuarios(nuevaLista);
setUsuarioActivo(nuevoUsuario);
Alert.alert('¡Bienvenido!', 'Tu cuenta ha sido creada exitosamente.');
};
const manejarActualizarPerfil = async (nuevoNombre, nuevoTelefono) => {
  if (!nuevoNombre.trim() || !nuevoTelefono.trim()) {
Alert.alert('Error', 'El nombre y el teléfono son obligatorios.');
return;
}
const actualizados = usuarios.map((u) =>
u.correo === usuarioActivo.correo
? { ...u, nombre: nuevoNombre.trim(), telefono: nuevoTelefono.trim() }
: u
);
setUsuarios(actualizados);
await persistirUsuarios(actualizados);
setUsuarioActivo({
...usuarioActivo,
nombre: nuevoNombre.trim(),
telefono: nuevoTelefono.trim(),
});
Alert.alert('Perfil Actualizado', 'Tus datos se guardaron correctamente.');
};
return (
<SafeAreaView style={globalStyles.contenedorPrincipal}>
<StatusBar barStyle="light-content" backgroundColor="#1e293b" />
{!usuarioActivo ? (
<AuthScreen
usuarios={usuarios}
onLoginExitoso={(user) => setUsuarioActivo(user)}
onRegistrarUsuario={manejarRegistrarUsuario}
/>
) : usuarioActivo.rol === 'admin' ? (
<AdminScreen
usuarios={usuarios}
reservas={reservas}
onGuardarReservas={manejarGuardarReservas}
onCerrarSesion={() => setUsuarioActivo(null)}
/>
) : (
  <ClienteScreen
usuario={usuarioActivo}
reservas={reservas}
onGuardarReservas={manejarGuardarReservas}
onActualizarPerfil={manejarActualizarPerfil}
onCerrarSesion={() => setUsuarioActivo(null)}
/>
)}
</SafeAreaView>
);
}
