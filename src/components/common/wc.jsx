import React from 'react';
import './wc.css'


const Wc = (props) => {
    return ( <>
    <div className='wcd1'>
        <div className='yellowthing'></div>
        <div className='wcc'>
            <h5 className='wcp1'>{props.wcp1}</h5>
            <h5 className='wcp2'>{props.wcp2}</h5>
        </div>
    </div>
    </> );
}
 
export default Wc ;