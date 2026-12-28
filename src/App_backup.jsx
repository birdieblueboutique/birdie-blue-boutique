
import './App.css'

function App() {
  return (
    <div className="storefront">
      <div className="announcement">
        A little creativity, a little vintage charm ♡
      </div>

      <header className="header">
        <div className="brand">
          <img
             className="brand-logo"
             src="/birdie-blue-logo.png"
             alt="Birdie Blue Boutique"
           />
          <div>
            <h1>Birdie Blue Boutique</h1>
            <p>CRAFTED WITH LOVE & A LITTLE WHIMSY</p>
          </div>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#embroidery">Embroidery</a>
          <a href="#needle-felt">Needle Felt</a>
          <a href="#scrapbooking">Scrapbooking</a>
          <a href="#about">Our Story</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO OUR LITTLE SHOP</span>
            <h2>A world of creativity, wrapped in vintage charm.</h2>
            <p>
              Thoughtfully chosen craft supplies and handmade treasures
              to inspire your next beautiful creation.
            </p>
            <a className="shop-button" href="#collections">
              EXPLORE THE SHOP
            </a>
          </div>
          <div className="hero-art">
            <span>❀</span>
            <div className="bird-illustration">🐦</div>
            <span>✿</span>
            <p>A little something lovely</p>
          </div>
        </section>

        <section className="collections" id="collections">
          <div className="section-heading">
            <span>FIND YOUR INSPIRATION</span>
            <h2>Explore Our Collections</h2>
            <p>Something lovely for every creative heart.</p>
          </div>

          <div className="category-grid">
            <a className="category-card pink" id="embroidery" href="#embroidery">
              <span className="category-icon">🪡</span>
              <h3>Embroidery</h3>
              <p>Threads, hoops & thoughtful details</p>
              <span className="discover">DISCOVER MORE →</span>
            </a>

            <a className="category-card blue" id="needle-felt" href="#needle-felt">
              <span className="category-icon">🧶</span>
              <h3>Needle Felt</h3>
              <p>Soft wool & handmade magic</p>
              <span className="discover">DISCOVER MORE →</span>
            </a>

            <a className="category-card yellow" id="scrapbooking" href="#scrapbooking">
              <span className="category-icon">🌼</span>
              <h3>Scrapbooking</h3>
              <p>Paper, pretty things & memories</p>
              <span className="discover">DISCOVER MORE →</span>
            </a>
          </div>
        </section>

        <section className="about" id="about">
          <span>OUR LITTLE CORNER OF THE WORLD</span>
          <h2>Made for the love of creating.</h2>
          <p>
            Birdie Blue Boutique is a place for makers, dreamers,
            and anyone who finds happiness in creating something
            with their own two hands.
          </p>
        </section>
      </main>

      <footer>
        <h2>Birdie Blue Boutique</h2>
        <p>Thank you for visiting our little shop ♡</p>
        <small>© {new Date().getFullYear()} Birdie Blue Boutique</small>
      </footer>
    </div>
  )
}

export default App
