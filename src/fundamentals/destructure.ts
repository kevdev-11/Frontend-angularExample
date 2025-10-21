//Desestructurando objetos de las interfaces / typescript:

interface User {
    name:string,
    lastName:string,
    isVerify:boolean,
    birthdate:string,
    address: Address
}

interface Address{
    
        street:string,
        city:string,
        country:string
    
}

const user: User = {
    name: "Adminsi",
    lastName: "Jakparta",
    isVerify: false,
    birthdate: "11-04-1989",
    address: {
        street: "avenue Jahjai #4029",
        city: "Jakharta",
        country: "India"
    }
}


const { name, lastName, isVerify, birthdate, address } = user

console.log(name)
console.log(lastName)
console.log(isVerify)
console.log(birthdate)

const { street, city, country } = address

console.log(street)
console.log(city)
console.log(country)


//Desestructurando arrays typescript:

const listMarket :string[] = ['milk','cumber','eggs','rise']

// const [product1, , product3] = listMarket

// console.log(product1)
// console.log(product3)

const [product1, ...products] = listMarket

console.log(product1, products)
export {}