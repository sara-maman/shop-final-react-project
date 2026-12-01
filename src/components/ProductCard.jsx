import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { actionCreators } from "../redux/productsSlice";

export const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    return (
        <div className="product-card">
            <button onClick={() => dispatch(actionCreators.setWishlist(product))}>{product.isWished ? "❤️" : "🤍"}</button>
            <img src={product.thumbnail} alt={product.title} width="150" />
            <h2>{product.title}</h2>
            <p>Price: {(product.price - product.price * product.discountPercentage / 100).toFixed(2)}$</p>
            <button onClick={() => navigate(`/product/${product.id}`)}>View Product</button>
        </div>
    )
}
