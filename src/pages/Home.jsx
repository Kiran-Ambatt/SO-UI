import "./CSS/Home.css";
import { Link } from "react-router-dom";
import productImage from "../assets/SOProduct2.png";

function Home() {
  return (
    <main className="so-home">
      {/* HERO SECTION */}
      <section className="so-hero">
        <div className="so-hero-content">
          <span className="so-eyebrow">
            SAHYADRI Origins
            <span className="so-gold-dot"> ✦ </span>
            AUTHENTIC MALNAD BLACK PEPPER
          </span>

          <h1>
            A Legacy Grown
            <br />
            in the <span>Western Ghats.</span>
          </h1>

          <div className="so-hero-divider"></div>

          <p className="so-hero-description">
            From the rain-kissed landscapes of Karnataka comes the distinctive
            character of Malnad Black Pepper. Naturally nurtured, carefully
            harvested and prepared with care.
          </p>

          <div className="so-hero-actions">
            <Link to="/Products" className="so-btn-gold">
              Explore Our Pepper <span>→</span>
            </Link>

            <a href="#our-origin" className="so-btn-text">
              Discover Our Story
            </a>
          </div>

          <div className="so-hero-bottom">
            <span>HOME GROWN IN THE WESTERN GHATS</span>
            <span>KARNATAKA, INDIA</span>
          </div>
        </div>

        <div className="so-hero-product">
          <div className="so-product-frame">
            <span className="so-frame-label">THE ORIGINAL</span>

            <img
              src={productImage}
              alt="Sahyadri Origins Malnad Black Pepper 100g"
            />

            <div className="so-product-caption">
              <span>SAHYADRI Origins</span>
              <span>100 GM · BLACK PEPPER</span>
            </div>
          </div>

          <div className="so-hero-side-text">
            ROOTED IN NATURE · INSPIRED BY TRADITION
          </div>
        </div>
      </section>

      {/* BRAND PROMISE STRIP */}
      <section className="so-promise">
        <div className="so-promise-item">
          <span>01</span>
          <div>
            <h3>Western Ghats Origin</h3>
            <p>Rooted in the landscapes of Karnataka.</p>
          </div>
        </div>

        <div className="so-promise-item">
          <span>02</span>
          <div>
            <h3>Single Origin</h3>
            <p>Celebrating the character of Malnad.</p>
          </div>
        </div>

        <div className="so-promise-item">
          <span>03</span>
          <div>
            <h3>Sun-Dried</h3>
            <p>Prepared with care and attention.</p>
          </div>
        </div>

        <div className="so-promise-item">
          <span>04</span>
          <div>
            <h3>Farmer Hand-Cleaned</h3>
            <p>Carefully cleaned and hygienically packed.</p>
          </div>
        </div>
      </section>

      {/* ORIGIN SECTION */}
      <section className="so-origin" id="our-origin">
        <div className="so-origin-image">
          <img
            src="/images/western-ghats.webp"
            alt="Green landscapes of the Western Ghats in Karnataka"
          />

          <div className="so-image-overlay">
            <span>OUR HOMELAND</span>
            <h3>The Western Ghats</h3>
            <p>Karnataka, India</p>
          </div>
        </div>

        <div className="so-origin-content">
          <span className="so-section-label">OUR LAND. OUR HERITAGE.</span>

          <h2>
            Where the Mountains
            <br />
            Meet the <span>Coast.</span>
          </h2>

          <p>
            In the southern part of coastal Karnataka lies Dakshina Kannada,
            historically known as South Canara. A land of remarkable contrasts,
            where the Arabian Sea meets rolling hills, fertile valleys and the
            lush foothills of the Western Ghats.
          </p>

          <p>
            Shaped by the monsoon and surrounded by abundant greenery, this
            region has a deep connection with agriculture and spice cultivation.
            It is from this distinctive landscape that the story of Sahyadri
            Origins begins.
          </p>

          <div className="so-origin-location">
            <span>OUR ROOTS</span>
            <strong>Dakshina Kannada</strong>
            <span>South Canara · Karnataka · India</span>
          </div>
        </div>
      </section>

      {/* CLIMATE SECTION */}
      <section className="so-climate">
        <div className="so-climate-image">
          <img
            src="/images/malnad-greenery.jpg"
            alt="Lush green Malnad landscape during the monsoon"
          />
        </div>

        <div className="so-climate-content">
          <span className="so-section-label">NATURE'S PERFECT SETTING</span>

          <h2>
            Nurtured by Rain.
            <br />
            Enriched by the Land.
          </h2>

          <p>
            The Western Ghats are known for their abundant monsoon rainfall,
            warm tropical conditions and vibrant greenery. These natural
            surroundings create a favourable environment for black pepper
            cultivation.
          </p>

          <p>
            From the gentle slopes to the lush agricultural landscapes of
            Malnad, nature plays an important role in the journey of every
            peppercorn.
          </p>

          <div className="so-climate-facts">
            <div>
              <span>01</span>
              <strong>Monsoon Rains</strong>
              <p>Seasonal rainfall and refreshing greenery.</p>
            </div>

            <div>
              <span>02</span>
              <strong>Tropical Climate</strong>
              <p>Warm, humid conditions suited to pepper vines.</p>
            </div>

            <div>
              <span>03</span>
              <strong>Rich Landscapes</strong>
              <p>Hills, valleys and thriving vegetation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FARM TO PACK */}
      <section className="so-process">
        <div className="so-process-heading">
          <span className="so-section-label">FROM OUR FARMS TO YOUR HOME</span>

          <h2>
            Every Peppercorn
            <br />
            Has a <span>Story.</span>
          </h2>

          <p>
            Behind every pack is a journey shaped by nature, the care of farmers
            and thoughtful preparation.
          </p>
        </div>

        <div className="so-process-grid">
          <article className="so-process-card">
            <div className="so-process-number">01</div>

            <div className="so-process-icon">🌱</div>

            <h3>Home Grown</h3>

            <p>
              Grown by farmers in the Western Ghats, with care for the land and
              its natural surroundings.
            </p>
          </article>

          <article className="so-process-card">
            <div className="so-process-number">02</div>

            <div className="so-process-icon">🌿</div>

            <h3>Carefully Harvested</h3>

            <p>
              Pepper clusters are carefully harvested at the appropriate stage
              of maturity.
            </p>
          </article>

          <article className="so-process-card">
            <div className="so-process-number">03</div>

            <div className="so-process-icon">☀</div>

            <h3>Sun-Dried & Hand-Cleaned</h3>

            <p>
              Naturally sun-dried and carefully hand-cleaned by farmers to
              remove unwanted impurities.
            </p>
          </article>

          <article className="so-process-card">
            <div className="so-process-number">04</div>

            <div className="so-process-icon">✦</div>

            <h3>Hygienically Packed</h3>

            <p>
              Carefully packed with attention to cleanliness and quality, ready
              for your kitchen.
            </p>
          </article>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="so-showcase">
        <div className="so-showcase-content">
          <span className="so-section-label">THE ESSENCE OF MALNAD</span>

          <h2>
            Single Origin.
            <br />
            <span>Naturally Distinctive.</span>
          </h2>

          <p>
            Discover the bold aroma, distinctive warmth and authentic character
            of Sahyadri Origins Black Pepper.
          </p>

          <p>A little from our land. A world of flavour in every meal.</p>

          <Link to="/Products" className="so-btn-gold">
            Discover Our Products <span>→</span>
          </Link>
        </div>

        <div className="so-showcase-image">
          <img
            src={productImage}
            alt="Sahyadri Origins premium black pepper packaging"
          />
        </div>

        <div className="so-showcase-decoration">
          SAHYADRI Origins · MALNAD BLACK PEPPER
        </div>
      </section>

      {/* CLOSING BRAND SECTION */}
      <section className="so-closing">
        <span className="so-section-label">SAHYADRI Origins</span>

        <h2>
          From Our Land.
          <br />
          With Nature's Goodness.
        </h2>

        <div className="so-closing-line"></div>

        <p>Home Grown in the Western Ghats.</p>

        <Link to="/Products" className="so-btn-gold">
          Experience Our Pepper <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Home;
