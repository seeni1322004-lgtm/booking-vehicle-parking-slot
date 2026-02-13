import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import SlotList from './components/SlotList';
import BookingForm from './components/BookingForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SlotList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book/:id" element={<BookingForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
