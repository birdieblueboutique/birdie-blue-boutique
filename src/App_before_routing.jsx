
import './App.css'

const collections = [
  { id: 'embroidery', number: '01', name: 'Embroidery', subtitle: 'Threads, hoops & thoughtful details', description: 'Everything for your next beautiful stitching project.', color: 'pink' },
  { id: 'needle-felt', number: '02', name: 'Needle Felt', subtitle: 'Soft wool & handmade magic', description: 'Bring your sweetest little creations to life.', color: 'blue' },
  { id: 'needlepoint', number: '03', name: 'Needlepoint', subtitle: 'Canvas, color & timeless stitches', description: 'Discover beautiful canvas, threads, and needlepoint essentials.', color: 'lavender' },
  { id: 'scrapbooking', number: '04', name: 'Scrapbooking', subtitle: 'Paper, pretty things & memories', description: "Lovely supplies for preserving life's little moments.", color: 'yellow' },
]

const shopOptions = {
  embroidery: [
    { id: 'embroidery-inventory', name: 'Handmade Inventory', description: 'Finished pieces, ready to find a home.', type: 'inventory' },
    { id: 'embroidery-custom', name: 'Custom', description: 'Personalized creations made just for you.', type: 'custom' },
    { id: 'embroidery-supplies', name: 'Supplies', description: 'Threads, hoops, needles, patterns, and more.', type: 'supplies' },
  ],
  'needle-felt': [
    { id: 'needle-felt-inventory', name: 'Handmade Inventory', description: 'Sweet little felted creations.', type: 'inventory' },
    { id: 'needle-felt-custom', name: 'Custom', description: 'One-of-a-kind creations made to order.', type: 'custom' },
    { id: 'needle-felt-supplies', name: 'Supplies', description: 'Wool, tools, needles, and felting kits.', type: 'supplies' },
  ],
  needlepoint: [
    { id: 'needlepoint-custom', name: 'Custom', description: 'Special needlepoint projects made for you.', type: 'custom' },
    { id: 'needlepoint-supplies', name: 'Supplies', description: 'Canvas, fibers, needles, and accessories.', type: 'supplies' },
  ],
  scrapbooking: [
    { id: 'scrapbooking-custom', name: 'Custom', description: 'Personalized paper crafts and memory projects.', type: 'custom' },
    { id: 'scrapbooking-supplies', name: 'Supplies', description: 'Papers, stickers, embellishments, and more.', type: 'supplies' },
  ],
}

const destinationDetails = {
  embroidery: {
    title: 'The Embroidery Nook',
    subtitle: 'A little stitching, a lot of heart.',
    intro: 'Explore handmade embroidery, personalized projects, and thoughtfully selected supplies for your next creative afternoon.',
  },
  'needle-felt': {
    title: 'A Little Felted Magic',
    subtitle: 'Soft wool & a little imagination.',
    intro: 'Discover tiny handmade treasures, custom felted creations, and supplies to bring your woolly ideas to life.',
  },
  needlepoint: {
    title: 'The Needlepoint Parlor',
    subtitle: 'Beautiful canvas, one stitch at a time.',
    intro: 'Find special needlepoint creations and carefully chosen supplies for projects both classic and new.',
  },
  scrapbooking: {
    title: 'The Paper Garden',
    subtitle: 'For stories worth keeping.',
    intro: "Explore personalized paper crafts and lovely supplies for preserving life's little moments.",
  },
}

function SubcategoryCards({ category }) {
  return (
    <div className={`subcategory-grid count-${shopOptions[category].length}`}>
      {shopOptions[category].map((item) => (
        <a className="subcategory-card" href={`#${item.id}`} key={item.id}>
          <div className="subcategory-photo">
            <span>PHOTO COMING SOON</span>
          </div>
          <div className="subcategory-copy">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="subcategory-link">EXPLORE →</span>
          </div>
        </a>
      ))}
    </div>
  )
}

function ProductPlaceholder({ number, type }) {
  const names = type === 'custom'
    ? ['Share Your Idea', 'Choose Your Details', 'Made Just for You']
    : ['New Arrival', 'A Little Favorite', 'Something Lovely', 'More to Discover']

  return (
    <div className="destination-product">
      <div className="destination-product-photo">
        <span>PRODUCT PHOTO</span>
      </div>
      <div className="destination-product-copy">
        <span className="destination-product-number">0{number}</span>
        <h3>{names[number - 1]}</h3>
        <p>{type === 'custom' ? 'Custom order details coming soon.' : 'Product description coming soon.'}</p>
        <span className="destination-product-price">
          {type === 'custom' ? 'REQUEST DETAILS' : 'PRICE COMING SOON'}
        </span>
      </div>
    </div>
  )
}

function DestinationSection({ category, item }) {
  const details = destinationDetails[category]
  const isCustom = item.type === 'custom'
  const heading = isCustom
    ? 'Made Just for You'
    : item.type === 'inventory'
      ? 'Handcrafted Treasures'
      : 'Gather Your Supplies'

  return (
    <section className="destination-section" id={item.id}>
      <div className="destination-inner">
        <a className="destination-back" href={`#${category}`}>
          ← BACK TO {collections.find((collection) => collection.id === category).name.toUpperCase()}
        </a>

        <div className="destination-heading">
          <span className="eyebrow">{details.title.toUpperCase()}</span>
          <h2>{item.name}</h2>
          <p>{details.intro}</p>
        </div>

        <div className="destination-banner">
          <span>{details.subtitle}</span>
          <h3>{heading}</h3>
          <p>{item.description}</p>
        </div>

        {isCustom && (
          <div className="custom-intro">
            <h3>A creation with your touch.</h3>
            <p>
              Have an idea in mind? We'd love to hear about it.
              Custom projects will be planned with you, with the design,
              details, pricing, and estimated timeline confirmed before work begins.
            </p>
            <a href="#contact" className="shop-button">ASK ABOUT A CUSTOM ORDER</a>
          </div>
        )}

        <div className="destination-product-grid">
          {Array.from({ length: isCustom ? 3 : 4 }, (_, index) => (
            <ProductPlaceholder key={index} number={index + 1} type={item.type} />
          ))}
        </div>

        <div className="destination-footer">
          <p>Something else in mind? We'd love to help you find it.</p>
          <a href="#contact" className="text-link">GET IN TOUCH →</a>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="storefront" id="home">
      <div className="announcement">A LITTLE CREATIVITY, A LITTLE VINTAGE CHARM</div>

      <header className="header">
        <a className="brand" href="#home">
          <img className="brand-logo" src="/birdie-blue-logo.png" alt="Birdie Blue Boutique" />
          <div className="brand-copy">
            <h1>Birdie Blue Boutique</h1>
            <p>CRAFTED WITH LOVE & A LITTLE WHIMSY</p>
          </div>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#collections">Shop</a>
          <a href="#embroidery">Embroidery</a>
          <a href="#needle-felt">Needle Felt</a>
          <a href="#needlepoint">Needlepoint</a>
          <a href="#scrapbooking">Scrapbooking</a>
          <a href="#about">Our Story</a>
          <a href="#faq">FAQ</a>
          <a href="#policies">Policies</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO OUR LITTLE SHOP</span>
            <h2>Create something<em> beautiful.</em></h2>
            <p>A charming little corner for creative souls. Discover handcrafted gifts, thoughtfully curated supplies, and inspiration for your next project.</p>
            <a className="shop-button" href="#collections">EXPLORE THE SHOP</a>
          </div>
          <div className="hero-art">
            <img src="/birdie-blue-logo.png" alt="Birdie Blue Boutique bluejay" />
          </div>
        </section>

        <section className="collections" id="collections">
          <div className="section-heading">
            <span className="eyebrow">A WORLD OF CREATIVITY</span>
            <h2>Find Your Inspiration</h2>
            <p>Choose your favorite little corner of the shop.</p>
          </div>
          <div className="category-grid">
            {collections.map((item) => (
              <a className={`category-card ${item.color}`} href={`#${item.id}`} key={item.id}>
                <span className="category-number">{item.number}</span>
                <span className="category-rule" />
                <h3>{item.name}</h3>
                <span className="category-subtitle">{item.subtitle}</span>
                <p>{item.description}</p>
                <span className="discover">SHOP THIS CATEGORY →</span>
              </a>
            ))}
          </div>
        </section>

        <section className="welcome-section">
          <span className="eyebrow">THE JOY IS IN THE DETAILS</span>
          <h2>A slower kind of shopping.</h2>
          <p>We believe the best creations begin with a little inspiration. From the first thread to the final finishing touch, this is a place to enjoy the process and celebrate handmade.</p>
        </section>

        <section className="shop-section embroidery" id="embroidery">
          <div className="shop-section-inner">
            <div className="shop-section-copy">
              <span className="eyebrow">COLLECTION 01</span>
              <h2>The Embroidery Nook</h2>
              <h3>For the love of every little stitch.</h3>
              <p>Explore threads, hoops, needles, patterns, and thoughtful supplies for your next embroidery project. Whether you're a beginner or a lifelong stitcher, there's something lovely waiting for you.</p>
            </div>
            <div className="shop-section-art"><span>✿</span><h3>Made with patience.</h3><p>One stitch at a time.</p></div>
          </div>
          <SubcategoryCards category="embroidery" />
        </section>

        <section className="shop-section needle-felt" id="needle-felt">
          <div className="shop-section-inner reverse">
            <div className="shop-section-copy">
              <span className="eyebrow">COLLECTION 02</span>
              <h2>A Little Felted Magic</h2>
              <h3>Soft wool & a little imagination.</h3>
              <p>Find wool, felting tools, needles, and kits for creating tiny treasures. A little wool and a little creativity can make something wonderful.</p>
            </div>
            <div className="shop-section-art"><span>♡</span><h3>Little things,</h3><p>made by hand.</p></div>
          </div>
          <SubcategoryCards category="needle-felt" />
        </section>

        <section className="shop-section needlepoint" id="needlepoint">
          <div className="shop-section-inner">
            <div className="shop-section-copy">
              <span className="eyebrow">COLLECTION 03</span>
              <h2>The Needlepoint Parlor</h2>
              <h3>Beautiful canvas, one stitch at a time.</h3>
              <p>Discover colorful canvases, beautiful threads, tapestry needles, finishing supplies, and everything you need to enjoy the timeless art of needlepoint. From charming beginner projects to intricate designs, find your next favorite piece.</p>
            </div>
            <div className="shop-section-art"><span>✧</span><h3>Stitch a little beauty.</h3><p>Make something timeless.</p></div>
          </div>
          <SubcategoryCards category="needlepoint" />
        </section>

        <section className="shop-section scrapbooking" id="scrapbooking">
          <div className="shop-section-inner reverse">
            <div className="shop-section-copy">
              <span className="eyebrow">COLLECTION 04</span>
              <h2>The Paper Garden</h2>
              <h3>For stories worth keeping.</h3>
              <p>Discover decorative papers, stickers, embellishments, journals, and beautiful details for scrapbooking and memory keeping.</p>
            </div>
            <div className="shop-section-art"><span>❀</span><h3>Gather little memories.</h3><p>Keep them close.</p></div>
          </div>
          <SubcategoryCards category="scrapbooking" />
        </section>

        {Object.entries(shopOptions).flatMap(([category, items]) =>
          items.map((item) => (
            <DestinationSection key={item.id} category={category} item={item} />
          ))
        )}

        <section className="featured" id="featured">
          <div className="section-heading">
            <span className="eyebrow">A FEW THINGS WE LOVE</span>
            <h2>Featured Finds</h2>
            <p>A special place for our favorite products and new arrivals.</p>
          </div>
          <div className="featured-grid">
            <div className="featured-card"><span>✿</span><h3>Embroidery Favorites</h3><p>Lovely supplies for your next stitching project.</p></div>
            <div className="featured-card"><span>♡</span><h3>Needle Felt Favorites</h3><p>Little tools and treasures for woolly creations.</p></div>
            <div className="featured-card"><span>✧</span><h3>Needlepoint Favorites</h3><p>Beautiful canvases, threads, and stitching essentials.</p></div>
            <div className="featured-card"><span>❀</span><h3>Paper Favorites</h3><p>Pretty details for stories and memories.</p></div>
          </div>
        </section>

        <section className="about" id="about">
          <img src="/birdie-blue-logo.png" alt="Birdie Blue Boutique bluejay" />
          <div className="about-content">
            <span className="eyebrow">THE HEART BEHIND THE BLUEBIRD</span>
            <h2>A little story behind the bluebird.</h2>
            <p>Sometimes, finding your purpose means finding your way back to something you have always loved.</p>
            <p>After years of searching, exploring different paths, and wondering where creativity fit into my life, I began to rediscover the joy of making things with my hands. I realized that creativity had been there all along. It was a gift from God, one I wanted to embrace and share.</p>
            <p>The bluebird holds a special place in this story. On the morning of my wedding, a bluebird appeared, becoming a little reminder of beauty, hope, and the unexpected moments that make life special.</p>
            <p>Birdie Blue Boutique was created from that love of creativity and those little moments of inspiration.</p>
            <p>My hope is for this shop to feel like a little craft store tucked away in a cozy corner of the world — a slow morning at home, birds outside the window, and something lovely waiting to be made.</p>
            <p>A home for the hobbyist, filled with handcrafted gifts and thoughtfully curated supplies.</p>
            <p><strong>Welcome to Birdie Blue Boutique.</strong></p>
            <a className="text-link" href="#collections">FIND YOUR LITTLE CORNER OF THE SHOP →</a>
          </div>
        </section>

        <section className="featured" id="faq">
          <div className="section-heading">
            <span className="eyebrow">A LITTLE HELP ALONG THE WAY</span>
            <h2>Frequently Asked Questions</h2>
            <p>A few things customers may like to know.</p>
          </div>
          <div className="featured-grid">
            <div className="featured-card"><span>♡</span><h3>Do you offer custom orders?</h3><p>Custom creations are part of the vision for Birdie Blue Boutique. Details and ordering information will be shared as custom services become available.</p></div>
            <div className="featured-card"><span>✿</span><h3>Will you sell craft supplies?</h3><p>Absolutely! The shop is being built around handmade treasures and thoughtfully curated supplies for creative hobbies.</p></div>
            <div className="featured-card"><span>✧</span><h3>When will orders ship?</h3><p>In-stock orders are expected to be processed within 1–3 business days before shipment. Delivery times will depend on the shipping service.</p></div>
            <div className="featured-card"><span>❀</span><h3>What is your return policy?</h3><p>Eligible return requests must be submitted within 7 days of delivery. Please review our Returns & Exchanges policy for details.</p></div>
          </div>
        </section>

        <section className="featured" id="policies">
          <div className="section-heading">
            <span className="eyebrow">THE LITTLE DETAILS</span>
            <h2>Shop Policies</h2>
            <p>A few helpful details so you know what to expect when shopping with us.</p>
          </div>
          <div className="featured-grid">
            <div className="featured-card"><span>✉</span><h3>Shipping & Delivery</h3><p>At launch, Birdie Blue Boutique will ship within the United States. In-stock orders are expected to be processed within 1–3 business days. Shipping options, rates, and estimated delivery times will be displayed at checkout before you complete your purchase.</p></div>
            <div className="featured-card"><span>♡</span><h3>Returns & Exchanges</h3><p>Eligible return requests must be submitted within 7 days of delivery. Items must be unused and in their original condition. Please contact us for approval before mailing a return. Customers are responsible for return shipping on change-of-mind returns. Refund eligibility and processing details will be confirmed when the final policy is published.</p></div>
            <div className="featured-card"><span>✿</span><h3>Custom Orders</h3><p>Custom creations are made with special care and planned together with you. We'll confirm the design, details, price, and estimated timeline before work begins. Custom and personalized items are final sale, except when an item arrives damaged or is incorrect.</p></div>
            <div className="featured-card"><span>✧</span><h3>Something Not Quite Right?</h3><p>If your order arrives damaged or incorrect, please contact us promptly with your order details and photos where helpful. We'll work with you to find an appropriate resolution.</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="contact-heading">
              <span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span>
              <h2>Come say hello.</h2>
              <p>Have a question, an idea for a custom creation, or just want to share what you're making? We'd love to hear from you.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-card">
                <h3>A Little Note From You</h3>
                <p>Whether you're curious about a product, interested in a custom order, or simply want to say hello, this is the place to start.</p>
                <div className="contact-form">
                  <label>Your Name<input type="text" placeholder="Your name" /></label>
                  <label>Your Email<input type="email" placeholder="you@example.com" /></label>
                  <label>What Can We Help With?
                    <select defaultValue="">
                      <option value="" disabled>Choose a topic</option>
                      <option>Product Question</option>
                      <option>Custom Order</option>
                      <option>Shipping Question</option>
                      <option>Something Else</option>
                    </select>
                  </label>
                  <label>Your Message<textarea placeholder="Write us a little note..." /></label>
                  <button type="button" disabled>CONTACT FORM COMING SOON</button>
                </div>
                <p className="contact-note">Our contact form will be connected before the shop opens.</p>
              </div>
              <div className="contact-card">
                <h3>Custom Creations</h3>
                <p>Have something special in mind? We love the idea of creating meaningful, personalized pieces. Tell us about your inspiration and what you'd love to have made.</p>
                <span className="contact-detail">MADE WITH LOVE & A LITTLE WHIMSY</span>
                <div style={{ marginTop: '35px' }}>
                  <h3>Find Us Around the Web</h3>
                  <p>Follow along for little creative moments, new shop arrivals, handmade treasures, and inspiration.</p>
                  <span className="contact-detail">SOCIAL LINKS COMING SOON</span>
                </div>
                <div style={{ marginTop: '35px' }}>
                  <h3>Our Little Promise</h3>
                  <p>Every message matters. We're building a shop where creativity, kindness, and community always have a place.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#home">Birdie Blue Boutique</a>
        <p>A home for the hobbyist.</p>
        <p>Handcrafted gifts and curated supplies for the hobbyist.</p>
        <div className="footer-links">
          <a href="#embroidery">Embroidery</a>
          <a href="#needle-felt">Needle Felt</a>
          <a href="#needlepoint">Needlepoint</a>
          <a href="#scrapbooking">Scrapbooking</a>
          <a href="#about">Our Story</a>
          <a href="#faq">FAQ</a>
          <a href="#policies">Policies</a>
          <a href="#contact">Contact</a>
        </div>
        <small>Social links coming soon.</small>
        <small>&copy; {new Date().getFullYear()} Birdie Blue Boutique</small>
      </footer>
    </div>
  )
}

export default App
