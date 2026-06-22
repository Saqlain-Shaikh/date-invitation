import { useState } from "react";
import { Heart, Calendar, Clock, Pizza, IceCream, Coffee, Cake } from "lucide-react";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(1);
  const [noPos, setNoPos] = useState({ top: "55%", left: "55%" });
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedFood, setSelectedFood] = useState("");

  const moveNoButton = () => {
    const top = Math.floor(Math.random() * 70) + 10;
    const left = Math.floor(Math.random() * 70) + 10;
    setNoPos({ top: `${top}%`, left: `${left}%` });
  };

  const foods = [
    { name: "Pizza", icon: <Pizza /> },
    { name: "Ice Cream", icon: <IceCream /> },
    { name: "Coffee", icon: <Coffee /> },
    { name: "Cake", icon: <Cake /> },
  ];

  return (
    <div className="app">
      <div className="hearts">❤ ❤ ❤ ❤ ❤</div>

      {step === 1 && (
        <div className="card">
          <Heart className="main-icon" />
          <h1>Will you go on a date with me?</h1>
          <p>I promise it will be cute and memorable 💕</p>

          <button className="yes-btn" onClick={() => setStep(2)}>
            Yes 💖
          </button>

          <button
            className="no-btn"
            style={{ top: noPos.top, left: noPos.left }}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
          >
            No 😭
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <Calendar className="main-icon" />
          <h1>Pick a date</h1>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />

          <button
            className="yes-btn"
            disabled={!selectedDate}
            onClick={() => setStep(3)}
          >
            Next
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <Clock className="main-icon" />
          <h1>Choose time</h1>

          <div className="options">
            {["6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"].map((time) => (
              <button
                key={time}
                className={selectedTime === time ? "option active" : "option"}
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </button>
            ))}
          </div>

          <button
            className="yes-btn"
            disabled={!selectedTime}
            onClick={() => setStep(4)}
          >
            Next
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="card">
          <h1>What should we eat?</h1>

          <div className="food-grid">
            {foods.map((food) => (
              <button
                key={food.name}
                className={selectedFood === food.name ? "food active" : "food"}
                onClick={() => setSelectedFood(food.name)}
              >
                {food.icon}
                <span>{food.name}</span>
              </button>
            ))}
          </div>

          <button
            className="yes-btn"
            disabled={!selectedFood}
            onClick={() => setStep(5)}
          >
            Confirm
          </button>
        </div>
      )}

      {step === 5 && (
        <div className="card final-card">
          <Heart className="main-icon" />
          <h1>Yayyy! It’s a date 💖</h1>

          <p>
            Date: <b>{selectedDate}</b>
          </p>
          <p>
            Time: <b>{selectedTime}</b>
          </p>
          <p>
            Food: <b>{selectedFood}</b>
          </p>

          <h2>I can’t wait to see you 🥰</h2>

          <button className="yes-btn" onClick={() => setStep(1)}>
            Start Again
          </button>
        </div>
      )}
    </div>
  );
}