import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { actionCreators } from "../redux/productsSlice";

function WishList() {
    const wishlist = useSelector((state) => state.products.wishlist);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <div>
            <h2>Wishlist</h2>
            {wishlist.map(product => (
                <div>
                    <img src={product.thumbnail} alt={product.title} width="150" />
                    <h2>{product.title}</h2>
                    <p>Price: {(product.price - product.price * product.discountPercentage / 100).toFixed(2)}$</p>
                    <button onClick={() => navigate(`/product/${product.id}`)}>View Product</button>
                    <button onClick={() => dispatch(actionCreators.setWishlist(product))}>Remove</button>
                    <button onClick={() => dispatch(actionCreators.addToCart(product, 1))}>Add to cart</button>
                </div>
            ))}
            <button onClick={() => navigate(-1)}>Continue Shopping</button>
        </div>
    )
}

export default WishList;
