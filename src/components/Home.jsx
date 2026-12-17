
function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">
        <h3>Hello, I'm</h3>

        <h1>Shibin Hanna Rajan</h1>

        <h2>Frontend Developer</h2>

        <p>
          I am passionate about web development.
          I enjoy creating modern and responsive
          websites using React.js.
        </p>

        <a href="#contact">
          <button>Contact Me</button>
        </a>
      </div>

      <div className="home-image">
        <img
          src="/profile.jpg"
          alt="My profile"
        />
      </div>

    </section>
  );
}

export default Home;
