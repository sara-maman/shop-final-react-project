import { useSelector } from "react-redux"
import { validCode, validName, validPhone } from "../hooks/useCheckOut"
import { useNavigate } from "react-router-dom"

function CheckOut() {
    const sendDetails = useSelector((state) => state.products.sendDetails)
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validName(sendDetails.name)) {
            alert("Please enter full name");
            return;
        }
        if (!validPhone(sendDetails.phone)) {
            alert("Invalid phone number");
            return;
        }
        if (!validCode(sendDetails.code)) {
            alert("Invalid zip code");
            return;
        }
        navigate("/checkout/payment")
    }

    if (sendDetails.name === null && sendDetails.phone === null &&
        sendDetails.email === null && sendDetails.city === null &&
        sendDetails.street === null && sendDetails.apartment === null &&
        sendDetails.code === null
    ) return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="full name" id="name" onChange={e => sendDetails.name = e.target.value} />
            <input type="text" placeholder="phone number" id="phone" onChange={e => sendDetails.phone = e.target.value} />
            <input type="email" placeholder="email" id="email" onChange={e => sendDetails.email = e.target.value} />
            <input type="text" placeholder="city" id="city" required onChange={e => sendDetails.city = e.target.value} />
            <input type="text" placeholder="street" id="street" required onChange={e => sendDetails.street = e.target.value} />
            <input type="number" placeholder="apartment number" id="apartment" min={1} onChange={e => sendDetails.apartment = e.target.value} />
            <input type="text" placeholder="zip code" id="code" onChange={e => sendDetails.code = e.target.value} />
            <input type="submit" value="submit" />
        </form>
    )

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={sendDetails.name} id="name" onChange={e => sendDetails.name = e.target.value} />
            <input type="text" value={sendDetails.phone} id="phone" onChange={e => sendDetails.phone = e.target.value} />
            <input type="email" value={sendDetails.email} id="email" onChange={e => sendDetails.email = e.target.value} />
            <input type="text" value={sendDetails.city} id="city" required onChange={e => sendDetails.city = e.target.value} />
            <input type="text" value={sendDetails.street} id="street" required onChange={e => sendDetails.street = e.target.value} />
            <input type="number" value={sendDetails.apartment} id="apartment" min={1} onChange={e => sendDetails.apartment = e.target.value} />
            <input type="text" value={sendDetails.code} id="code" onChange={e => sendDetails.code = e.target.value} />
            <input type="submit" value="submit" />
        </form>
    )
}

export default CheckOut
