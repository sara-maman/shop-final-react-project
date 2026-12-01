import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { validCard, validExpiry } from "../hooks/useCheckOut"
import { useNavigate } from "react-router-dom";
import { actionCreators } from "../redux/productsSlice";

function Payment() {
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const [send, setSend] = useState("regular send");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const details = useSelector((state) => state.products);
    const cart = details.cart;

    const totalToPay = cart.reduce((total, product) => {
        const discountedPrice = product.price - product.price * product.discountPercentage / 100;
        return total + discountedPrice * product.quantity;
    }, 0);

    const regular = totalToPay >= 100 ? 0 : 10;
    const shipping = send === "speed send" ? 25 : regular;
    const total = totalToPay + shipping;

    const handleChange = (e) => {
        let value = e.target.value.replace(/\D/g, "");
        value = value.slice(0, 16);
        value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
        setCardNumber(value);
    }

    const handleExpiryChange = (e) => {
        let value = e.target.value.replace(/\D/g, "").slice(0, 4);
        if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
        setExpiry(value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validCard(cardNumber)) {
            alert("Card number must contain exactly 16 digits");
            return;
        }
        if (!validExpiry(expiry)) {
            alert("Invalid expiry date");
            return;
        }
        alert("Payment successful");
        dispatch(actionCreators.clearCart());
        navigate("/")
    }

    return (
        <div>
            <h3>select a shipping method</h3>
            <label htmlFor="">
                <input type="radio" name="send" value="regular send" checked={send === "regular send"} onChange={e => setSend(e.target.value)} defaultChecked />
                regular send {regular}
            </label>
            <label htmlFor="">
                <input type="radio" name="send" value="speed send" checked={send === "speed send"} onChange={e => setSend(e.target.value)} />
                speed send 25
            </label>
            <h2>Final amount to pay: {total}</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Cardholder's Name" id="name" />
                <input type="text" placeholder="card number" id="numCard" value={cardNumber} onChange={handleChange} maxLength={19} inputMode="numeric" />
                <input type="text" placeholder="MM/YY" id="expiry" value={expiry} onChange={handleExpiryChange} maxLength={5} inputMode="numeric" />
                <input type="text" placeholder="cvv" id="cvv" maxLength={4} minLength={3} />
                <input type="submit" id="submit" />
            </form>
        </div>
    )
}

export default Payment
