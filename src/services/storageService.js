import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIOS_INICIALES, RESERVAS_INICIALES } from '../constants/restauranteConfig';

const CLAVE_USUARIOS = '@gastro_usuarios_db';
const CLAVE_RESERVAS = '@gastro_reservas_db';
export const inicializarDatos = async () => {
    try {
        const usuariosStr = await AsyncStorage.getItem(CLAVE_USUARIOS);
        const reservasStr = await AsyncStorage.getItem(CLAVE_RESERVAS);
        let usuarios = USUARIOS_INICIALES;
        let reservas = RESERVAS_INICIALES;
        if (usuariosStr !== null) {
            usuarios = JSON.parse(usuariosStr);
        } else {
            await AsyncStorage.setItem(CLAVE_USUARIOS,JSON.stringify(USUARIOS_INICIALES));
        }
        if (reservasStr !== null) {
            reservas = JSON.parse(reservasStr);
        } else {
            await AsyncStorage.setItem(CLAVE_RESERVAS,JSON.stringify(RESERVAS_INICIALES));
        }
        return { usuarios, reservas };
    } catch (error) {
        console.error('Error al cargar datos locales:', error);
        return { usuarios: USUARIOS_INICIALES, reservas: RESERVAS_INICIALES };
    }
};
export const persistirUsuarios = async (listaUsuarios) => {
    try {
        await AsyncStorage.setItem(CLAVE_USUARIOS, JSON.stringify(listaUsuarios));
    } catch (error) {
        console.error('Error guardando usuarios:', error);
    }
};
export const persistirReservas = async (listaReservas) => {
    try {
        await AsyncStorage.setItem(CLAVE_RESERVAS, JSON.stringify(listaReservas));
    } catch (error) {
        console.error('Error guardando reservas:', error);
    }
};