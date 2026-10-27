import { StyleSheet } from 'react-native';

export const authStyles = StyleSheet.create({
  contenedorAuth: {
    padding: 20,
    justifyContent: 'center',
  },
  cabecera: {
    alignItems: 'center',
    marginVertical: 24,
  },
  insigniaMarca: {
    backgroundColor: '#ea580c',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  textoInsigniaMarca: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  subtitulo: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 6,
    textAlign: 'center',
  },
  cajaDemo: {
    backgroundColor: '#e2e8f0',
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  tituloDemo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
  },
  filaDemo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botonDemoCliente: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  botonDemoAdmin: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  textoBotonDemo: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

