// ===== CALCULADORA =====
function calcular(operacion) {
  const num1 = Number(document.getElementById("num1").value);
  const num2 = Number(document.getElementById("num2").value);
  let resultado = 0;

  if (operacion === "+") resultado = num1 + num2;
  if (operacion === "-") resultado = num1 - num2;
  if (operacion === "*") resultado = num1 * num2;
  if (operacion === "/") resultado = num2 !== 0 ? num1 / num2 : "Error";

  document.getElementById("resultado").textContent = resultado;
}

// ===== LISTA DE TAREAS =====
const tareas = [];
const inputTarea = document.getElementById("nuevaTarea");
const lista = document.getElementById("listaTareas");
const botonAgregar = document.getElementById("agregar");

botonAgregar.addEventListener("click", agregarTarea);

function agregarTarea() {
  if (inputTarea.value === "") return;

  tareas.push(inputTarea.value);
  inputTarea.value = "";
  mostrarTareas();
}

function mostrarTareas() {
  lista.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.textContent = tarea;

    li.addEventListener("click", () => {
      li.classList.toggle("completada");
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "X";
    botonEliminar.addEventListener("click", () => {
      tareas.splice(index, 1);
      mostrarTareas();
    });

    li.appendChild(botonEliminar);
    lista.appendChild(li);
  });
}
