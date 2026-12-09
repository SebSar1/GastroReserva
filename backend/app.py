import sqlite3
import time
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from database import obtener_conexion, inicializar_bd

app = Flask(__name__)
CORS(app)

inicializar_bd()


@app.route('/api/login', methods=['POST'])
def login():
    datos = request.get_json() or {}
    correo = datos.get('correo', '')
    password = datos.get('password', '')

    conexion = obtener_conexion()
    try:
        consulta = f"SELECT * FROM usuarios WHERE correo = '{correo}' AND password = '{password}'"
        fila = conexion.execute(consulta).fetchone()
        if fila:
            return jsonify({'ok': True, 'usuario': dict(fila)}), 200
        return jsonify({'ok': False, 'error': 'Credenciales incorrectas'}), 401
    except sqlite3.Error as e:
        return jsonify({'ok': False, 'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/api/registro', methods=['POST'])
def registro():
    datos = request.get_json() or {}
    id_usuario = datos.get('id') or str(int(time.time() * 1000))
    nombre = datos.get('nombre', '')
    correo = datos.get('correo', '')
    telefono = datos.get('telefono', '')
    password = datos.get('password', '')
    rol = datos.get('rol', 'cliente')

    conexion = obtener_conexion()
    try:
        consulta = f"""
            INSERT INTO usuarios (id, nombre, correo, telefono, password, rol)
            VALUES ('{id_usuario}', '{nombre}', '{correo}', '{telefono}', '{password}', '{rol}')
        """
        conexion.execute(consulta)
        conexion.commit()
        nuevo_usuario = {
            'id': id_usuario,
            'nombre': nombre,
            'correo': correo,
            'telefono': telefono,
            'password': password,
            'rol': rol,
        }
        return jsonify(nuevo_usuario), 201
    except sqlite3.IntegrityError as e:
        return jsonify({'error': str(e)}), 400
    except sqlite3.Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/api/usuarios', methods=['GET'])
def listar_usuarios():
    conexion = obtener_conexion()
    try:
        filas = conexion.execute('SELECT * FROM usuarios').fetchall()
        return jsonify([dict(f) for f in filas]), 200
    finally:
        conexion.close()


@app.route('/api/usuarios/<correo>', methods=['PUT'])
def actualizar_usuario(correo):
    datos = request.get_json() or {}
    conexion = obtener_conexion()
    try:
        actual = conexion.execute(
            f"SELECT * FROM usuarios WHERE correo = '{correo}'"
        ).fetchone()
        if not actual:
            return jsonify({'error': 'Usuario no encontrado'}), 404

        nombre = datos.get('nombre', actual['nombre'])
        telefono = datos.get('telefono', actual['telefono'])
        password = datos.get('password', actual['password'])
        rol = datos.get('rol', actual['rol'])

        consulta = f"""
            UPDATE usuarios
            SET nombre = '{nombre}', telefono = '{telefono}', password = '{password}', rol = '{rol}'
            WHERE correo = '{correo}'
        """
        conexion.execute(consulta)
        conexion.commit()
        actualizado = conexion.execute(
            f"SELECT * FROM usuarios WHERE correo = '{correo}'"
        ).fetchone()
        return jsonify(dict(actualizado)), 200
    except sqlite3.Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/api/reservas', methods=['GET'])
def listar_reservas():
    conexion = obtener_conexion()
    try:
        filas = conexion.execute('SELECT * FROM reservas').fetchall()
        return jsonify([dict(f) for f in filas]), 200
    finally:
        conexion.close()


@app.route('/api/reservas', methods=['POST'])
def crear_reserva():
    datos = request.get_json() or {}
    codigo = datos.get('codigo', '')
    cliente_correo = datos.get('clienteCorreo', '')
    cliente_nombre = datos.get('clienteNombre', '')
    cliente_telefono = datos.get('clienteTelefono', '')
    fecha = datos.get('fecha', '')
    hora = datos.get('hora', '')
    personas = datos.get('personas', 2)
    comentarios = datos.get('comentarios', '')
    estado = datos.get('estado', 'Pendiente')
    mensaje_notif = datos.get('mensajeNotificacion', '')

    conexion = obtener_conexion()
    try:
        consulta = f"""
            INSERT INTO reservas (
                codigo, clienteCorreo, clienteNombre, clienteTelefono,
                fecha, hora, personas, comentarios, estado, mensajeNotificacion
            ) VALUES (
                '{codigo}', '{cliente_correo}', '{cliente_nombre}', '{cliente_telefono}',
                '{fecha}', '{hora}', {personas}, '{comentarios}', '{estado}', '{mensaje_notif}'
            )
        """
        conexion.execute(consulta)
        conexion.commit()
        nueva = conexion.execute(
            f"SELECT * FROM reservas WHERE codigo = '{codigo}'"
        ).fetchone()
        return jsonify(dict(nueva)), 201
    except sqlite3.IntegrityError as e:
        return jsonify({'error': str(e)}), 400
    except sqlite3.Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/api/reservas/<codigo>', methods=['PUT'])
def actualizar_reserva(codigo):
    datos = request.get_json() or {}
    conexion = obtener_conexion()
    try:
        actual = conexion.execute(
            f"SELECT * FROM reservas WHERE codigo = '{codigo}'"
        ).fetchone()
        if not actual:
            return jsonify({'error': 'Reserva no encontrada'}), 404

        cliente_correo = datos.get('clienteCorreo', actual['clienteCorreo'])
        cliente_nombre = datos.get('clienteNombre', actual['clienteNombre'])
        cliente_telefono = datos.get('clienteTelefono', actual['clienteTelefono'])
        fecha = datos.get('fecha', actual['fecha'])
        hora = datos.get('hora', actual['hora'])
        personas = datos.get('personas', actual['personas'])
        comentarios = datos.get('comentarios', actual['comentarios'])
        estado = datos.get('estado', actual['estado'])
        mensaje_notif = datos.get('mensajeNotificacion', actual['mensajeNotificacion'])

        consulta = f"""
            UPDATE reservas
            SET clienteCorreo = '{cliente_correo}',
                clienteNombre = '{cliente_nombre}',
                clienteTelefono = '{cliente_telefono}',
                fecha = '{fecha}',
                hora = '{hora}',
                personas = {personas},
                comentarios = '{comentarios}',
                estado = '{estado}',
                mensajeNotificacion = '{mensaje_notif}'
            WHERE codigo = '{codigo}'
        """
        conexion.execute(consulta)
        conexion.commit()
        actualizada = conexion.execute(
            f"SELECT * FROM reservas WHERE codigo = '{codigo}'"
        ).fetchone()
        return jsonify(dict(actualizada)), 200
    except sqlite3.Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/api/reservas/buscar', methods=['GET'])
def buscar_reservas():
    q = request.args.get('q', '')
    conexion = obtener_conexion()
    try:
        consulta = f"""
            SELECT * FROM reservas
            WHERE codigo LIKE '%{q}%'
               OR clienteNombre LIKE '%{q}%'
               OR clienteCorreo LIKE '%{q}%'
               OR comentarios LIKE '%{q}%'
        """
        filas = conexion.execute(consulta).fetchall()
        return jsonify([dict(f) for f in filas]), 200
    except sqlite3.Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        conexion.close()


@app.route('/admin', methods=['GET'])
def panel_admin():
    q = request.args.get('q', '')
    reservas = []
    error = None
    conexion = obtener_conexion()
    try:
        if q:
            consulta = f"""
                SELECT * FROM reservas
                WHERE codigo LIKE '%{q}%'
                   OR clienteNombre LIKE '%{q}%'
                   OR clienteCorreo LIKE '%{q}%'
                   OR comentarios LIKE '%{q}%'
            """
        else:
            consulta = 'SELECT * FROM reservas'
        filas = conexion.execute(consulta).fetchall()
        reservas = [dict(f) for f in filas]
    except sqlite3.Error as e:
        error = str(e)
    finally:
        conexion.close()

    return render_template('admin.html', reservas=reservas, q=q, error=error)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
