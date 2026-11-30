import React from 'react'
import { ColorContext } from './ColorContext';
import { useContext } from 'react';
const ColorSelect = () => {
    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet', 'pink', 'brown'];
    const { dispatch } = useContext(ColorContext);
    const onLeft = (color) => {
        dispatch({ type: 'big', color: color });
    }
    const onLight = (e,color) =>{
        dispatch({type:'small', color: color})
        e.preventDefault();
    }
    return (
        <div>
            <h2>색상을 선택하세요.</h2>
            <div style={{ display: 'flex' }}>
                {colors.map(color =>
                    <div onClick={()=> onLeft(color)}
                        onContextMenu={(e) => onLight(e, color)}
                        key={color} style={{ background: color, width: '30px', height: '30px', cursor: 'pointer' }} />
                )}
            </div>
        </div>
    )
}

export default ColorSelect
