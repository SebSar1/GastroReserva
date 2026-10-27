import { StyleSheet } from 'react-native';

export const clienteStyles = StyleSheet.create({
  bannerNotif: {
    backgroundColor: '#fef3c7',
    borderLeftWidth: 5,
    borderLeftColor: '#d97706',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contenidoNotif: {
    flex: 1,
  },
  tituloNotif: {
    fontWeight: 'bold',
    color: '#92400e',
    fontSize: 13,
  },
  textoNotif: {
    color: '#78350f',
    fontSize: 12,
    marginTop: 2,
  },
  botonOkNotif: {
    backgroundColor: '#d97706',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  textoBotonOk: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cajaCerrado: {
    backgroundColor: '#fee2e2',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  textoCerrado: {
    color: '#991b1b',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },
  grillaHoras: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  botonHora: {
    width: '31%',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonHoraActivo: {
    backgroundColor: '#ea580c',
    borderColor: '#ea580c',
  },
  botonHoraLleno: {
    backgroundColor: '#e2e8f0',
    opacity: 0.6,
  },
  textoHora: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  textoCupo: {
    fontSize: 10,
    color: '#16a34a',
    marginTop: 2,
    fontWeight: 'bold',
  },
  textoCupoLleno: {
    color: '#dc2626',
  },
  filaContador: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  botonMasMenos: {
    backgroundColor: '#1e293b',
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoMasMenos: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  textoCantidad: {
    fontSize: 15,
    fontWeight: 'bold',
    marginHorizontal: 20,
    color: '#0f172a',
  },
  tituloGrupoEspaciado: {
    marginTop: 18,
  },
  inputDeshabilitado: {
    backgroundColor: '#e2e8f0',
  },
});

