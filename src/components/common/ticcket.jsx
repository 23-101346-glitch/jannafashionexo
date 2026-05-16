import React, { useEffect, useState } from 'react';
import './ticcket.css';
import Ticket2 from './ticket2';
import { supabase } from '../../supabase';
import { useNavigate } from 'react-router-dom';

import ttt from '../../assets/tttttttttt2Container.png';
import ttt1 from '../../assets/efw1.jpg';
import ttt2 from '../../assets/efw2.jpg';
import ttt3 from '../../assets/efw3.jpg';
import ttt4 from '../../assets/efw4.jpg';
import ttt5 from '../../assets/efw5.jpg';
import ttt6 from '../../assets/efw6.jpg';

const imageMap = {
  "tttttttttt2Container.png": ttt,
  "efw1.jpg": ttt1,
  "efw2.jpg": ttt2,
  "efw3.jpg": ttt3,
  "efw4.jpg": ttt4,
  "efw5.jpg": ttt5,
  "efw6.jpg": ttt6
};

const Ticcket = () => {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [counts, setCounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      const { data, error } = await supabase
        .from('tickets')
        .select('*');

      if (error) {
        console.error(error);
        return;
      }

      setTickets(data || []);
      setCounts(Array(data.length).fill(1));
      setLoading(false);
    };

    fetchTickets();
  }, []);

  const increase = (index) => {
    setCounts(prev =>
      prev.map((item, i) => (i === index ? item + 1 : item))
    );
  };

  const decrease = (index) => {
    setCounts(prev =>
      prev.map((item, i) =>
        i === index ? Math.max(1, item - 1) : item
      )
    );
  };

  const handleBooking = (ticket, index) => {
    navigate('/booking', {
      state: {
        ticket: {
          ...ticket,
          image: imageMap[ticket.image] // ensure correct image
        },
        quantity: counts[index]
      }
    });
  };

  if (loading) {
    return <p style={{ color: 'white' }}>Loading tickets...</p>;
  }

  return (
    <div className='bigdiv'>

      {tickets.map((ticket, index) => (

        <div className='actualticket' key={ticket.id}>

          <Ticket2
            tickpic2={imageMap[ticket.image]}
            efwtt='EFW'
            singelshow={ticket.type}
            efwtt2='EGYPT FASHION'
            singelshow2='WEEK 2026'
          />

          <div className='infodivtt'>

            <h5 className='ttttitle'>
              {ticket.title}
            </h5>

            <p className='ticcp'>
              {ticket.description}
            </p>

            <div className='yeelowdo'>
              {ticket.features?.map((feature, i) => (
                <div className='yelchild' key={i}>
                  <div className='yellowdot'></div>
                  <h5 className='yellowtext'>
                    {feature}
                  </h5>
                </div>
              ))}
            </div>

            <div className='ticcprice'>

              <h5 className='ticpriceee'>
                {ticket.price}
              </h5>

              <div className='numberofticket'>

                <button onClick={() => decrease(index)}>
                  −
                </button>

                <span>{counts[index]}</span>

                <button onClick={() => increase(index)}>
                  +
                </button>

              </div>
            </div>

            <button
              className='atc'
              onClick={() => handleBooking(ticket, index)}
            >
              ADD TO CART
            </button>

          </div>
        </div>

      ))}

    </div>
  );
};

export default Ticcket;