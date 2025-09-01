const formulario = document.getElementById('formulario')
const cajaMuestra = document.getElementById('cajaMuestra')
const tarea = document.querySelector('.tarea')
const descripcion = document.querySelector('.descripcion')

let arrayTareas = [];

// muestro las tareas
const mostrarTareas = () => {
    cajaMuestra.innerHTML = '';

    arrayTareas.forEach((tarea) => {

        const divTareas = document.createElement('div');
        divTareas.classList.add('cajaTarea')
        const divBotones = document.createElement('div')
        divBotones.classList.add('cajaBotones')

        divTareas.innerHTML = `<h2>Tarea: ${tarea.tarea}</h2>
                                 <h4>Descripcion: ${tarea.descripcion}</h4>                             
                                 ${!tarea.completa ? "<h3 class='incompleta'>Incompleta</h3>" : "<h3 class='completa'>Completa</h3>"}`;

        // verifico si la tarea esta completa o no, y dependiendo de eso creo el boton completar
        if (!tarea.completa) {
            const botonCompletar = document.createElement('button');
            botonCompletar.textContent = 'Completar  tarea';
            botonCompletar.addEventListener('click', () => completarTarea(tarea.id));
            divBotones.appendChild(botonCompletar);
        }

        // creo el boton borrar que va a estar en todas las tareas
        const botonBorrar = document.createElement('button');
        botonBorrar.textContent = 'Eliminar tarea';
        botonBorrar.addEventListener('click', () => borrarElemento(tarea.id));
        divBotones.appendChild(botonBorrar);

        divTareas.appendChild(divBotones)
        cajaMuestra.appendChild(divTareas);
    });

    // si el array tiene elementos los cargo en localstorage,
    // si no elimino la lista de localstorage
    if (arrayTareas.length > 0) {
        localStorage.setItem('listaDeTareas', JSON.stringify(arrayTareas))
    } else {
        localStorage.removeItem('listaDeTareas')
    }


}


// funcion para borrar elemntos 
const borrarElemento = (id) => {
    arrayTareas = arrayTareas.filter((p) => p.id !== id)
    mostrarTareas()
}
// funcion para completar elemnetos
const completarTarea = (id) => {
    arrayTareas.forEach((t) => {
        (t.id === id) && (t.completa = true)
    })
    mostrarTareas()
}
// condicional para verificar si hay tareas cargadas en localstorage 
let tareasGuardadas = localStorage.getItem('listaDeTareas')
if (tareasGuardadas) {
    arrayTareas = JSON.parse(tareasGuardadas)
    mostrarTareas()
}

// aca cargo las tareas
formulario.addEventListener('submit', (e) => {
    e.preventDefault()

    if (tarea.value === '' || descripcion.value === '') {
        alert('Debe completar todos los campos')
        formulario.reset()
    } else {

        arrayTareas.push({
            id: crypto.randomUUID(),
            tarea: tarea.value,
            descripcion: descripcion.value,
            completa: false
        })

        mostrarTareas()

        formulario.reset()
    }
})