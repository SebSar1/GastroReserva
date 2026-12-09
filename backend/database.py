import os
import sqlite3
from datetime import datetime

RUTA_BD = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'reservas.db')


def obtener_conexion():
    conexion = sqlite3.connect(RUTA_BD)
    conexion.row_factory = sqlite3.Row
    return conexion


def inicializar_bd():
    conexion = obtener_conexion()
    cursor = conexion.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS usuarios (
            id TEXT PRIMARY KEY,
            nombre TEXT,
            correo TEXT UNIQUE,
            telefono TEXT,
            password TEXT,
            rol TEXT
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS reservas (
            codigo TEXT PRIMARY KEY,
            clienteCorreo TEXT,
            clienteNombre TEXT,
            clienteTelefono TEXT,
            fecha TEXT,
            hora TEXT,
            personas INTEGER,
            comentarios TEXT,
            estado TEXT,
            mensajeNotificacion TEXT
        )
    """)

    hoy = datetime.now().strftime('%Y-%m-%d')

    cursor.execute(
        f"""
        INSERT OR IGNORE INTO usuarios (id, nombre, correo, telefono, password, rol)
        VALUES ('1', 'Carlos Mendoza', 'carlos@correo.com', '0991234567', '123', 'cliente')
        """
    )
    cursor.execute(
        f"""
        INSERT OR IGNORE INTO usuarios (id, nombre, correo, telefono, password, rol)
        VALUES ('2', 'Laura Gómez', 'laura@correo.com', '0987654321', '123', 'cliente')
        """
    )

    cursor.execute(
        f"""
        INSERT OR IGNORE INTO reservas (
            codigo, clienteCorreo, clienteNombre, clienteTelefono,
            fecha, hora, personas, comentarios, estado, mensajeNotificacion
        ) VALUES (
            'RES-1001',
            'carlos@correo.com',
            'Carlos Mendoza',
            '0991234567',
            '{hoy}',
            '19:00',
            4,
            'Cumpleaños de mi esposa. Mesa cerca de la ventana. Alergia al maní.',
            'Confirmada',
            'Tu reserva RES-1001 para hoy a las 19:00 ha sido CONFIRMADA por el restaurante.'
        )
        """
    )
    cursor.execute(
        f"""
        INSERT OR IGNORE INTO reservas (
            codigo, clienteCorreo, clienteNombre, clienteTelefono,
            fecha, hora, personas, comentarios, estado, mensajeNotificacion
        ) VALUES (
            'RES-1002',
            'laura@correo.com',
            'Laura Gómez',
            '0987654321',
            '{hoy}',
            '13:30',
            2,
            'Almuerzo ejecutivo, requerimos mesa en zona tranquila.',
            'Pendiente',
            ''
        )
        """
    )

    conexion.commit()
    conexion.close()
