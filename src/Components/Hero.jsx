const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>DESIGNED FOR EVERYDAY SPEED</h1>
        <p>
          Fast,reliable, and sleek HP laptops made to keep up with your goals and deadlines
        </p>

        <div className="hero-btn">
          <button>Shop Now </button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icons">
            <img src="/images/amazon.png" alt="amazon-logo" />
            <img src="/images/flipkart.png" alt="flipkart-logo" />
          </div>
        </div>
      </div>
      <div>
        <img  className="hero-img" src="/images/HP.png" alt="hero-image" />
      </div>
    </main>
  );
};

export default HeroSection;
