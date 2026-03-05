let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardar(){
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function mostrarTareas(){

    const lista = document.getElementById("listaTareas");
    lista.innerHTML = "";

    tareas.forEach((tarea,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
        ${tarea}
        <div>
        <button onclick="editarTarea(${index})">Editar</button>
        <button onclick="eliminarTarea(${index})">Eliminar</button>
        </div>
        `;

        lista.appendChild(li);

    });
}

function agregarTarea(){

    const input = document.getElementById("tareaInput");

    if(input.value === "") return;

    tareas.push(input.value);

    guardar();
    mostrarTareas();

    input.value="";
}

function eliminarTarea(index){

    tareas.splice(index,1);

    guardar();
    mostrarTareas();
}

function editarTarea(index){

    const nueva = prompt("Editar tarea:", tareas[index]);

    if(nueva){
        tareas[index] = nueva;
        guardar();
        mostrarTareas();
    }
}

mostrarTareas();