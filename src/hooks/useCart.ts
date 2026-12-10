import { useState, useEffect,useMemo } from "react"
import { db } from "../data/db"
import type { Guitar,CartItem } from "../types"



export function useCart() {
    const initialCart = () : CartItem[] => {
        // Intenta obtener el carrito guardado en localStorage (devuelve un string o null si no existe)
        const localStorageCart = localStorage.getItem('cart')

        // Si existe algo guardado, lo convierte de string JSON a array/objeto JavaScript
        // Si no existe (null), devuelve un array vacío para empezar con el carrito limpio
        return localStorageCart ? JSON.parse(localStorageCart) : [];
    }
    const [data] = useState(db);
    const [cart, setCart] = useState(initialCart);
    const MAX_ITEMS = 5;
    const MIN_ITEMS = 1;

    // useEffect ejecuta el código de su interior cada vez que alguna dependencia del array cambie
    // En este caso, se ejecuta cada vez que "cart" cambie
    useEffect(() => {
        // Guarda el carrito en localStorage cada vez que se actualiza
        // JSON.stringify convierte el array/objeto "cart" a string, ya que localStorage solo guarda strings
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart]) // <-- array de dependencias: solo se vuelve a ejecutar si "cart" cambia

    function addToCart(item:Guitar) {

        // Busca si el item ya existe en el carrito comparando ids
        // findIndex devuelve el índice donde lo encontró, o -1 si no existe
        const itemExists = cart.findIndex(guitar => guitar.id === item.id)
        if (itemExists >= 0) {// El item YA existe en el carrito (índice válido)
            const updatedCart = [...cart]; // Copia el carrito actual en un nuevo array (para no mutar el estado directamente)

            updatedCart[itemExists].quantity++ // Aumenta en 1 la cantidad del item encontrado usando su índice
            setCart(updatedCart); // Actualiza el estado con el carrito modificado
        } else { // El item NO existe en el carrito (findIndex devolvió -1)
            const newItem : CartItem={...item,quantity :1};  // Le asigna cantidad 1 porque es la primera vez que se agrega
            setCart([...cart, newItem]); // Crea un nuevo array con los items anteriores + el nuevo item
            console.log("Se agrego al carrito");
        };

    };
    function removeFromCart(id:Guitar['id']) {
        setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
    }

    // Función que recibe el id del producto a incrementar
    function increaseQuantity(id:Guitar['id']) {

        // Recorre el carrito y genera un nuevo array con los cambios
        const updatedCart = cart.map(item => {

            // Si el item actual coincide con el id recibido...
            if (item.id === id && item.quantity < MAX_ITEMS) {
                return {
                    ...item,              // Copia todas las propiedades del item
                    quantity: item.quantity + 1  // Sobreescribe quantity sumándole 1
                }
            }

            return item;// Si no coincide, devuelve el item sin cambios
        })

        setCart(updatedCart) // Actualiza el estado del carrito con el nuevo array
    }
    function decreaseQuantity(id:Guitar['id']) {
        const updatedCart = cart.map(item => {
            if (item.id === id && item.quantity > MIN_ITEMS) {
                return {
                    ...item,
                    quantity: item.quantity - 1
                }
            }
            return item;
        })
        setCart(updatedCart)
    }

    function cleanCart() {
        setCart([])
    }
     //STATE O FUNCIONES CODIDGO JAVASCRIPT
    //State derivado
    const isEmpty=useMemo(()=>cart.length===0,[cart])
    const cartTotal=useMemo(()=>cart.reduce((total,item)=>total+(item.quantity*item.price),0),[cart])
    return {
        data,
        cart,
        removeFromCart,
        addToCart,
        cleanCart,
        increaseQuantity,
        decreaseQuantity,
        isEmpty,
        cartTotal
        
    }
}