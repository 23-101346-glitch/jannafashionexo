import React from 'react';
import './ticket2.css'

const Ticket2 = (props) => {
    return ( <>
    <div className='ticket2'>
       <img className='tickpic2' src={props.tickpic2} alt="" />
       <div className='polka'>
        <div className='efwdiv'>
            <div className='efwdiv2'>
                <h5 className='efww'>{props.efwtt}</h5>
                <h5 className='singleshow'>{props.singelshow}</h5>
            </div>
            <div className='efwdiv2'>
                <h5 className='singleshow'>{props.efwtt2}</h5>
                <h5 className='singleshow'>{props.singelshow2}</h5>
            </div>
        </div>
       </div>
    </div>

    </> );
}
 
export default Ticket2;