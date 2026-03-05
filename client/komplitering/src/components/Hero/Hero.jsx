import "./Hero.css";

function Hero({ heroData }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <img
          src={heroData[0].image}
          className="logo"
          alt="Hero logo"
        />
        <div className="hero-info">
          <h1 className="hero-titel">{heroData[0].title}</h1>
          <p className="hero-text">{heroData[0].content}</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;