import React from "react";
import { Link } from "react-router-dom";
import bgVideo from "../../../../public/car_video.mp4"

const Home = () => {
  return (
    <section className="home">
      <video autoPlay muted loop playsInline  className="video">
        <source src={bgVideo}/>
      </video>
      <div className="container">
        <div className="row">
          <Link to={"/car-game"} className="link">Get Starting...</Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
