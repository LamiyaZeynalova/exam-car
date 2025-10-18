import React from "react";
import enemy1 from "../assets/images/car_1.png";
import enemy2 from "../assets/images/car_2.png";

export default function Enemy({ x, y, type }) {
  const img = type === 1 ? enemy1 : enemy2;
  return (
    <img
      src={img}
      alt="Enemy"
      className="enemy"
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