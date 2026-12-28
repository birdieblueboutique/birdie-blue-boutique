import { BrowserRouter, Routes, Route, Link, useParams, Navigate } from 'react-router-dom'
import './App.css'

const collections = [
  { id: 'embroidery', number: '01', name: 'Embroidery', subtitle: 'Threads, hoops & thoughtful details', description: 'Everything for your next beautiful stitching project.', color: 'pink', title: 'The Embroidery Nook', tagline: 'For the love of every little stitch.', intro: 'Explore threads, hoops, needles, patterns, and thoughtful supplies for your next embroidery project.', art: '✿', artTitle: 'Made with patience.', artText: 'One stitch at a time.' },
  { id: 'needle-felt', number: '02', name: 'Needle Felt', subtitle: 'Soft wool & handmade magic', description: 'Bring your sweetest little creations to life.', color: 'blue', title: 'A Little Felted Magic', tagline: 'Soft wool & a little imagination.', intro: 'Find wool, felting tools, needles, and kits for creating tiny treasures. A little wool and a little creativity can make something wonderful.', art: '♡', artTitle: 'Little things,', artText: 'made by hand.' },
  { id: 'needlepoint', number: '03', name: 'Needlepoint', subtitle: 'Canvas, color & timeless stitches', description: 'Discover beautiful canvas, threads, and needlepoint essentials.', color: 'lavender', title: 'The Needlepoint Parlor', tagline: 'Beautiful canvas, one stitch at a time.', intro: 'Discover colorful canvases, beautiful threads, tapestry needles, finishing supplies, and everything you need to enjoy the timeless art of needlepoint.', art: '✧', artTitle: 'Stitch a little beauty.', artText: 'Make something timeless.' },
  { id: 'scrapbooking', number: '04', name: 'Scrapbooking', subtitle: 'Paper, pretty things & memories', description: "Lovely supplies for preserving life's little moments.", color: 'yellow', title: 'The Paper Garden', tagline: 'For stories worth keeping.', intro: 'Discover decorative papers, stickers, embellishments, journals, and beautiful details for scrapbooking and memory keeping.', art: '❀', artTitle: 'Gather little memories.', artText: 'Keep them close.' },
]

const shopOptions = {
  embroidery: [
    { slug: 'inventory', name: 'Handmade Inventory', description: 'Finished pieces, ready to find a home.', type: 'inventory' },
    { slug: 'custom', name: 'Custom', description: 'Personalized creations made just for you.', type: 'custom' },
    { slug: 'supplies', name: 'Supplies', description: 'Threads, hoops, needles, patterns, and more.', type: 'supplies' },
  ],
  'needle-felt': [
    { slug: 'inventory', name: 'Handmade Inventory', description: 'Sweet little felted creations.', type: 'inventory' },
    { slug: 'custom', name: 'Custom', description: 'One-of-a-kind creations made to order.', type: 'custom' },
    { slug: 'supplies', name: 'Supplies', description: 'Wool, tools, needles, and felting kits.', type: 'supplies' },
  ],
  needlepoint: [
    { slug: 'custom', name: 'Custom', description: 'Special needlepoint projects made for you.', type: 'custom' },
    { slug: 'supplies', name: 'Supplies', description: 'Canvas, fibers, needles, and accessories.', type: 'supplies' },
  ],
  scrapbooking: [
    { slug: 'custom', name: 'Custom', description: 'Personalized paper crafts and memory projects.', type: 'custom' },
    { slug: 'supplies', name: 'Supplies', description: 'Papers, stickers, embellishments, and more.', type: 'supplies' },
  ],
}

function Header() {
  return (
    <>
      <div className="announcement">A LITTLE CREATIVITY, A LITTLE VINTAGE CHARM</div>
      <header className="header">
        <Link className="brand" to="/">
          <img className="brand-logo" src="/birdie-blue-logo.png" alt="Birdie Blue Boutique" />
          <div className="brand-copy">
            <h1>Birdie Blue Boutique</h1>
            <p>CRAFTED WITH LOVE & A LITTLE WHIMSY</p>
          </div>
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#collections">Shop</Link>
          {collections.map((item) => (
            <Link key={item.id} to={`/collections/${item.id}`}>{item.name}</Link>
          ))}
          <Link to="/#about">Our Story</Link>
          <Link to="/#faq">FAQ</Link>
          <Link to="/#policies">Policies</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer>
      <Link className="footer-brand" to="/">Birdie Blue Boutique</Link>
      <p>A home for the hobbyist.</p>
      <p>Handcrafted gifts and curated supplies for the hobbyist.</p>
      <div className="footer-links">
        {collections.map((item) => (
          <Link key={item.id} to={`/collections/${item.id}`}>{item.name}</Link>
        ))}
        <Link to="/#about">Our Story</Link>
        <Link to="/#faq">FAQ</Link>
        <Link to="/#policies">Policies</Link>
        <Link to="/#contact">Contact</Link>
      </div>
      <small>Social links coming soon.</small>
      <small>&copy; {new Date().getFullYear()} Birdie Blue Boutique</small>
    </footer>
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

function SubcategoryCards({ category }) {
  const options = shopOptions[category.id]

  return (
    <div className={`subcategory-grid count-${options.length}`}>
      {options.map((item) => (
        <Link
          className="subcategory-card"
          to={`/collections/${category.id}/${item.slug}`}
          key={item.slug}
        >
          <div className="subcategory-photo">
            <span>PHOTO COMING SOON</span>
          </div>
          <div className="subcategory-copy">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="subcategory-link">EXPLORE →</span>
          </div>
        </Link>
      ))}
    </div>
  )
}

function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO OUR LITTLE SHOP</span>
            <h2>Create something<em> beautiful.</em></h2>
            <p>A charming little corner for creative souls. Discover handcrafted gifts, thoughtfully curated supplies, and inspiration for your next project.</p>
            <Link className="shop-button" to="/#collections">EXPLORE THE SHOP</Link>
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
              <Link className={`category-card ${item.color}`} to={`/collections/${item.id}`} key={item.id}>
                <span className="category-number">{item.number}</span>
                <span className="category-rule" />
                <h3>{item.name}</h3>
                <span className="category-subtitle">{item.subtitle}</span>
                <p>{item.description}</p>
                <span className="discover">SHOP THIS CATEGORY →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="welcome-section">
          <span className="eyebrow">THE JOY IS IN THE DETAILS</span>
          <h2>A slower kind of shopping.</h2>
          <p>We believe the best creations begin with a little inspiration. From the first thread to the final finishing touch, this is a place to enjoy the process and celebrate handmade.</p>
        </section>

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
            <Link className="text-link" to="/#collections">FIND YOUR LITTLE CORNER OF THE SHOP →</Link>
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
            <div className="featured-card"><span>✿</span><h3>Shipping & Delivery</h3><p>At launch, Birdie Blue Boutique will ship within the United States. In-stock orders are expected to be processed within 1–3 business days. Shipping options, rates, and estimated delivery times will be displayed at checkout before you complete your purchase.</p></div>
            <div className="featured-card"><span>♡</span><h3>Returns & Exchanges</h3><p>Eligible return requests must be submitted within 7 days of delivery. Items must be unused and in their original condition. Please contact us for approval before mailing a return. Customers are responsible for return shipping on change-of-mind returns.</p></div>
            <div className="featured-card"><span>✧</span><h3>Custom Orders</h3><p>Custom creations are made with special care and planned together with you. We'll confirm the design, details, price, and estimated timeline before work begins. Custom and personalized items are final sale, except when an item arrives damaged or is incorrect.</p></div>
            <div className="featured-card"><span>❀</span><h3>Something Not Quite Right?</h3><p>If your order arrives damaged or incorrect, please contact us promptly with your order details and photos where helpful. We'll work with you to find an appropriate resolution.</p></div>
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
    </>
  )
}

function CollectionPage() {
  const { categorySlug } = useParams()
  const category = collections.find((item) => item.id === categorySlug)

  if (!category) return <Navigate to="/" replace />

  return (
    <main>
      <section className={`shop-section ${category.id}`}>
        <div className="shop-section-inner">
          <div className="shop-section-copy">
            <span className="eyebrow">COLLECTION {category.number}</span>
            <h2>{category.title}</h2>
            <h3>{category.tagline}</h3>
            <p>{category.intro}</p>
          </div>
          <div className="shop-section-art">
            <span>{category.art}</span>
            <h3>{category.artTitle}</h3>
            <p>{category.artText}</p>
          </div>
        </div>
        <div className="section-heading">
          <span className="eyebrow">EXPLORE THE COLLECTION</span>
          <h2>Find Your Little Corner</h2>
          <p>Choose what you're looking for and let's get creative.</p>
        </div>
        <SubcategoryCards category={category} />
        <div className="destination-footer">
          <p>Something else in mind? We'd love to help you find it.</p>
          <Link className="text-link" to="/#contact">GET IN TOUCH →</Link>
        </div>
      </section>
    </main>
  )
}

function SubcategoryPage() {
  const { categorySlug, subcategorySlug } = useParams()
  const category = collections.find((item) => item.id === categorySlug)
  const item = shopOptions[categorySlug]?.find((option) => option.slug === subcategorySlug)

  if (!category || !item) return <Navigate to="/" replace />

  const isCustom = item.type === 'custom'
  const heading = isCustom
    ? 'Made Just for You'
    : item.type === 'inventory'
      ? 'Handcrafted Treasures'
      : 'Gather Your Supplies'

  return (
    <main>
      <section className="destination-section">
        <div className="destination-inner">
          <Link className="destination-back" to={`/collections/${category.id}`}>
            ← BACK TO {category.name.toUpperCase()}
          </Link>

          <div className="destination-heading">
            <span className="eyebrow">{category.title.toUpperCase()}</span>
            <h2>{item.name}</h2>
            <p>{category.intro}</p>
          </div>

          <div className="destination-banner">
            <span>{category.tagline}</span>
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
              <Link to="/#contact" className="shop-button">ASK ABOUT A CUSTOM ORDER</Link>
            </div>
          )}

          <div className="destination-product-grid">
            {Array.from({ length: isCustom ? 3 : 4 }, (_, index) => (
              <ProductPlaceholder key={index} number={index + 1} type={item.type} />
            ))}
          </div>

          <div className="destination-footer">
            <p>Something else in mind? We'd love to help you find it.</p>
            <Link to="/#contact" className="text-link">GET IN TOUCH →</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="storefront" id="home">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/:categorySlug" element={<CollectionPage />} />
          <Route path="/collections/:categorySlug/:subcategorySlug" element={<SubcategoryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App