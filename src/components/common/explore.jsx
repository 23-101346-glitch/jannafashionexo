import React from 'react';
import './explore.css';
import { useNavigate } from 'react-router-dom';

const Explore = (props) => {
  const navigate = useNavigate();

  return (
    <button 
      className='explorebt' 
      onClick={() => navigate('/home')}
    >
      {props.exp}
    </button>
  );
};

export default Explore;