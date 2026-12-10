
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductListing = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const params = useParams();

    useEffect(() => {

        setLoading(true);
        setError("");

        const url = params.category
            ? `https://fakestoreapi.com/products/category/${encodeURIComponent(params.category)}`
            : "https://fakestoreapi.com/products";

        fetch(url)
            .then(response => response.json())
            .then(data => {
                setProducts(data);
            })
            .catch(error => {
                console.log(error);
                setError("Unable to load products");
            })
            .finally(() => {
                setLoading(false);
            });

    }, [params.category]);

    return (
        <>
            <h2 style={{ textAlign: "center" }}>
                Product Listing
            </h2>

            {loading ? (
                <h3 style={{ textAlign: "center" }}>
                    Loading Products...
                </h3>
            ) : error ? (
                <h3 style={{ textAlign: "center", color: "red" }}>
                    {error}
                </h3>
            ) : (
                <section id="gallary">

                    {products.map(product => (
                        <div key={product.id}>

                            <img
                                src={product.image}
                                alt={product.title}
                            />

                            <ul>
                                <li>{product.title}</li>
                                <li>Price: ${product.price}</li>
                                <li>Rating: {product.rating?.rate}</li>

                                <li>
                                    <Link to={`/product/${product.id}`}>
                                        View Details
                                    </Link>
                                </li>
                            </ul>

                        </div>
                    ))}

                </section>
            )}
        </>
    );
};
