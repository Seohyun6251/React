import { useContext } from "react"
import { ThemeContext } from "./ThemaContext"
import { UserContext } from "./UserContext";

const Header = () => {
    const {dark} = useContext(ThemeContext);
    const {user,setUser} = useContext(UserContext);

    const onLogin = () =>{
        alert('login');
        setUser('홍길동')
    }
    const onLogout = () =>{
        if(window.confirm('Do you want Logout?')){
            setUser('');
        }
    }
    return (
        <div className={`header ${dark ? 'black' : 'gray'}`}>
            <h1>Welcome {user || '사용자'}</h1>
            {user ? <button onClick={onLogout}>로그아웃</button>:<button onClick={onLogin}>로그인</button>}
        </div>
    )
}
export default Header