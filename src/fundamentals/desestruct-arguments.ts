interface Products {
    price:number,
    title:string
}

const shirt: Products = {
    price: 90,
    title: "AndroidDash"
}

const jean: Products = {
    price: 20,
    title: "levi"
}

const shoppingCar: Products[] = [shirt, jean]

interface DiscountPass {
    discount:number,
    productList:Products[]
}

const calculate = (options:DiscountPass):[number, number] => {

    const { discount, productList} = options // desestructurado

    let total = 0;

    productList.forEach((product)=>{
        const { price } = product
        if(price){
            total += price
        }
    })

    return  [total, (total - total * discount)]
}

const cart: DiscountPass = {
    discount: 30/100,
    productList:shoppingCar
}

console.log(calculate(cart))

export { }