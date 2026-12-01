import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { actionCreators } from "../redux/productsSlice";

export const Product = () => {
    const { productID } = useParams();
    const products = useSelector(state => state.products);
    const product = products.products.find(p => p.id === parseInt(productID));
    const [src, setSrc] = useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    if (products.loading) return <p>loading</p>;
    if (!product) return <p>Product not found</p>;

    return (
        <div className="product">
            {product.stock <= 0 && <p style={{ color: "red" }}>Out of stock</p>}
            <button onClick={() => { dispatch(actionCreators.setWishlist(product)); product.isWished = !product.isWished; }}>{product.isWished ? "❤️" : "🤍"}</button>
            <img src={src || product.thumbnail} alt={product.title} width="150" />
            {product.images.map((image, index) => <img key={index} src={image} alt={`${product.title} ${index + 1}`} width="50" onMouseEnter={() => setSrc(image)} onMouseLeave={() => setSrc(product.thumbnail)} />)}
            <h2>{product.title}</h2>
            <p>Price before discount: {product.price}$</p>
            <p>Discount: {product.discountPercentage}%</p>
            <p>Price after discount: {(product.price - product.price * product.discountPercentage / 100).toFixed(2)}$</p>
            <p>Stock: {product.stock}</p>
            <p>{product.warrantyInformation}</p>
            <p id="description">{product.description}</p>
            <input type="number" min="1" defaultValue="1" max={product.stock - 10 < 0 ? product.stock : 10} id="quantity" />
            <button onClick={() => dispatch(actionCreators.addToCart(product, document.getElementById("quantity").value))} disabled={product.stock <= 0}>Add to Cart</button>
            <button onClick={() => navigate('/cart')}>Go to Cart</button>
        </div>
    )
}
