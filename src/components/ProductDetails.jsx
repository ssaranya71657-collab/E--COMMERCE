import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({cartItems, setCartItems})=>{
    let [product, setProduct] = useState({});
    let params = useParams();

    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${params.id}`)
        .then(response => response.json())
        .then(data => setProduct(data))
    },[params.id])

    const addTocart = (product) => {
        let productWithQuantity = {...product, quantity: 1};
        let arr = [...cartItems];
        arr.push(productWithQuantity);
        setCartItems(arr);
       
    }
    return(<>
       <div class="pdetails"><img src={product.image} alt="no image"/>
                    <p class="title">{product.title}</p>
                    <p>{product.description}</p>
                    <p>Price {product.price}</p>
                    <p>Rating {product.rating?.rate}</p>
                    <p>Count {product.rating?.count}</p>
                    <p><input type="button" value="Add to Cart" onClick={() => addTocart(product)}/></p>
               </div>
    </>)
}