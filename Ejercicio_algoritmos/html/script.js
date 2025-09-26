document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("miFormulario");
    const tbody = document.querySelector("tbody");
    const totalItems = document.getElementById("totalItems");
    let historial = [];

    //Toma de datos al momento de darle clic al botón guardar
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const vectorInput = document.getElementById("Vector").value.trim();
        const algoritmo = document.getElementById("Algoritmo").value;

        // Si los campos estan vaciós, envía una notificación
        if (!vectorInput || !algoritmo) {
            alert("Debes ingresar un vector y un algoritmo.");
            return;
        }
        //Utiliza la coma que se ingreso en el campo vector como separador.
        const vector = vectorInput
            .split(",")
            .map(n => parseFloat(n.trim())) //Recorre el array, la transforma sin espacios y los convierte en float
            .filter(n => !isNaN(n)); // Filtra sino son números

        if (vector.length === 0) {
            alert("El vector debe contener al menos un número válido.");
            return;
        }

        let iteraciones = [];
        //Estructura de control con las funciones 
        switch (algoritmo) {
            case "Burbuja": iteraciones = burbuja(vector); break;
            case "Inserccion": iteraciones = inserccion(vector); break;
            case "Seleccion": iteraciones = seleccion(vector); break;
            case "Shell": iteraciones = shell(vector); break;
            case "Quicksort": iteraciones = quicksort(vector); break;
            default: alert("Algoritmo no válido."); return;
        }
        //Agrega un nuevo objeto en el array Historial
        historial.push({ vectorOriginal: vector, algoritmo, iteraciones });
        renderTabla(historial, tbody, totalItems); //Actualiza la tabla
        form.reset();
    });
});

function renderTabla(historial, tbody, totalItems) {
    tbody.innerHTML = ""; //Limpia el contenido de la tabla al volver a actualizarla
    let contador = 0;

    historial.forEach((h, index) => {
        const { vectorOriginal, algoritmo, iteraciones } = h;
        agregarFila(tbody, `#${index + 1} (Original)`, algoritmo, vectorOriginal);
        contador++;

        iteraciones.forEach((it, i) => {
            agregarFila(tbody, `Iteración ${i + 1}`, algoritmo, it);
            contador++;
        });
    });

    totalItems.textContent = `TOTAL ITEMS: ${contador}`;
}
 //Función para agregar los datos en la fila y separados por comas el vector
function agregarFila(tbody, descripcion, algoritmo, vector) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${descripcion}</td><td>${algoritmo}</td><td>${vector.join(", ")}</td>`;
    tbody.appendChild(tr);
}

//Algoritmos

// Burbuja, compara los elementos de la par y coloca los valores grandes al final, derecha. 
function burbuja(arr) {
    let a = [...arr], iter = []; //copia el vector original + array nuevo de iteraciones y se añade el primero en el array
    iter.push([...a]); //Se agrega cada iteración
    for (let i = 0; i < a.length; i++) { //bucles anidados ((i)bucle externa = # grandes a la derecha)
        for (let j = 0; j < a.length - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                iter.push([...a]);
            }
        }
    }
    return iter;
}

// Insercción, contrusye el array de izsquierda a derecha
function inserccion(arr) {
    let a = [...arr], iter = [];
    iter.push([...a]);
    for (let i = 1; i < a.length; i++) {
        let key = a[i], j = i - 1;// almacena el elemento actual que se inserta 
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; } // desplaza hacia la derecha los elementos que sean menores al key
        a[j + 1] = key;
        iter.push([...a]);
    }
    return iter;
}

// Selección, busca el valor más pequeño al principio
function seleccion(arr) {
    let a = [...arr], iter = [];
    iter.push([...a]);
    for (let i = 0; i < a.length - 1; i++) { // bucle externo i : marca el inicio del bucle no ordenado
        let min = i;
        for (let j = i + 1; j < a.length; j++) if (a[j] < a[min]) min = j;
        if (min !== i) [a[i], a[min]] = [a[min], a[i]];
        iter.push([...a]);
    }
    return iter;
}

// Shell, es por inserción mejorado. Compara los elementos por gap, el cual se reduce en cada pasada
function shell(arr) {
    let a = [...arr], iter = [];
    iter.push([...a]);
    let n = a.length, gap = Math.floor(n / 2);
    while (gap > 0) {
        for (let i = gap; i < n; i++) {
            let temp = a[i], j = i;
            while (j >= gap && a[j - gap] > temp) { a[j] = a[j - gap]; j -= gap; }
            a[j] = temp;
        }
        iter.push([...a]);
        gap = Math.floor(gap / 2);
    }
    return iter;
}

// Quicksort, Utiliza la recursividad. 
function quicksort(arr) {
    let a = [...arr];
    let iter = [];
    iter.push([...a]);

    // Función auxiliar para el particionamiento
    function partition(array, left, right) { //Toma el último elemento como pivote y se compara con este. Pequeños a la iz y grandes a la derecha   
        let pivot = array[right];
        let i = left - 1;
        for (let j = left; j < right; j++) {
            if (array[j] < pivot) {
                i++;
                [array[i], array[j]] = [array[j], array[i]];
            }
        }
        [array[i + 1], array[right]] = [array[right], array[i + 1]];
        return i + 1;
    }

    // Función recursiva que recibe el array y los índices
    function qs(array, left, right) {
        if (left >= right) {
            return;
        }
        const index = partition(array, left, right);
        iter.push([...array]); // Guardar la iteración después del particionamiento
        qs(array, left, index - 1);
        qs(array, index + 1, right);
    }

    qs(a, 0, a.length - 1);
    return iter;
}























































































































































































































































































































