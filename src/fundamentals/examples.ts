// Utilicen la sintaxis de desestructuración de arrays para asignar los nombres y calificaciones de los dos primeros estudiantes, así como del estudiante en la posición 5 del futuro, a variables individuales. Asegúrense de dar nombres descriptivos a estas variables para mejorar la comprensión del código. Luego, impriman la información obtenida.

const listaEstudiantes: [string, number][] = [
["Juan", 85],
["María", 90],
["Carlos", 78],
["Ana", 95],
];

//Desestrucuturacion

const [[st1, c1],[st2, c2], , ,[st5, c5]=['not found', NaN]] = listaEstudiantes

// Imprime la información de los dos primeros estudiantes
console.log("Estudiante 1: ",st1 , " - Calificación: ",c1);
console.log("Estudiante 2: ",st2 , " - Calificación: ",c2);
console.log("Estudiante 5: ",  st5, " - Calificación: ",c5);

export {}


// Utilicen la sintaxis de desestructuración de arrays para asignar los nombres y calificaciones de los dos primeros estudiantes, así como del estudiante en la posición 5 del futuro, a variables individuales. Asegúrense de dar nombres descriptivos a estas variables para mejorar la comprensión del código. Luego, impriman la información obtenida.
