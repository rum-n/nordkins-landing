import React from "react";
import { LanguageProvider } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Contrast from "./components/Contrast";
import Model from "./components/Model";
import Replaces from "./components/Replaces";
import Ownership from "./components/Ownership";
import Work from "./components/Work";
import Pricing from "./components/Pricing";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import "./App.css";

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="app-container">
        <Header />
        <main>
          <Hero />
          <Contrast />
          <Model />
          <Replaces />
          <Ownership />
          <Work />
          <Pricing />
          <CTA />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
