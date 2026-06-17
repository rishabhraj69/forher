import "./Timeline.css";

function Timeline() {
  const memories = [
    {
      date: "July 5, 2025",
      title: "Our First Long Call ❤️",
      desc: "57 minutes together.",
    },
    {
      date: "July 10, 2025",
      title: "3 Hour Call ☎️",
      desc: "One of our longest conversations.",
    },
    {
      date: "July 11, 2025",
      title: "6 Hour Call 💕",
      desc: "We kept talking and forgot time.",
    },
    {
      date: "July 13, 2025",
      title: "7 Hour Call ❤️",
      desc: "Our longest call together.",
    },
  ];

  return (
    <section className="timeline">
      <h2>Our Memories ❤️</h2>

      {memories.map((memory, index) => (
        <div className="memory-card" key={index}>
          <h3>{memory.title}</h3>
          <span>{memory.date}</span>
          <p>{memory.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default Timeline;