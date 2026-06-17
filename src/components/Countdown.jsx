import { useEffect, useState } from "react";
import "./Countdown.css";

function Countdown() {
  const startDate = new Date("2025-07-05T00:00:00");

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - startDate;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
      );

      const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
      );

      const seconds = Math.floor(
        (diff / 1000) % 60
      );

      setTime({
        days,
        hours,
        minutes,
        seconds,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="countdown">
      <h2>❤️ Days Since We Met ❤️</h2>

      <div className="counter-grid">

        <div className="counter-box">
          <span>{time.days}</span>
          <p>Days</p>
        </div>

        <div className="counter-box">
          <span>{time.hours}</span>
          <p>Hours</p>
        </div>

        <div className="counter-box">
          <span>{time.minutes}</span>
          <p>Minutes</p>
        </div>

        <div className="counter-box">
          <span>{time.seconds}</span>
          <p>Seconds</p>
        </div>

      </div>
    </section>
  );
}

export default Countdown;