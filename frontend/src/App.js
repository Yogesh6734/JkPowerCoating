import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import HSNSection from "./components/HSNSection";
import ContactSidebar from "./components/ContactSidebar";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <ProductGrid />
              <AboutSection />
              <ServicesSection />
              <HSNSection />
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <ContactSidebar />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
