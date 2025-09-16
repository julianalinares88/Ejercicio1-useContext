import { useState } from 'react'
import './App.css'
import { NameProvider } from './contexts/NameContext';
import Header from './components/Header';
import Profile from './components/profile';
import Footer from './components/Footer';

function App() {
  return (
    <NameProvider>
      
        <Header />
        <Profile />
        <Footer />
      
    </NameProvider>
  );
}

export default App;
