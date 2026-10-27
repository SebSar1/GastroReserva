import { StyleSheet } from 'react-native';

export const tarjetaStyles = StyleSheet.create({
  tituloTarjeta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  nombreCliente: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  cajaNotas: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fde68a',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  tituloNotas: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#b45309',
  },
  textoNotas: {
    fontSize: 13,
    color: '#78350f',
    marginTop: 2,
    fontStyle: 'italic',
  },
  filaBotones: {
    flexDirection: 'row',
    marginTop: 12,
  },
  botonAccionModificar: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#2563eb',
  },
  botonAccionCancelar: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#dc2626',
  },
  filaBotonesAdmin: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  botonAdmin: {
    width: '48%',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 6,
  },
  botonAprobar: {
    backgroundColor: '#16a34a',
  },
  botonCompletada: {
    backgroundColor: '#2563eb',
  },
  botonNoShow: {
    backgroundColor: '#6b7280',
  },
  botonRechazar: {
    backgroundColor: '#dc2626',
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

