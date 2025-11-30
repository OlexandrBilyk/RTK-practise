import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, clearCart } from "../redux/cart/cartSlice";
import { useState } from "react";

export default function Cart() {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()
    const [value1, setValue1] = useState("")
    const [value2, setValue2] = useState("")

    return (
        <>
            <p>items:
                {items.map((el, i) => (
                    <li key={i}>
                        {el}
                    </li>
                ))}
            </p>
            <input type="text" onChange={(e) => setValue1(e.target.value)} />
            <button type="button" onClick={() => dispatch(addItem(value1))}>add item</button>
            <input type="text" onChange={(e) => setValue2(e.target.value)} />
            <button type="button" onClick={() => dispatch(removeItem(value2))}>remove item</button>
            <button type="button" onClick={() => dispatch(clearCart())}>Clear cart</button>
        </>
    )
}