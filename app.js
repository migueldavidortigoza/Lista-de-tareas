
//====== 1. Manejo de tareas con prioridades y almacenamiento en localStorage ======// 
let tareas = JSON.parse(localStorage.getItem("misTareas")) || [];

// referencia al DOM
const lista = document.getElementById("listaTareas");
const input = document.getElementById("tarea");
const selectPrioriddad = document.getElementById("prioridad");

// =========== 2. Funciones =========== //
// Agregar una nueva tarea
function agregarTarea() {
    const texto = input.value.trim();
    
    if (texto === "") {
        alert("⚠️ Escribi una tarea antes de agregar.");
        return;
    }

    const nuevaTarea = {
        id: Date.now(),
        texto,
        completada: false
    };

    tareas.push(nuevaTarea);
    guardarTareas();
    mostrarTareas();
    input.value = "";
}

// Muestra todas las tareas en la lista
function mostrarTareas() {
    lista.innerHTML = "";
    
    if (tareas.length === 0) {
        lista.innerHTML = "<li> 📪 No hay tareas pendientes</li>";
        return;
    }

    tareas.forEach(t => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span style="text-decoration: ${t.completada ? "line-through" : "none"}">
                ${t.texto}
            </span>
            <div>
                <button onclick="toggleCompletada(${t.id})">✅</button>
                <button onclick="eliminarTarea(${t.id})">❌</button>
            </div>
        `;

        // colore segun prioriadad
        if (t.prioridad === "Alta") li.style.borderLeft = "6px solid red";
        if (t.prioridad === "Media") li.style.borderLeft = "6px solid orange";
        if (t.prioridad === "Baja") li.style.borderLeft = "6px solid green";

        lista.appendChild(li);
    });
}

// Cambia el estado de una tarea (completado/ no completado)
function toggleCompletada(id) {
    const tarea = tareas.find(t => t.id === id);
    tarea.completada = !tarea.completada;
    guardarTareas();
    mostrarTareas();
}

// Elimina una tarea de la lista
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !==id);
    guardarTareas();
    mostrarTareas();
}

function guardarTareas() {
    localStorage.setItem("misTareas", JSON.stringify(tareas));
}

// =========== 3. Eventos ===========

mostrarTareas();
