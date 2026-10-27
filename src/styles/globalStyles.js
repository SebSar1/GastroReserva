import { StyleSheet } from 'react-native';
export const obtenerColorEstado = (estado) => {
switch (estado) {
case 'Confirmada':
return '#16a34a'; 
case 'Pendiente':
return '#d97706'; 
case 'Cancelada':
return '#dc2626'; 
case 'Completada':
return '#2563eb'; 
case 'No Show':
return '#6b7280'; 
default:
return '#334155';
}
};
export const styles = StyleSheet.create({
contenedorPrincipal: {    
flex: 1,
backgroundColor: '#f1f5f9',
},
contenedorContenido: {
padding: 16,
paddingBottom: 40,
},
tarjeta: {
backgroundColor: '#ffffff',
borderRadius: 14,
padding: 18,
marginBottom: 16,
borderWidth: 1,
borderColor: '#e2e8f0',
},
tituloSeccion: {
fontSize: 19,
fontWeight: 'bold',
color: '#0f172a',
marginBottom: 12,
},
tituloGrupo: {
fontSize: 16,
fontWeight: 'bold',
color: '#1e293b',
marginBottom: 10,
},
etiquetaInput: {
fontSize: 13,
fontWeight: '600',
color: '#334155',
marginTop: 12,
marginBottom: 6,
},
input: {
    backgroundColor: '#f8fafc',
borderWidth: 1,
borderColor: '#cbd5e1',
borderRadius: 10,
paddingHorizontal: 14,
paddingVertical: 11,
fontSize: 15,
color: '#0f172a',
},
areaTexto: {
height: 85,
textAlignVertical: 'top',
},
botonPrimario: {
backgroundColor: '#ea580c',
borderRadius: 10,
paddingVertical: 14,
alignItems: 'center',
marginTop: 18,
},
textoBotonPrimario: {
color: '#ffffff',
fontSize: 15,
fontWeight: 'bold',
},
botonSecundario: {
paddingVertical: 12,
alignItems: 'center',
marginTop: 6,
},
textoBotonSecundario: {
color: '#ea580c',
fontSize: 14,
fontWeight: '600',
},
barraSuperior: {
backgroundColor: '#1e293b',
paddingHorizontal: 18,
paddingVertical: 14,
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
},
saludoHeader: {
color: '#ffffff',
fontSize: 17,
fontWeight: 'bold',
},
subtituloHeader: {
color: '#94a3b8',
fontSize: 12,
marginTop: 2,
},
botonSalir: {
backgroundColor: '#334155',
paddingHorizontal: 12,
paddingVertical: 8,
borderRadius: 8,
},
textoBotonSalir: {
color: '#f8fafc',
fontSize: 12,
fontWeight: 'bold',
},
barraTabs: {
flexDirection: 'row',
backgroundColor: '#ffffff',
borderBottomWidth: 1,
borderBottomColor: '#e2e8f0',
},
tabItem: {
flex: 1,
paddingVertical: 13,
alignItems: 'center',
borderBottomWidth: 3,
borderBottomColor: 'transparent',
},
tabItemActivo: {
borderBottomColor: '#ea580c',
},
textoTab: {
fontSize: 13,
fontWeight: '600',
color: '#64748b',
},
textoTabActivo: {
color: '#ea580c',
fontWeight: 'bold',
},
filaEntre: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: 8,
},
badgeEstado: {
paddingHorizontal: 10,
paddingVertical: 4,
borderRadius: 20,
},
textoBadge: {
color: '#ffffff',
fontSize: 11,
fontWeight: 'bold',
},
detalleReserva: {
fontSize: 13,
color: '#475569',
marginBottom: 4,
},
negrita: {
fontWeight: 'bold',
color: '#0f172a',
},
carruselFechas: {
flexDirection: 'row',
marginBottom: 10,
},
chipFecha: {
backgroundColor: '#f8fafc',
borderWidth: 1,
borderColor: '#cbd5e1',
borderRadius: 10,
paddingHorizontal: 14,
paddingVertical: 10,
marginRight: 8,
alignItems: 'center',
},
chipFechaActivo: {
backgroundColor: '#ea580c',
borderColor: '#ea580c',
},
chipFechaCerrado: {
backgroundColor: '#fee2e2',
borderColor: '#fca5a5',
},
textoChipFecha: {
fontSize: 13,
fontWeight: 'bold',
color: '#1e293b',
},
subtextoChip: {
fontSize: 10,
color: '#64748b',
marginTop: 2,
},
textoChipActivo: {
color: '#ffffff',
},
textoChipCerrado: {
color: '#991b1b',
},
});