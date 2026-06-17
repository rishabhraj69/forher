import "./Hero.css";
import { useRef, useState } from "react";

import hero from "../assets/photos/kiss.png";
import song from "../assets/music/song 1.mp3";

function Hero() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.7),
          rgba(0,0,0,0.85)
        ), url(${hero})`,
      }}
    >
      <div className="overlay">
        <h3>For My Mumma ❤️</h3>

        <h1>Alena Mishra</h1>

        <p>
          Every memory on this page reminds me
          how special you are.
        </p>

        <button
          className="story-btn"
          onClick={() =>
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            })
          }
        >
          Our Story ❤️
        </button>

        <button
          className="music-btn"
          onClick={toggleMusic}
        >
          {playing ? "⏸ Pause Our Song" : "🎵 Play Our Song"}
        </button>

        <p className="hero-quote">
          "No matter how many times I mess things up,
          my heart still chooses you every single day ❤️"
        </p>

        <audio
          ref={audioRef}
          loop
          onEnded={() => setPlaying(false)}
        >
          <source src={song} type="audio/mpeg" />
        </audio>
      </div>
    </section>
  );
}

export default Hero;