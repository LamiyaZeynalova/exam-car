import React from "react";
import roadImg from "../assets/images/road_img.webp";

export default function Road({ children }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        backgroundImage:` url(${roadImg})`,
        backgroundRepeat: "repeat-y",
        backgroundSize: "cover",
        zIndex: 1,
      }}
    >
      {children}
    </div>
  );
}