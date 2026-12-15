import React, { useState } from 'react';
import Products from './components/Products';
// import BookList from './components/BookList';
// import Weblist from './components/Weblist';
// import Btn from './components/Btn';
// import Btndec from './components/Btndec';

const App = () => {
  const [counter, setCounter] = useState(0);

  const handleIncrement = () => {
    setCounter((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCounter((prev) => Math.max(0, prev - 1));
  };

  return (
    <div>
      {/* 
      <h1>hello world</h1>
      <h3>{counter}</h3>
      <Btn onIncrement={handleIncrement} />
      <Btndec onDecrement={handleDecrement} /> 
      */}
      <Products />
    </div>
  );
};

export default App;