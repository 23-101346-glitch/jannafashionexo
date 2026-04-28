import React from 'react';
import './designers.css'

const Designers = (props) => {
    return ( <>
    <div className='disdiv'>
        <img className='dphoto' src={props.dphoto} alt="" />
        <h6 className='dtext'>{props.dtext}</h6>
    </div>
    </> );
}
 
export default Designers;