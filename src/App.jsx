import './App.css';
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import TopSpots from './TopSpots';

const App = () => {
  const [topSpots, setTopSpots] = useState([]);

  useEffect(() => {
    axios
      .get('https://ccc.helloworldbox.com/items/top_spots')
      .then(response => response.data.data)
      .then(data => setTopSpots(data));
    }, []);
     
  return (
    <div>
      <div className="container bg-light p-4 rounded my-5 w-50">
        <h1 className="text-center">San Diego Top Spots</h1>
        <p className="text-center">A list of the top 30 places to see in San Diego, California.</p>
      </div>
      <div className="container">
        <TopSpots spots={topSpots} />
      </div>
    </div>
  );
};

export default App;
