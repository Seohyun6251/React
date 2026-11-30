import React, { useRef, useState } from 'react'
import '../Style03.css'

const InfoPage = () => {

    const [name, setName] = useState('');
    const [age, setAge] = useState();
    const nameRef = useRef(null);

    const onClick = () => {
        alert(`name:${name}, Age:${age}`);
        nameRef.current.focus();
    }
    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            onClick();
        }
    }

    return (
        <div className='box'>
            <h3>{`이름: ${name || '무기명'} | 나이:${age || 0}`}</h3>
            <input ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} onKeyDown={onKeyDown}
                placeholder='이름' type='text' /><br />
            <input value={age} onChange={(e) => setAge(e.target.value)} onKeyDown={onKeyDown} 
                placeholder='나이' type='number' step={1} /><br />
            <button onClick={onClick}>등록</button>
        </div>
    )
}
export default InfoPage