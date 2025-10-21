
import { Publisher } from "./classObjBetter"

class ReaderExtend extends Publisher {
    constructor(
        name:string,
        lastname:string,
        public address:string
    ){
        super(name, lastname)
    }
}

const reader: ReaderExtend = new ReaderExtend('Juan', 'Labra', 'avg.salesman 250')
console.log(reader.name)
console.log(reader.lastName)

export { }