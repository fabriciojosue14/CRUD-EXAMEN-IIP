const conexion = require('./database.js'); //Importamos la conexion a la base de datos

function obtenerClientes(callback) {
    //obtener todos los registros de la tabla
    const consulta = 'SELECT * FROM clientes';
    conexion.query(consulta, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });
}

function insertarCliente(nom, apellido, telefono, correo, ciudad, callback) {
    const consulta = 'INSERT INTO clientes(nombre,apellido,telefono,correo,ciudad) VALUES (?, ?, ?, ?, ?)';
    
    const valores = [nom, apellido, telefono, correo, ciudad];
    conexion.query(consulta, valores, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });

}

function actualizarCliente(nombre, apellido, telefono, correo, ciudad, callback) {

const colsulta = 'UPDATE clientes SET nombre = ?, apellido = ?, telefono = ?, correo = ?, ciudad = ? WHERE nombre = ?';

const valores = [nombre, apellido, telefono, correo, ciudad, nombre];

conexion.query(colsulta, valores, function(error, resultados) {
    if (error) {
        callback(error, null);
        return;
    }
    callback(null, resultados);

});

}

function eliminarCliente(nombre, callback) {
const consulta = 'DELETE FROM clientes WHERE nombre = ?';

conexion.query(consulta, [nombre], function(error, resultados) {
    if (error) {
        callback(error, null);
        return;
    }
    callback(null, resultados);

});

}

        
module.exports = { obtenerClientes, insertarCliente, actualizarCliente, eliminarCliente };
//Exportamos las funciones para poder usarlas en otros archivos   