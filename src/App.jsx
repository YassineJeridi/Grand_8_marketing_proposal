import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import WhyUs from './components/WhyUs/WhyUs';
import MarketAnalysis from './components/MarketAnalysis/MarketAnalysis';
import Strategy from './components/Strategy/Strategy';
import Packages from './components/Packages/Packages';
import StreamingDashboard from './components/StreamingDashboard/StreamingDashboard';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <WhyUs />
      <MarketAnalysis />
      <Strategy />
      <Packages />
      <StreamingDashboard />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
