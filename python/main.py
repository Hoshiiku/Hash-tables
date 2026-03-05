Estudiantes = {123 : "Milo", 456 : "Sofia", 789 : "Liam", 566 : "Santi"}
seleccion = 0


print("Bienvenido al sistema de estudiantes\t Seleccione una opción: ")


while seleccion != 5:
    print("1. Agregar estudiante")
    print("2. Eliminar estudiante")
    print("3. Buscar estudiante")
    print("4. Mostrar todos los estudiantes") 
    print("5. Salir")
    seleccion = int(input("Ingrese su selección: "))
    match seleccion:
        case 1:
            id = int(input("Ingrese el ID del estudiante: "))
            nombre = input("Ingrese el nombre del estudiante: ")
            Estudiantes[id] = nombre
            print("Estudiante agregado exitosamente.")  
        case 2:
            id = int(input("Ingresa el ID del estudiante a eliminar: "))
            if id in Estudiantes:
                del Estudiantes[id]
                print("Estudiante eliminado exitosamente.")
            else:
                print("No se encontró el estudiante con ese ID.")
        case 3:
            id = int(input("Ingresa el ID del estudiante a buscar: "))
            if id in Estudiantes:
                print(f"El estudiante con ID {id} es {Estudiantes[id]}.")
            else:
                print("No se encontró el estudiante con ese ID.")
        case 4:
            print("Lista de estudiantes:")
            for id in Estudiantes:
                print(f"ID: {id}, Nombre: {Estudiantes[id]}")
        
            
            
            