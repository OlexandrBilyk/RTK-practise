import { useDispatch, useSelector } from "react-redux"
import { togglelanguage } from "../redux/language/languageSlice"

export default function Language() {
    const language = useSelector((state) => state.language.language)
    const dispatch = useDispatch()
    return (
        <>
            <p>Current language: {language}</p>
            <button type="button" onClick={() => dispatch(togglelanguage())}>Change language</button>
        </>
    )
}