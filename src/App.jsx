function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Space Debris Awareness</p>
          <h1>Our Orbit Is Crowded — It’s Time to Act</h1>
          <p>
            Space debris is a growing threat to satellites, spacecraft, and the future of space travel.
            Learn why it matters and how we can reduce the clutter in Earth's orbit.
          </p>
          <a href="#learn-more" className="cta-button">
            Learn More
          </a>
        </div>
      </header>

      <main>
        <section id="learn-more" className="section">
          <h2>Why Space Debris Matters</h2>
          <p>
            Every year, thousands of fragments from old satellites and rocket stages
            circle the Earth at high speed. Even tiny pieces can damage working spacecraft
            and make space travel more dangerous.
          </p>
          <div className="cards">
            <article className="card">
              <h3>Fast-moving fragments</h3>
              <p>Objects travel faster than a bullet, so collisions release a lot of energy.</p>
            </article>
            <article className="card">
              <h3>Growing population</h3>
              <p>There are over 30,000 trackable pieces of debris and millions of smaller objects.</p>
            </article>
            <article className="card">
              <h3>Risk to satellites</h3>
              <p>Damage to weather, navigation, and communications satellites impacts life on Earth.</p>
            </article>
          </div>
        </section>

        <section className="section alt">
          <h2>Causes of Orbital Pollution</h2>
          <ul>
            <li>Retired satellites left in orbit</li>
            <li>Rocket bodies and discarded components</li>
            <li>Breakups from collisions and explosions</li>
          </ul>
        </section>

        <section className="section">
          <h2>How We Can Help</h2>
          <div className="grid">
            <article>
              <h3>Design for removal</h3>
              <p>New satellites can be built with deorbit plans or reusable systems.</p>
            </article>
            <article>
              <h3>Track debris</h3>
              <p>Improved monitoring helps avoid collisions and keep orbital paths safe.</p>
            </article>
            <article>
              <h3>Support cleanup</h3>
              <p>Innovations like nets, tethers, and robotic capture can remove old debris.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          Space debris awareness begins with people like you. Share what you learned and
          help protect the orbital environment for future missions.
        </p>
      </footer>
    </div>
  );
}

export default App;
