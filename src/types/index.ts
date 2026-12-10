export type Guitar={
    id:number,
    name:string,
    image:string,
    description:string,
    price:number,
}

//Herencia
export type CartItem=Guitar &{
    quantity:number
}