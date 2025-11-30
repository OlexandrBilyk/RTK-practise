import { useSelector, useDispatch } from "react-redux"
import { addClick } from "../redux/click/clickSlice"

export default function Click() {
    const count = useSelector((state) => state.click.count)
    const dispatch = useDispatch()

    return (
        <>
            <p>Count: {count}</p>
            <button type="button" onClick={() => dispatch(addClick())}>Add</button>
        </>
    )
}