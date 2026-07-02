import React,{useState,useEffect} from "react";
import {db} from '../FirebaseConfig'
import { collection,getDocs } from "firebase/firestore";

const ProductList = ({addToCart}) => {
    const [products,setProducts] = useState([])
    const [searchQuery,setSearchQuery] = useState('')

    useEffect(() => {
    const fetchProduct = async() => {
        try{
            const querySnapshot = await getDocs(collection(db, 'games'));
            const productsData = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setProducts(productsData);
        } catch (error) {
            console.error("Ошибка на сервере", error);
        }
    }
    fetchProduct();
}, []);

const handleSearchChange = (e) => {
    setSearchQuery(e.target.value.toLowerCase());
};

const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery));

    return(
        <div>
            <h1>Список игр</h1>
            <input type="text" placeholder="Поиск товаров" value={searchQuery} onChange={handleSearchChange}/>
            <ul>
    {filteredProducts.map((product) => (
        <li key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Цена: {product.price}тг.</p>
            <button onClick={() => addToCart(product)}>Добавить в корзину</button>
        </li>
    ))}
    </ul>
        </div>
        
    )
}

export default ProductList;