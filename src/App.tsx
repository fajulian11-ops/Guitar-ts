import Guitar from "./components/Guitar"
import Header from "./components/Header"

import {useCart} from "./hooks/useCart"



function App() {
    // Función que se usa como lazy initializer en useState, para obtener el carrito inicial

const { data,cart,removeFromCart, addToCart, cleanCart, increaseQuantity, 
    decreaseQuantity,isEmpty,cartTotal }=useCart()





    return (
        <>
            <Header cart={cart}
                    removeFromCart={removeFromCart} 
                    increaseQuantity={increaseQuantity}
                    decreaseQuantity={decreaseQuantity}
                    cleanCart={cleanCart}
                    isEmpty={isEmpty}
                    cartTotal={cartTotal}/>
            <main className="container-xl mt-5">
                <h2 className="text-center">Nuestra Colección</h2>

                <div className="row mt-5">

                    {data.map((guitar) => (
                        <Guitar
                            key={guitar.id}
                            guitar={guitar}
                            addToCart={addToCart}

                        />
                    ))}

                </div>
            </main>


            <footer className="bg-dark mt-5 py-5">
                <div className="container-xl">
                    <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
                </div>
            </footer>

        </>
    )
}

export default App
