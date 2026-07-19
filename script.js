"use strict";

// Obtener los elementos del documento
const formulario = document.getElementById("formularioEstudiante");
const tablaEstudiantes = document.getElementById("tablaEstudiantes");
const totalEstudiantes = document.getElementById("totalEstudiantes");
const contenedorMensaje = document.getElementById("mensaje");

// Recuperar los estudiantes guardados en el navegador
let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

// Mostrar los registros al iniciar el sistema
mostrarEstudiantes();

// Evento para registrar un estudiante
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // Validaciones HTML5
    if (!formulario.checkValidity()) {
        evento.stopPropagation();
        formulario.classList.add("was-validated");
        return;
    }

    // Obtener los datos del formulario
    const carnet = document.getElementById("carnet").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const carrera = document.getElementById("carrera").value;
    const semestre = document.getElementById("semestre").value;

    // Validación JavaScript: evitar carnets repetidos
    const carnetRepetido = estudiantes.some(function (estudiante) {
        return estudiante.carnet.toLowerCase() === carnet.toLowerCase();
    });

    if (carnetRepetido) {
        mostrarMensaje(
            "El número de carnet ya se encuentra registrado.",
            "danger"
        );
        return;
    }

    // Validación JavaScript: evitar correos repetidos
    const correoRepetido = estudiantes.some(function (estudiante) {
        return estudiante.correo.toLowerCase() === correo.toLowerCase();
    });

    if (correoRepetido) {
        mostrarMensaje(
            "El correo electrónico ya se encuentra registrado.",
            "danger"
        );
        return;
    }

    // Crear el objeto estudiante
    const nuevoEstudiante = {
        id: Date.now(),
        carnet: carnet,
        nombre: nombre,
        apellido: apellido,
        correo: correo,
        carrera: carrera,
        semestre: semestre
    };

    // Agregar estudiante al arreglo
    estudiantes.push(nuevoEstudiante);

    // Guardar datos en localStorage
    guardarEstudiantes();

    // Actualizar la tabla
    mostrarEstudiantes();

    // Limpiar el formulario
    formulario.reset();
    formulario.classList.remove("was-validated");

    mostrarMensaje(
        "Estudiante registrado correctamente.",
        "success"
    );
});

// Limpiar las validaciones al presionar el botón limpiar
formulario.addEventListener("reset", function () {
    formulario.classList.remove("was-validated");
});

// Mostrar los estudiantes en la tabla
function mostrarEstudiantes() {
    tablaEstudiantes.innerHTML = "";

    if (estudiantes.length === 0) {
        const filaVacia = document.createElement("tr");

        filaVacia.innerHTML = `
            <td colspan="7" class="text-center text-muted">
                No hay estudiantes registrados.
            </td>
        `;

        tablaEstudiantes.appendChild(filaVacia);
    } else {
        estudiantes.forEach(function (estudiante, indice) {
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${indice + 1}</td>
                <td>${escaparTexto(estudiante.carnet)}</td>
                <td>
                    ${escaparTexto(estudiante.nombre)}
                    ${escaparTexto(estudiante.apellido)}
                </td>
                <td>${escaparTexto(estudiante.correo)}</td>
                <td>${escaparTexto(estudiante.carrera)}</td>
                <td>${escaparTexto(estudiante.semestre)}</td>
                <td>
                    <button
                        class="btn btn-danger btn-sm"
                        onclick="eliminarEstudiante(${estudiante.id})"
                    >
                        Eliminar
                    </button>
                </td>
            `;

            tablaEstudiantes.appendChild(fila);
        });
    }

    totalEstudiantes.textContent = estudiantes.length;
}

// Eliminar un estudiante
function eliminarEstudiante(id) {
    const confirmar = window.confirm(
        "¿Está seguro de eliminar este estudiante?"
    );

    if (!confirmar) {
        return;
    }

    estudiantes = estudiantes.filter(function (estudiante) {
        return estudiante.id !== id;
    });

    guardarEstudiantes();
    mostrarEstudiantes();

    mostrarMensaje(
        "Estudiante eliminado correctamente.",
        "warning"
    );
}

// Guardar los estudiantes en el navegador
function guardarEstudiantes() {
    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );
}

// Mostrar mensajes con Bootstrap
function mostrarMensaje(texto, tipo) {
    contenedorMensaje.innerHTML = `
        <div
            class="alert alert-${tipo} alert-dismissible fade show"
            role="alert"
        >
            ${texto}

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="alert"
                aria-label="Cerrar"
            ></button>
        </div>
    `;

    // Ocultar automáticamente el mensaje
    setTimeout(function () {
        contenedorMensaje.innerHTML = "";
    }, 4000);
}

// Evitar que se introduzca código HTML desde el formulario
function escaparTexto(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto;
    return elemento.innerHTML;
}