import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../redux/theme/themeSlice"

export default function Theme() {
    const theme = useSelector((state) => state.theme.theme)
    const dispatch = useDispatch()


    return (
        <>
            <p>Current theme: {theme}</p>
            <button type="button" onClick={() => dispatch(toggleTheme())}>Change theme</button>
        </>
    )
}