import React from 'react';
import './sch.css'
import Schdate from './schdate';

const Shc = (props) => {
    return ( <>
    <div className='schdiv'>
        <div className='schd2'>
            <div className='scht'>
                <h4>{props.month1}</h4>
                <p className='wed'>{props.wed1}</p>
            </div>
            <div className='scchdiv'>
               <Schdate 
               schdate='14:00'
               n1='AMINA KHALIL'
               n2='Desert Bloom SS26'
               placetext='main hall'/>
                <Schdate 
               schdate='16:00'
               n1='HASSAN BOUTIQUE'
               n2='Metropolitan Nights'
               placetext='main hall'/>
               <Schdate 
               schdate='18:00'
               n1='NOUR DESIGNS'
               n2='Silk Road'
               placetext='Grand Stage'/>
            </div>
        </div>
    </div>
   <div className='schdiv'>
        <div className='schd2'>
            <div className='scht'>
                <h4>{props.month2}</h4>
                <p className='wed'>{props.wed2}</p>
            </div>
            <div className='scchdiv'>
               <Schdate 
               schdate='14:00'
               n1='ZARA ATELIER'
               n2='Modern Heritage'
               placetext='main hall'/>
                <Schdate 
               schdate='16:00'
               n1='KARIM COUTURE'
               n2='Gold Dusts'
               placetext='main hall'/>
               <Schdate 
               schdate='18:00'
               n1='LAYLA STUDIO'
               n2='Ethereal'
               placetext='Grand Stage'/>
            </div>
        </div>
    </div>
     <div className='schdiv'>
        <div className='schd2'>
            <div className='scht'>
                <h4>{props.month3}</h4>
                <p className='wed'>{props.wed3}</p>
            </div>
            <div className='scchdiv'>
               <Schdate 
               schdate='14:00'
               n1='OMAR FASHION HOUSE'
               n2='Midnight Luxe'
               placetext='main hall'/>
                <Schdate 
               schdate='16:00'
               n1='FATIMA ELEGANCE'
               n2='White Canvas'
               placetext='main hall'/>
               <Schdate 
               schdate='18:00'
               n1='YASMIN HAUTE'
               n2='Royal Statement'
               placetext='main hall'/>
            </div>
        </div>
    </div>
     <div className='schdiv'>
        <div className='schd2'>
            <div className='scht'>
                <h4>{props.month4}</h4>
                <p className='wed'>{props.wed4}</p>
            </div>
            <div className='scchdiv'>
               <Schdate 
               schdate='14:00'
               n1='SARA ATELIER'
               n2='Emerald Dreams'
               placetext='main hall'/>
                <Schdate 
               schdate='16:00'
               n1='MALIK DESIGNSL'
               n2='Timepiece'
               placetext='main hall'/>
               <Schdate 
               schdate='18:00'
               n1='RANA COUTURE'
               n2='Luxe Minimal'
               placetext='main hall'/>
            </div>
        </div>
    </div>
    </> );
}
 
export default Shc;