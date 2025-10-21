class Publisher {
    constructor(
        public name:string, 
        public lastName:string
        ){}
}

const reader: Publisher = new Publisher('David','Opewind')

console.log(reader.name)
console.log(reader.lastName)
console.log(`new publisher:${reader.name} ${reader.lastName}`)

export { Publisher }

// void => es un operador que garantiza que el resultado de un función sea 'undefined'
// Lo que significa que void NO es un tipo de dato: void !=== undefined