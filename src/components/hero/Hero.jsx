import React from "react";
import "./Hero.scss";
import "../../App.scss";
import hero from "../../../assets/photo.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__card">
          <div className="hero__body">
            <h1>Проектирование и установка систем видеонаблюдения</h1>
            <p>Защитите свой бизнес от неожиданных сбоев!</p>
          </div>
          <div className="hero__image">
            <img src={hero} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
