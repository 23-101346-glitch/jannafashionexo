import React from 'react';
import './arrowbt.css'

const Arrowbt = (props) => {
    return ( <>
        <div className='arrowbt'>
            <h6 className='arrowtext'>{props.arrr}</h6>
            <div className='arrow'></div>
        </div>
    </> );
}
 
export default Arrowbt;