import React from 'react';
import './wte.css'

const Wte = (props) => {
    return ( <>
    <div className='wted2'>
        <img className='iconwte' src={props.wte} alt="" />
        <h3 className='wtetext'>{props.wtet}</h3>
        <p className='wtep'>{props.wtep}</p>
    </div>
    </> );
}
 
export default Wte;