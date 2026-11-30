//JSX 요소에 직접 스타일을 적용하는 인라인 방식, 
//className으로 스타일을 적용해 본다.
//----------------------------------------
import '../Style01.css'

const StylePage = () => {
    const style = {
        fontSize:'30px',
        fontFamily:'돋음체',
        color:'red'
    }
    return (
        <div className='box'>
            <h1>안녕 리액트!</h1>
            <h2>저는 이서현입니다.</h2>
            <h3>만나서 반갑습니다.</h3>
        </div>
    )
}
export default StylePage