import "./Surprise.css";
import { useState } from "react";

function Surprise() {
  const [show, setShow] = useState(false);

  return (
    <section className="surprise">
      <h2>One Last Thing ❤️</h2>

      <p className="surprise-subtitle">
        Before you leave this page...
      </p>

      <button
        className="open-btn"
        onClick={() => setShow(true)}
      >
        Open My Heart ❤️
      </button>

      {show && (
        <div
          className="popup"
          onClick={() => setShow(false)}
        >
          <div
            className="popup-card"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>For My Mumma ❤️</h2>

            <p>
              I know you're angry, and honestly, I understand why.
            </p>

            <p>
              I've made situations harder than they needed to be.
            </p>

            <p>
              There is one thing I never want you to doubt.
            </p>

            <h3 className="love-line">
              I LOVE YOU SO MUCH ❤️
            </h3>

            <p>
              I am not leaving.
            </p>

            <p>
              Even when you're angry with me,
              I will still be here.
            </p>

            <h3 className="ending">
              Forever Yours ❤️ <br />
              Rishu
            </h3>

            <button
              className="close-btn"
              onClick={() => setShow(false)}
            >
              Close ❤️
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Surprise;