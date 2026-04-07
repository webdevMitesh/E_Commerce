import "../assets/css/Hero.css";
import car from "../assets/images/car.png";
import { useNavigate } from "react-router-dom";

function Hero() {
    const navigate = useNavigate();

    return (
        <section className="hero">
            <div className="hero-container">

                {/* LEFT CONTENT */}
                <div className="hero-text">
                    <h1 className="hero-title">Jacobline</h1>
                    <h2 className="hero-subtitle">Masterpiece Collection</h2>

                    <p className="hero-description">
                        Discover premium quality products crafted with perfection.
                        Elevate your lifestyle with our exclusive collection.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="hero-btn primary"
                            onClick={() => navigate("/shop")}
                        >
                            Shop Now →
                        </button>

                        <button
                            className="hero-btn secondary"
                            onClick={() => navigate("/")}
                        >
                            Explore
                        </button>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="hero-image">
                    <img
                        src={car}
                        alt="Premium product showcase"
                        loading="lazy"
                    />
                </div>

            </div>
        </section>
    );
}

export default Hero;