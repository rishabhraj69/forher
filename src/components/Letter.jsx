import "./Letter.css";
import { useState } from "react";

function Letter() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <section className="letter">
      <div className="letter-card">

        <h2>A Letter For You ❤️</h2>

        <p>Dear Alena,</p>

        <p>
          Every call, every message, every memory we created together
          became a part of my life that I never want to lose.
        </p>

        <p>
          Thank you for making ordinary days feel special.
          Thank you for the laughs, the late-night talks,
          and the moments that still make me smile.
        </p>

        <p>
          No matter what happens, these memories will always
          remain beautiful to me.
        </p>

        <button
          className="secret-btn"
          onClick={() => setShowMessage(true)}
        >
          Open My Secret Message 💌
        </button>

        {showMessage && (
          <div className="secret-message">
            <h3>❤️ Secret Message ❤️</h3>

            <p>
              Dear Alena,

I know you're angry, and honestly, I understand why.

The truth is, this isn't about one mistake. It's about me repeatedly messing up situations that didn't need to become complicated. Every time something went wrong, you had to deal with the frustration that came with it, and that's unfair.

I'm not writing this to make excuses or to convince you that I'm right. I'm writing this because I know my actions have hurt you, and I take responsibility for that.

You have every right to be upset with me. If I were in your place, I probably would be too.

What hurts me most is not the argument itself, but the thought that I disappointed someone who means so much to me. You deserved better understanding, better communication, and better behavior from me.

I can't change what has already happened, and I know a message alone won't instantly fix everything. But I want you to know that I genuinely regret the situations I created and the stress they caused you.

No matter how angry you are right now, I will always be grateful for every memory, every laugh, every conversation, and every moment we shared.

❤️ I love you so much, Mumma.

More than I can properly put into words. No argument, misunderstanding, or bad situation can change that.

I am not leaving. I will always be here for you. Even when you're angry with me, even when things are difficult, and even when I make mistakes.

My feelings for you don't disappear when things get tough.

I'm sorry for making things harder when I should have been making them easier.

Take all the time you need. I just hope that one day you'll be able to look at me and see someone who learned from his mistakes instead of repeating them.

I love you, Mumma.
Today, tomorrow, and every day after that. ❤️

Forever Yours,
Rishu ❤️
            </p>

            <p>
              Thank you for every smile, every laugh,
              every late-night conversation, and every moment
              that made my days brighter.
            </p>

            <button
              className="close-btn"
              onClick={() => setShowMessage(false)}
            >
              Close ❤️
            </button>
          </div>
        )}

        <p className="quote">
          "Some memories fade with time,
          but you will always remain special."
        </p>

        <h3 className="signature">
          Forever Yours ❤️
        </h3>

        <span className="author">
          — Rishu
        </span>

      </div>
    </section>
  );
}

export default Letter;