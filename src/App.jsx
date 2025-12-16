import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Values from './components/sections/Values';
import BusinessAreas from './components/sections/BusinessAreas';
import Services from './components/sections/Services';
import Advantage from './components/sections/Advantage';
import Leadership from './components/sections/Leadership';
import Partnerships from './components/sections/Partnerships';
import Footer from './components/layout/Footer';

const KnowMore = lazy(() => import('./components/sections/knowMore'));
const Contact = lazy(() => import('./components/sections/Contact'));

function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route
            path="/"
            element={
              <div className="App">
                <Hero />
                <About />
                <Values />
                <BusinessAreas />
                <Services />
                <Advantage />
                <Leadership />
                <Partnerships />
                <Contact />
              </div>
            }
          />
          <Route path="/know-more" element={<KnowMore />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}

export default App;