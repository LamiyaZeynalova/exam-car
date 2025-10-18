import React from "react";
import playerImg from "../assets/images/my_car_3.png";

export default function Player({ x, y }) {
  return (
    <img
      src={playerImg}
      alt="Player"
      className="player"
      style={{
        left: x,
        top: y,
        position: "absolute",
        width: "150px",
        height: "250px",
        zIndex: 10,
      }}
    />
  );
}