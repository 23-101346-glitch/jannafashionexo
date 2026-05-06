import React, { useState } from 'react';
import './ticcket.css';
import Ticket2 from './ticket2';
import ttt from '../../assets/tttttttttt2Container.png'

const Ticcket = (props) => {

  const [count, setCount] = useState(1); 

  return (
    <>
    <div className='bigdiv'>
          <div className='actualticket'>
        <Ticket2 
        tickpic2={ttt}
        efwtt='EFW'
        singelshow='SINGLE SHOW'
        efwtt2='EGYPT FASHION'
        singelshow2='WEEK 2026'/>
        <div className='infodivtt'>
          <h5 className='ttttitle'>{props.ticctitle}</h5>
          <p className='ticcp'>{props.ticcp}</p>

          <div className='yeelowdo'>
            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext1}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext2}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext3}</h5>
            </div>
          </div>

          <div className='ticcprice'>
                <h5 className='ticpriceee'>{props.ticprice}</h5>

                <div className='numberofticket'>
                    <button onClick={() => setCount(prev => Math.max(1, prev - 1))}>
                        −
                    </button>

                    <span>{count}</span>

                    <button onClick={() => setCount(prev => prev + 1)}>
                        +
                    </button>
                </div>
          </div>
          <button className='atc'>ADD TO CART</button>
        </div>

      </div>
      <div className='actualticket'>
        <Ticket2 
        tickpic2={ttt}
        efwtt='EFW'
        singelshow='SINGLE SHOW'
        efwtt2='EGYPT FASHION'
        singelshow2='WEEK 2026'/>
        <div className='infodivtt'>
          <h5 className='ttttitle'>{props.ticctitle}</h5>
          <p className='ticcp'>{props.ticcp}</p>

          <div className='yeelowdo'>
            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext1}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext2}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext3}</h5>
            </div>
          </div>

          <div className='ticcprice'>
                <h5 className='ticpriceee'>{props.ticprice}</h5>

                <div className='numberofticket'>
                    <button onClick={() => setCount(prev => Math.max(1, prev - 1))}>
                        −
                    </button>

                    <span>{count}</span>

                    <button onClick={() => setCount(prev => prev + 1)}>
                        +
                    </button>
                </div>
          </div>
          <button className='atc'>ADD TO CART</button>
        </div>

      </div>
      <div className='actualticket'>
        <Ticket2 
        tickpic2={ttt}
        efwtt='EFW'
        singelshow='SINGLE SHOW'
        efwtt2='EGYPT FASHION'
        singelshow2='WEEK 2026'/>
        <div className='infodivtt'>
          <h5 className='ttttitle'>{props.ticctitle}</h5>
          <p className='ticcp'>{props.ticcp}</p>

          <div className='yeelowdo'>
            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext1}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext2}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext3}</h5>
            </div>
          </div>

          <div className='ticcprice'>
                <h5 className='ticpriceee'>{props.ticprice}</h5>

                <div className='numberofticket'>
                    <button onClick={() => setCount(prev => Math.max(1, prev - 1))}>
                        −
                    </button>

                    <span>{count}</span>

                    <button onClick={() => setCount(prev => prev + 1)}>
                        +
                    </button>
                </div>
          </div>
          <button className='atc'>ADD TO CART</button>
        </div>

      </div>
      <div className='actualticket'>
        <Ticket2 
        tickpic2={ttt}
        efwtt='EFW'
        singelshow='SINGLE SHOW'
        efwtt2='EGYPT FASHION'
        singelshow2='WEEK 2026'/>
        <div className='infodivtt'>
          <h5 className='ttttitle'>{props.ticctitle}</h5>
          <p className='ticcp'>{props.ticcp}</p>

          <div className='yeelowdo'>
            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext1}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext2}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext3}</h5>
            </div>
          </div>

          <div className='ticcprice'>
                <h5 className='ticpriceee'>{props.ticprice}</h5>

                <div className='numberofticket'>
                    <button onClick={() => setCount(prev => Math.max(1, prev - 1))}>
                        −
                    </button>

                    <span>{count}</span>

                    <button onClick={() => setCount(prev => prev + 1)}>
                        +
                    </button>
                </div>
          </div>
          <button className='atc'>ADD TO CART</button>
        </div>

      </div>
      <div className='actualticket'>
        <Ticket2 
        tickpic2={ttt}
        efwtt='EFW'
        singelshow='SINGLE SHOW'
        efwtt2='EGYPT FASHION'
        singelshow2='WEEK 2026'/>
        <div className='infodivtt'>
          <h5 className='ttttitle'>{props.ticctitle}</h5>
          <p className='ticcp'>{props.ticcp}</p>

          <div className='yeelowdo'>
            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext1}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext2}</h5>
            </div>

            <div className='yelchild'>
              <div className='yellowdot'></div>
              <h5 className='yellowtext'>{props.yelltext3}</h5>
            </div>
          </div>

          <div className='ticcprice'>
                <h5 className='ticpriceee'>{props.ticprice}</h5>

                <div className='numberofticket'>
                    <button onClick={() => setCount(prev => Math.max(1, prev - 1))}>
                        −
                    </button>

                    <span>{count}</span>

                    <button onClick={() => setCount(prev => prev + 1)}>
                        +
                    </button>
                </div>
          </div>
          <button className='atc'>ADD TO CART</button>
        </div>

      </div>
    </div>
    </>
  );
};

export default Ticcket;