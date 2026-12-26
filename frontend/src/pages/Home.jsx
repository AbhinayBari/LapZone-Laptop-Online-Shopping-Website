import { Link } from "react-router-dom"

function Home() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Welcome to <span className="span">Asus</span> LapZone</h1>

          <h2>Find Your Perfect Laptop</h2>

          <p>
            Discover the latest laptops at the best prices.
            Choose your perfect laptop with Asus LapZone.
          </p>

          <Link to="/laptops" className="explore-btn">Explore Laptops</Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
