const id_Estudiante = new Map(); //Creacion de hash table
let option; // will store the user's choice
id_Estudiante.set("123", "Juan Perez");
id_Estudiante.set("456", "Maria Gomez");
id_Estudiante.set("789", "Carlos Sanchez");

    console.log("Menu:");
    console.log("1. Agregar estudiante");
    console.log("2. Mostrar numero de estudiantes");
    console.log("3. Buscar estudiante por ID");
    console.log(">4. Salir");

    // update the previously declared variable instead of shadowing it
    option = prompt("Seleccione una opcion: \t 1. Agregar estudiante \t 2. Mostrar numero de estudiantes \t 3. Buscar estudiante por ID \t 4. Salir");

    while (option !== "4")
    {
            if (option === "1")
         {
            const id = prompt("Ingrese el ID del estudiante: ");
            const name = prompt("Ingrese el nombre del estudiante: ");
            id_Estudiante.set(id, name);
            console.log("Estudiante con ID" + id + " nombre " + name + " agregado exitosamente.");
            option = prompt("Seleccione una opcion:\t 1. Agregar estudiante \t 2. Mostrar numero de estudiantes \t 3. Buscar estudiante por ID \t 4. Salir");
         }
    if (option === "2")
         {
            console.log("Numero de estudiantes: " + id_Estudiante.size);
            option = prompt("Seleccione una opcion:\t 1. Agregar estudiante \t 2. Mostrar numero de estudiantes \t 3. Buscar estudiante por ID \t 4. Salir");
         }
    if (option === "3")
         {
            const id = prompt("Ingrese el ID del estudiante a buscar: ");
            if (id_Estudiante.has(id)) {
                console.log("El nombre del estudiante con ID " + id + " es: " + id_Estudiante.get(id));
            } else {
                console.log("No se encontró un estudiante con ID " + id);
            }
            option = prompt("Seleccione una opcion:\t 1. Agregar estudiante \t 2. Mostrar numero de estudiantes \t 3. Buscar estudiante por ID \t 4. Salir");
         }
    if(option >= "4")
         {
            console.log("Saliendo del programa...");
            break;
         

        }
    }
    

        







