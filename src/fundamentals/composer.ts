// import { Publisher } from "./classObjBetter";

// class PublishHerence {
    // constructor(
    //     public user: Publisher,
    //     public address:string
    // ) {
        
    // }
// }

// const user:Publisher = new Publisher('Valery','Martinez')

// const userComplete:PublishHerence = new PublishHerence(user, 'San Lorenzo 405')

// console.log(userComplete.user.name)
// console.log(userComplete.user.lastName)
// console.log(userComplete.address)

// Genéricos de typescript: ****Trabajan similar a los parámetros****
// const arrayE: (string | number | boolean)[] = ["Japon", 567, true, 490, false, "Value", "Namber"]
// const arrayD: [string , number , boolean] = ["Brasil",7, false]

// let maram:string | number = 'Number'
// maram = 68
 const lastGeneric =<T> (a:T):T => {
    return a
}

// console.log(lastGeneric<string>('function is working'))
// console.log(arrayE)
// console.log(arrayD)
// console.log(maram)
export const brand = lastGeneric<string>('function is working')

interface Producto {
    nombre:string,
    precios:number[],
    detalles:{
        peso:number,
        dimensiones:{
            alto:number,
            ancho:number,
            largo:number
        },
        material:string
    }
}

const miProducto: Producto = {
    nombre:'Mesa de madera',
    precios:[35, 45, 65, 80, 120],
    detalles: {
        peso:15,
        dimensiones:{
            alto:80,
            ancho:120,
            largo:60
        },
        material:'madera de roble'
    }
}

// console.log(miProducto.detalles.material)

const {nombre, precios, detalles } = miProducto

console.log(nombre);

const [n1, n2, ...n] = precios

console.log(n1)
console.log(n2)
console.log(n)

const {peso, dimensiones, material} = detalles

console.log(peso)

const { alto, ancho, largo } = dimensiones

console.log(`measures of the tables: ${alto} ${ancho} ${largo}`)

console.log(material)

export {}