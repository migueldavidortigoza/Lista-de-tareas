let tareas = [];
const lista = document.getElementById("listaTareas");

function agregarTarea() {
    const descripcion = document.getElementById("tarea").value.trim();
    const prioridad = document.getElementById("prioridad").value;

    if (!descripcion) {
        alert("🛑 Ingresá una descripción.");
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        descripcion,
        prioridad
    };

    tareas.push(nuevaTarea);
    guardarTareas();
    mostrarTareas();

    document.getElementById("tarea").value = "";
}

function mostrarTareas() {
    lista.innerHTML = "";

    const prioridades = {Alta: 1, Media: 2, Baja: 3};
    tareas.sort((a,b) => prioridades[a.prioridad] - prioridades[b.prioridad]);

    tareas.forEach(tarea => {
        const li = document.createElement("li");
        li.innerHTML = `
        ${tarea.descripcion} <small>(${tarea.prioridad})</small>
        <button onclick="eliminarTarea(${tarea.id})">❌</button>
        `;
        lista.appendChild(li);
    });
}

function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !==id);
    guardarTareas();
    mostrarTareas();
}

function guardarTareas() {
    localStorage.setItem("misTareas", JSON.stringify(tareas));
}

function cargarTareas() {
    const datos = localStorage.getItem("misTareas");
    if (datos) {
        tareas = JSON.parse(datos);
        mostrarTareas();
    }
}

cargarTareas();