import { useSelector, useDispatch } from "react-redux";
import { setName } from "../redux/form/formSlice";

export default function Form() {
    const name = useSelector((state) => state.form.name)
    const dispatch = useDispatch()

    return (
        <>
            <p>Current text: {name}</p>
            <input type="text" value={name} onChange={(e) => dispatch(setName(e.target.value))} />
        </>
    )
} 