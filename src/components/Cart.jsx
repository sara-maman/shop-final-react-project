import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { actionCreators } from "../redux/productsSlice";

function Cart() {
    const cart = useSelector(state => state.products.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const totalToPay = cart.reduce((total, product) => {
        const discountedPrice = product.price - product.price * product.discountPercentage / 100;
        return total + discountedPrice * product.quantity;
    }, 0);

    return (
        <div>
            <h2>Shopping Cart</h2>
            {cart.map(product => (
                <div>
                    <img src={product.thumbnail} alt={product.title} width="150" />
                    <h2>{product.title}</h2>
                    <p>Price: {(product.price - product.price * product.discountPercentage / 100).toFixed(2)}$</p>
                    <button onClick={() => navigate(`/product/${product.id}`)}>View Product</button>
                    <input type="number" min="1" defaultValue={product.quantity} max={product.stock - 10 < 0 ? product.stock : 10}
                        onChange={e => {
                            const quantity = Number(e.target.value);
                            if (quantity >= 1 && quantity <= product.stock && quantity < 10) dispatch(actionCreators.updateCartQuantity(product.id, quantity));
                        }} />
                    <button onClick={() => dispatch(actionCreators.removeFromCart(product.id))}>Remove</button>
                </div>
            ))}
            <h3>Total to pay: {totalToPay.toFixed(2)}$</h3>
            <button onClick={() => navigate('/')}>back to home</button>
            <button onClick={() => navigate(-1)}>Continue Shopping</button>
            {cart.length > 0 && <button onClick={() => navigate('/checkout')}>finish order</button>}
        </div>
    )
}

export default Cart;
