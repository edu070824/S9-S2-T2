function agregarTarea() {
    // 1. Obtenemos el valor del input y la lista
    let tareaInput = document.getElementById("tarea");
    let lista = document.getElementById("lista");
    let textoTarea = tareaInput.value;

    // 2. Validamos que el usuario haya escrito algo
    if (textoTarea === "") {
        alert("¡Por favor, escribe una tarea!");
        return;
    }

    // 3. elemento de la lista (li)
    let li = document.createElement("li");
    li.textContent = textoTarea;

    // 4.  función para eliminar (lo que tenías en tu manual)
    li.onclick = function() {
        this.remove();
    };

    
    lista.appendChild(li);
    tareaInput.value = "";
}