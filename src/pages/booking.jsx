import React, { useState } from 'react';
import './booking.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import Nav from '../components/layout/nav';

const Booking = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const ticket = location.state?.ticket;
  const quantity = location.state?.quantity || 1;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: ''
  });

  if (!ticket) {
    return (
      <div className="bookingerror">
        <h1>No ticket selected</h1>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const priceNumber = Number(ticket.price.replace(/[^0-9.]/g, ''));
  const total = priceNumber * quantity;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBooking = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert('Fill all fields');
      return;
    }

    setLoading(true);

    const { error } = await supabase.from('ticket_orders').insert([
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        title: ticket.title,
        price: ticket.price,
        quantity,
        total,
        image: ticket.image
      }
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="bookingpage">

      <Nav />

      <div className="bookinghhero">
        <div className="bookingherocontent">
          <h4>Complete Your Booking</h4>
          <p>
            Secure your seat for <span>{ticket.title}</span> and experience Egypt Fashion Week.
          </p>
        </div>
      </div>
      <div className="bookingcontainer">

        <div className="bookingevent">

          <img src={ticket.image} alt="" />

          <div className="bookingeventinfo">
            <h2 className='textalignn'>{ticket.title}</h2>
            <p>{ticket.description}</p>

            <div className="bookingfeatures">
              {ticket.features?.map((f, i) => (
                <span key={i}>✓ {f}</span>
              ))}
            </div>
          </div>

        </div>

        <div className="bookingcheckout">

          <h3>Your Details</h3>

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />
          <div className="bookingsummary">
            <p>{ticket.price} × {quantity}</p>
            <h2>${total}</h2>
          </div>

          {success && (
            <div className="bookingsuccess">
              Booking Confirmed ✔
            </div>
          )}

          <button
            className="bookingbtn"
            onClick={handleBooking}
            disabled={loading}
          >
            {loading ? 'PROCESSING...' : 'CONFIRM BOOKING'}
          </button>

        </div>

      </div>
    </div>
  );
};

export default Booking;