import React,{ useState} from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "../components/Home";
import ProductList from "../components/ProductList";
import Contacts from "../components/Contacts";
import Cart from "../components/Cart";


const AppRouter = () => {
    const [cart, setCart] = useState([]);
const [isCartOpen, setIsCartOpen] = useState(false);

const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
};

const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
};

const removeFromCart = (productID) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== productID));
};
    return (
        <BrowserRouter>
            <nav>
                <Link to='/' className="nav-link">Главная</Link>
                <Link to='/games' className="nav-link">Наши игры</Link>
                <Link to='/contacts' className="nav-link">Наши контакты</Link>
                <button onClick={toggleCart} className="nav-link cart-btn">Корзина({cart.length})</button>
            </nav>
            {isCartOpen && <Cart toggleCart={toggleCart} removeFromCart={removeFromCart} cart={cart}/>}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/games" element={<ProductList addToCart={addToCart}/>} />
                <Route path="/contacts" element={<Contacts />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter;