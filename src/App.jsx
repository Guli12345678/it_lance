// import { useState } from "react";
import "./App.scss";
import Contact from "./components/contact/Contact.jsx";
import Feature from "./components/features/Feature.jsx";
import Header from "./components/header/Header.jsx";
import Hero from "./components/hero/Hero";
import Question from "./components/question/Question.jsx";
// import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Feature />
        <Question />
        <Contact />
      </main>
      {/* <Footer /> */}
    </>
  );
}

export default App;
