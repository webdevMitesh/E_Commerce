import Hero from "../pages/Hero";
import Features from "./Features";
import Trending from "./Trending";

function Home() {
    return (
        <main className="home">

            {/* HERO SECTION */}
            <section className="home-section">
                <Hero />
            </section>

            {/* FEATURES */}
            <section className="home-section">
                <Features />
            </section>

            {/* TRENDING PRODUCTS */}
            <section className="home-section">
                <Trending />
            </section>

        </main>
    );
}

export default Home;