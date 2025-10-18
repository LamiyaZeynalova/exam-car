import React, { useState, useEffect } from "react";
import Road from "./Road";
import Player from "./Player";
import Enemy from "./Enemy";

export default function TrafficRacer() {
  const PLAYER_WIDTH = 70;
  const PLAYER_HEIGHT = 140;
  const ENEMY_WIDTH = 70;
  const ENEMY_HEIGHT = 140;

  const laneCount = 6;
  const laneWidth = window.innerWidth / laneCount;
  const lanePositions = Array.from(
    { length: laneCount },
    (_, i) => i * laneWidth + laneWidth / 2 - PLAYER_WIDTH / 2
  );

  const [playerX, setPlayerX] = useState(
    lanePositions[Math.floor(laneCount / 2)]
  );
  const [playerY, setPlayerY] = useState(
    window.innerHeight - PLAYER_HEIGHT - 150
  );

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const initialEnemies = [
    { lane: 0, y: -300, direction: 1, type: 1 },
    { lane: 2, y: -600, direction: 1, type: 2 },
    { lane: 3, y: window.innerHeight + 300, direction: -1, type: 1 },
    { lane: 5, y: window.innerHeight + 600, direction: -1, type: 2 },
  ];
  const [enemies, setEnemies] = useState(initialEnemies);

  // Player movement
  useEffect(() => {
    const handleKey = (e) => {
      if (gameOver) return;
      const currentLane = lanePositions.findIndex((pos) => pos === playerX);

      if (e.key === "ArrowLeft" && currentLane > 0) {
        setPlayerX(lanePositions[currentLane - 1]);
      } else if (e.key === "ArrowRight" && currentLane < laneCount - 1) {
        setPlayerX(lanePositions[currentLane + 1]);
      } else if (e.key === "ArrowUp") {
        setPlayerY((prev) => {
          let newY = prev - 40;
          if (newY + PLAYER_HEIGHT < 0) {
            // yuxarıdan çıxdı → aşağıdan girsin
            newY = window.innerHeight;
          }
          return newY;
        });
      } else if (e.key === "ArrowDown") {
        setPlayerY((prev) => {
          let newY = prev + 40;
          if (newY > window.innerHeight) {
            // aşağıdan çıxdı → yuxarıdan girsin
            newY = -PLAYER_HEIGHT;
          }
          return newY;
        });
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [playerX, gameOver]);

  // Enemy movement
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setEnemies((prev) =>
        prev.map((e) => {
          let newY = e.y + 10 * e.direction;
          if (e.direction === 1 && newY > window.innerHeight) {
            setScore((s) => s + 1);
            newY = -150 - Math.random() * 300;
          } else if (e.direction === -1 && newY + ENEMY_HEIGHT < 0) {
            setScore((s) => s + 1);
            newY = window.innerHeight + 150 + Math.random() * 300;
          }
          return { ...e, y: newY };
        })
      );
    }, 100);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Collision detection
  useEffect(() => {
    if (gameOver) return;
    const check = setInterval(() => {
      enemies.forEach((e) => {
        const enemyX = lanePositions[e.lane];
        const tolerance = 34;

        const overlapX =
          enemyX + tolerance < playerX + PLAYER_WIDTH - tolerance &&
          enemyX + ENEMY_WIDTH - tolerance > playerX + tolerance;

        const overlapY =
          e.y + ENEMY_HEIGHT - tolerance >= playerY + tolerance &&
          e.y + tolerance <= playerY + PLAYER_HEIGHT - tolerance;

        if (overlapX && overlapY) setGameOver(true);
      });
    }, 50);
    return () => clearInterval(check);
  }, [enemies, playerX, playerY, gameOver]);

  const restartGame = () => {
    setScore(0);
    setGameOver(false);
    setPlayerX(lanePositions[Math.floor(laneCount / 2)]);
    setPlayerY(window.innerHeight - PLAYER_HEIGHT - 150);
    setEnemies(initialEnemies.map((e) => ({ ...e, y: e.y })));
  };

  return (
    <div className="game">
      <Road>
        <Player x={playerX} y={playerY} />
        {enemies.map((e, i) => (
          <Enemy key={i} x={lanePositions[e.lane]} y={e.y} type={e.type} />
        ))}
      </Road>
      {/* Score */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 26,
          color: "#fff",
          fontWeight: "bold",
          textShadow: "2px 2px 5px rgba(0,0,0,0.8)",
        }}
      >
        Score: {score}
      </div>

      {/* Game Over */}
      {gameOver && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
          }}
        >
          <div
            style={{
              background: "#222",
              padding: "30px 50px",
              borderRadius: "15px",
              textAlign: "center",
              color: "#fff",
              boxShadow: "0px 0px 20px rgba(0,0,0,0.9)",
            }}
          >
            <h2
              style={{ fontSize: "36px", marginBottom: "20px", color: "red" }}
            >
              🚧 Game Over 🚧
            </h2>
            <p style={{ fontSize: "20px", marginBottom: "25px" }}>
              Your Score: <b>{score}</b>
            </p>
            <button
              onClick={restartGame}
              style={{
                padding: "10px 20px",
                fontSize: "18px",
                fontWeight: "bold",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#00b894",
                color: "white",
                cursor: "pointer",
              }}
            >
              🔄 Restart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
