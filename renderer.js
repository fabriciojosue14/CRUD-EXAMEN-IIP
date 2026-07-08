const { obtenerClientes, insertarCliente, actualizarCliente, eliminarCliente } = require("./clientes.js");

const btnCargar = document.getElementById("btnCargar");
const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");
const tablaClientes = document.getElementById("tablaClientes");

const inputNombre = document.getElementById("nombre");
const inputApellido = document.getElementById("apellido");
const inputTelefono = document.getElementById("telefono");
const inputCorreo = document.getElementById("correo");
const inputCiudad = document.getElementById("ciudad");

let nombreEditar = null;
let temporizadorMensaje = null;

const contenedorMensajes = document.createElement("div");
contenedorMensajes.className = "mb-3";

const tarjetaFormulario = btnGuardar.closest(".card-body");
tarjetaFormulario.insertBefore(contenedorMensajes, tarjetaFormulario.firstChild);

const modalConfirmacion = document.createElement("div");
modalConfirmacion.className = "position-fixed top-0 start-0 w-100 h-100 d-none align-items-center justify-content-center";
modalConfirmacion.style.backgroundColor = "rgba(0, 0, 0, 0.45)";
modalConfirmacion.style.zIndex = "1050";
modalConfirmacion.innerHTML = `
    <div class="bg-white rounded shadow p-4" style="width: min(92%, 420px);">
        <h5 class="mb-3">Confirmar eliminacion</h5>
        <p id="textoConfirmacion" class="mb-4"></p>
        <div class="d-flex justify-content-end gap-2">
            <button type="button" id="btnCancelarEliminar" class="btn btn-secondary">
                Cancelar
            </button>
            <button type="button" id="btnConfirmarEliminar" class="btn btn-danger">
                Eliminar
            </button>
        </div>
    </div>
`;
document.body.appendChild(modalConfirmacion);

const textoConfirmacion = document.getElementById("textoConfirmacion");
const btnCancelarEliminar = document.getElementById("btnCancelarEliminar");
const btnConfirmarEliminar = document.getElementById("btnConfirmarEliminar");

function mostrarMensaje(mensaje, tipo) {
    clearTimeout(temporizadorMensaje);

    contenedorMensajes.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            ${mensaje}
            <button type="button" class="btn-close" aria-label="Cerrar"></button>
        </div>
    `;

    const btnCerrar = contenedorMensajes.querySelector(".btn-close");
    btnCerrar.addEventListener("click", function() {
        contenedorMensajes.innerHTML = "";
    });

    temporizadorMensaje = setTimeout(function() {
        contenedorMensajes.innerHTML = "";
    }, 3500);
}

function mostrarError(mensaje, error) {
    console.error(mensaje, error);
    mostrarMensaje("Error: " + error.message, "danger");
}

function pedirConfirmacion(mensaje, callback) {
    textoConfirmacion.textContent = mensaje;
    modalConfirmacion.classList.remove("d-none");
    modalConfirmacion.classList.add("d-flex");

    btnCancelarEliminar.onclick = function() {
        cerrarConfirmacion();
    };

    btnConfirmarEliminar.onclick = function() {
        cerrarConfirmacion();
        callback();
    };
}

function cerrarConfirmacion() {
    modalConfirmacion.classList.add("d-none");
    modalConfirmacion.classList.remove("d-flex");
}

btnCargar.addEventListener("click", function() {
    cargarClientes();
});


btnGuardar.addEventListener("click", function() {
    if (
        inputNombre.value === "" ||
        inputApellido.value === "" ||
        inputTelefono.value === "" ||
        inputCorreo.value === "" ||
        inputCiudad.value === ""
    ) {
        mostrarMensaje("Debe completar todos los campos.", "warning");
        return;
    }

    if (nombreEditar === null) {
        insertarCliente(
            inputNombre.value,
            inputApellido.value,
            inputTelefono.value,
            inputCorreo.value,
            inputCiudad.value,
            function(error) {
                if (error) {
                    mostrarError("Error al insertar cliente:", error);
                    return;
                }

                mostrarMensaje("Cliente guardado correctamente.", "success");
                limpiarFormulario();
                cargarClientes();
            }
        );
    } else {
        actualizarCliente(
            inputNombre.value,
            inputApellido.value,
            inputTelefono.value,
            inputCorreo.value,
            inputCiudad.value,
            function(error) {
                if (error) {
                    mostrarError("Error al actualizar cliente:", error);
                    return;
                }

                mostrarMensaje("Cliente actualizado correctamente.", "success");
                limpiarFormulario();
                cargarClientes();
            }
        );
    }
});

function cargarClientes() {
    obtenerClientes(function(error, clientes) {
        if (error) {
            mostrarError("Error al obtener clientes:", error);
            return;
        }

        tablaClientes.innerHTML = "";

        clientes.forEach(function(cliente) {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${cliente.id || ""}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.apellido}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.correo}</td>
                <td>${cliente.ciudad}</td>
                <td class="d-flex gap-2">
                    <button type="button" class="btn btn-warning btn-sm btn-editar">
                        Editar
                    </button>
                    <button type="button" class="btn btn-danger btn-sm btn-eliminar">
                        Eliminar
                    </button>
                </td>
            `;

            const btnEditar = fila.querySelector(".btn-editar");
            const btnEliminar = fila.querySelector(".btn-eliminar");

            btnEditar.addEventListener("click", function() {
                editarCliente(
                    cliente.nombre,
                    cliente.apellido,
                    cliente.telefono,
                    cliente.correo,
                    cliente.ciudad
                );
            });

            btnEliminar.addEventListener("click", function() {
                borrarCliente(cliente.nombre);
            });

            tablaClientes.appendChild(fila);
        });
    });
}

function editarCliente(nombre, apellido, telefono, correo, ciudad) {
    nombreEditar = nombre;

    inputNombre.value = nombre;
    inputApellido.value = apellido;
    inputTelefono.value = telefono;
    inputCorreo.value = correo;
    inputCiudad.value = ciudad;

    btnGuardar.textContent = "Actualizar";
    btnGuardar.classList.remove("btn-success");
    btnGuardar.classList.add("btn-warning");
}

function borrarCliente(nombre) {
    pedirConfirmacion("Esta seguro de que desea eliminar este cliente?", function() {
        eliminarCliente(nombre, function(error) {
            if (error) {
                mostrarError("Error al eliminar cliente:", error);
                return;
            }

            mostrarMensaje("Cliente eliminado correctamente.", "success");
            limpiarFormulario();
            cargarClientes();
        });
    });
}

function limpiarFormulario() {
    inputNombre.value = "";
    inputApellido.value = "";
    inputTelefono.value = "";
    inputCorreo.value = "";
    inputCiudad.value = "";
    nombreEditar = null;

    btnGuardar.textContent = "Guardar";
    btnGuardar.classList.remove("btn-warning");
    btnGuardar.classList.add("btn-success");

    inputNombre.focus();
}

window.editarCliente = editarCliente;
window.borrarCliente = borrarCliente;