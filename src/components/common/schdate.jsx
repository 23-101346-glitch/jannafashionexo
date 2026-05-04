import React from 'react';
import './schdate.css'

const Schdate = (props) => {
    return ( <>
     <div className='ttschdivbt'>
                    <div className='dateee'>{props.schdate}</div>
                    <div className='schnameediv'>
                        <h5 className='n1'>{props.n1}</h5>
                        <h5 className='n1'>{props.n2}</h5>
                    </div>
                    <div className='place'>
                        <div className='placediv'></div>
                        <h5 className='placetext'>{props.placetext}</h5>
                    </div>
                </div>
    </> );
}
 
export default Schdate;