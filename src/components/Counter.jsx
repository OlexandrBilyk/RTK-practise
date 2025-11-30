import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, incrementByAmount } from "../redux/counter/counterSlice";
import { useState } from "react";

export default function Counter() {
    const count = useSelector((state) => state.counter.count)
    const dispatch = useDispatch()
    const [value, setValue] = useState("")

    return (
        <>
            <p>Count: {count}</p>
            <button type="button" onClick={() => dispatch(increment())}>add 1 </button>
            <button type="button" onClick={() => dispatch(decrement())}>subtract 1 </button>
            <input type="text" onChange={(e) => setValue(Number(e.target.value))} />
            <button type="button" onClick={() => {
                if (value) {
                    dispatch(incrementByAmount(value))
                }
            }}>add</button>
        </>
    )
}