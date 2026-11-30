import { ThemeContext, } from "./ThemaContext"
import { useContext } from "react"

const Footer = () => {
    const { dark, setDark } = useContext(ThemeContext);

    return (
        <div className={`footer ${dark ? 'black' : 'gray'}`}>
            <button onClick={() => setDark(!dark)}>
                {dark ? 'Light Mode' : 'Dark Mode'}
            </button>
        </div>
    )
}
export default Footer