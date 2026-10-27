import { StyleSheet } from 'react-native';

export const adminStyles = StyleSheet.create({
  filaMetricas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  tarjetaMetrica: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  valorMetrica: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  etiquetaMetrica: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
    fontWeight: '600',
    textAlign: 'center',
  },
  barraFiltros: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  chipFiltro: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  chipFiltroActivo: {
    backgroundColor: '#1e293b',
    borderColor: '#1e293b',
  },
  textoChipFiltro: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  textoChipFiltroActivo: {
    color: '#ffffff',
  },
  grillaOcupacion: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemOcupacion: {
    width: '31%',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  itemOcupacionLleno: {
    backgroundColor: '#fee2e2',
    borderColor: '#fca5a5',
  },
  horaOcupacion: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  detalleOcupacion: {
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
  },
  detalleOcupacionLleno: {
    color: '#dc2626',
    fontWeight: 'bold',
  },
  tarjetaClienteDir: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombreClienteDir: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  datoClienteDir: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  badgeReservasCliente: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBadgeReservas: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1e293b',
  },
});

