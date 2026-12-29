import { BrowserRouter, Routes, Route, Link, useParams, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'

const collections = [
{
    id: 'needle-felt',
    number: '01',
    name: 'Needle Felt',
    subtitle: 'Handmade wool art & custom hoops',
    description: 'Discover handmade felted hoops and custom creations.',
    color: 'blue',
    title: 'A Little Felted Magic',
    tagline: 'Soft wool & a little imagination.',
    intro: 'A little wool, a little patience, and a whole lot of imagination. Explore handmade felted hoops and custom pieces shaped from wool and imagination.',
    longDescription: 'Needle felting is the art of shaping wool fibers into figures, decorations, and little works of art. It can be playful, relaxing, and full of personality, whether you are making something simple or wonderfully detailed.',
    beginner: 'Just getting started? Simple shapes and beginner-friendly projects are a wonderful way to learn how wool behaves and how small details come together.',
    experienced: 'For experienced makers, explore more detailed figures, layered colors, miniature scenes, expressive faces, and carefully finished creations.',
    projects: 'Imagine tiny animals, ornaments, seasonal decorations, miniature gifts, characters, and sweet keepsakes.',
    offerings: 'Handmade felted hoops and custom wool creations made with care.',
    art: 'Little things,',
    artCaption: 'made by hand.',
  },
{
    id: 'embroidery',
    number: '02',
    name: 'Embroidery',
    subtitle: 'Personalized stitches & thoughtful details',
    description: 'Personalized bag tags, apparel, and custom embroidery.',
    color: 'pink',
    title: 'The Embroidery Nook',
    tagline: 'For the love of every little stitch.',
    intro: 'A cozy corner for personalized embroidery, from thoughtful bag tags and apparel to custom stitched details.',
    longDescription: 'Embroidery is a lovely way to turn simple fabric and thread into something personal. Whether you are learning your first stitches or have been creating for years, this collection is meant to make room for inspiration at every stage.',
    beginner: 'New to embroidery? Start with simple designs, a few basic stitches, and simple projects that help you build confidence at your own pace.',
    experienced: 'For longtime stitchers, explore ideas for more detailed designs, thoughtful color combinations, decorative techniques, and finishing touches.',
    projects: 'Think personalized gifts, decorative hoops, clothing details, keepsakes, seasonal designs, and small pieces made with meaning.',
    offerings: 'Personalized bag tags, apparel, and custom stitched designs.',
    art: 'Made with patience.',
    artCaption: 'One stitch at a time.',
  },
{
    id: 'needlepoint',
    number: '03',
    name: 'Needlepoint',
    subtitle: 'One-of-a-kind hand painted canvas',
    description: 'Original hand painted canvases for your next project.',
    color: 'lavender',
    title: 'The Needlepoint Parlor',
    tagline: 'Beautiful canvas, one stitch at a time.',
    intro: 'A special place for the timeless art of needlepoint, with hand painted canvases made to inspire projects worth slowing down for.',
    longDescription: 'Needlepoint brings color and texture together through stitches worked on canvas. From traditional designs to playful modern pieces, every project becomes something personal as it takes shape.',
    beginner: 'New to needlepoint? A straightforward canvas and a few essential tools can make the first project feel approachable and enjoyable.',
    experienced: 'For seasoned stitchers, explore ideas involving more intricate canvas designs, varied fibers, decorative stitches, and thoughtful finishing.',
    projects: 'Picture pillows, ornaments, framed pieces, accessories, seasonal decorations, and meaningful handmade gifts.',
    offerings: 'Hand painted canvases and embroidered needlepoint canvas bags.',
    art: 'Stitch a little beauty.',
    artCaption: 'Make something timeless.',
  }
]

const shopOptions = {
  'needle-felt': [
    { id: 'needle-felt-handmade-felted-hoops', name: 'Handmade Felted Hoops', description: 'One-of-a-kind felted art, made by hand.', type: 'inventory', intro: 'Explore handmade felted hoop art, each piece carefully shaped from wool and created with its own personality.', products: ['Floral Felted Hoops', 'Animal Felted Hoops', 'Seasonal Felted Hoops', 'Decorative Felted Hoops'] },
    { id: 'needle-felt-custom-hoops', name: 'Custom Hoops', description: 'A felted hoop designed around your idea.', type: 'custom', intro: 'Dreaming of a special felted hoop? Share your design inspiration and a few details to begin planning a one-of-a-kind piece.' },
  ],
  embroidery: [
    { id: 'embroidery-bag-tags', name: 'Bag Tags', description: 'Personalized details for your favorite bags.', type: 'inventory', intro: 'Browse embroidered bag tags and thoughtful personalized details to make your everyday bags feel a little more like you.', products: ['Name Bag Tags', 'Initial Bag Tags', 'Monogram Bag Tags', 'Custom Design Bag Tags'] },
    { id: 'embroidery-apparel', name: 'Apparel', description: 'A little stitch of personality to wear.', type: 'inventory', intro: 'Discover embroidered details for clothing, from simple personal touches to sweet designs made to wear.', products: ['Embroidered Shirts', 'Embroidered Sweatshirts', 'Embroidered Hats', 'Personalized Apparel'] },
    { id: 'embroidery-custom', name: 'Custom', description: 'Personalized embroidery made just for you.', type: 'custom', intro: 'Choose an item, a font, and an optional simple image. Add your notes so we can understand the little details that make your idea yours.' },
  ],
  needlepoint: [
    { id: 'needlepoint-hand-painted-canvas', name: 'Hand Painted Canvas', description: 'Original canvas designs, painted with care.', type: 'inventory', intro: 'Explore hand painted needlepoint canvases made to inspire your next slow, lovely stitching project.', products: ['Floral Canvas Designs', 'Seasonal Canvas Designs', 'Personalized Canvas Designs', 'Custom Canvas Designs'] },
    { id: 'needlepoint-canvas-bags', name: 'Embroidered Needlepoint Canvas Bags', description: 'Beautiful canvas bags with thoughtful embroidered details.', type: 'inventory', intro: 'Discover needlepoint canvas bags finished with beautiful embroidered details.', products: ['Everyday Canvas Bags', 'Personalized Canvas Bags', 'Floral Canvas Bags', 'Custom Canvas Bags'] },
    { id: 'needlepoint-custom-canvas-bag', name: 'Custom Needlepoint Canvas Bag', description: 'Create a personalized canvas bag with your own words or design.', type: 'custom', intro: 'Choose the details for a one-of-a-kind needlepoint canvas bag made just for you.' },
  ],
}

const placeholderNames = {
  inventory: [
    'Handmade with Love',
    'One of a Kind',
    'A Little Keepsake',
    'Something Lovely',
  ],
  custom: [
    'A Little Something Special',
    'Made with Meaning',
    'Your Custom Creation',
  ],
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

function Header() {
  return (
    <>
      <div className="announcement">
        HANDMADE CRAFTS TO MAKE YOUR DAY
      </div>

      <header className="header">
        <Link className="brand" to="/">
          <img
            className="brand-logo"
            src="/birdie-blue-logo.png"
            alt="Birdie Blue Boutique"
          />
          <div className="brand-copy">
            <h1>Birdie Blue Boutique</h1>
            <p>CRAFTED WITH LOVE, CURATED FOR THE HOBBYIST</p>
          </div>
        </Link>

        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#collections">Shop</Link>
          <Link to="/collections/needle-felt">Needle Felt</Link>
          <Link to="/collections/embroidery">Embroidery</Link>
          <Link to="/collections/needlepoint">Needlepoint</Link>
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
      <Link className="footer-brand" to="/">
        Birdie Blue Boutique
      </Link>
      <p>A home for the hobbyist.</p>
      <p>Crafted with Love, Curated for the Hobbyist.</p>

      <div className="footer-links">
        <Link to="/collections/needle-felt">Needle Felt</Link>
        <Link to="/collections/embroidery">Embroidery</Link>
        <Link to="/collections/needlepoint">Needlepoint</Link>
        <Link to="/#about">Our Story</Link>
        <Link to="/#faq">FAQ</Link>
        <Link to="/#policies">Policies</Link>
        <Link to="/#contact">Contact</Link>
      </div>

      <small>Instagram: @birdieblueboutique</small>
      <small>&copy; {new Date().getFullYear()} Birdie Blue Boutique</small>
    </footer>
  )
}

function PageLayout({ children }) {
  return (
    <div className="storefront">
      <ScrollToTop />
      <Header />
      {children}
      <Footer />
    </div>
  )
}

function BackToTop() {
  return <div className="back-to-top-wrap"><button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ Back to top</button></div>
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function HomePage() {
  return (
    <PageLayout>
      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO OUR LITTLE SHOP</span>
            <h2>
              Discover passionate handcrafted creations and gifts.
            </h2>
            <p>
              Thoughtful handmade pieces, personalized gifts, and one-of-a-kind creations made with care.
            </p>
            <Link className="shop-button" to="/#collections">
              EXPLORE THE SHOP
            </Link>
          </div>

          <div className="hero-art">
            <img
              src="/birdie-blue-logo.png"
              alt="Birdie Blue Boutique bluejay"
            />
          </div>
        </section>

        <section className="collections" id="collections">
          <SectionHeading
            eyebrow="A WORLD OF CREATIVITY"
            title="Find Your Inspiration"
            description="Choose your favorite little corner of the shop."
          />

          <div className="category-grid">
            {collections.map((item) => (
              <Link
                className={`category-card ${item.color}`}
                to={`/collections/${item.id}`}
                key={item.id}
              >
                <span className="category-number">{item.number}</span>
                <span className="category-rule" />
                <h3>{item.name}</h3>
                <span className="category-subtitle">{item.subtitle}</span>
                <p>{item.description}</p>
                <span className="discover">EXPLORE COLLECTION →</span>
              </Link>
            ))}
          </div>
          <BackToTop />
        </section>

        <section className="welcome-section">
          <span className="eyebrow">THE JOY IS IN THE DETAILS</span>
          <h2>A slower kind of shopping.</h2>
          <p>
            We believe the best creations begin with a little inspiration.
            From the first thread to the final finishing touch, this is a place
            to enjoy the process and celebrate handmade.
          </p>
        </section>

        {collections.map((item) => (
          <section
            className={`shop-section ${item.id}`}
            id={item.id}
            key={item.id}
          >
            <div
              className={`shop-section-inner ${
                item.number === '02' ? 'reverse' : ''
              }`}
            >
              <div className="shop-section-copy">
                <span className="eyebrow">COLLECTION {item.number}</span>
                <h2>{item.title}</h2>
                <h3>{item.tagline}</h3>
                <p>{item.intro}</p>
                <Link
                  className="text-link"
                  to={`/collections/${item.id}`}
                >
                  EXPLORE {item.name.toUpperCase()} →
                </Link>
              </div>

              <div className="shop-section-art">
                <span>{['✿', '❀', '✽', '❁'][Number(item.number) - 1]}</span>
                <h3>{item.art}</h3>
                <p>{item.artCaption}</p>
              </div>
            </div>

            <SubcategoryCards category={item.id} />
            <BackToTop />
          </section>
        ))}

        <section className="about" id="about">
          <img
            src="/birdie-blue-logo.png"
            alt="Birdie Blue Boutique bluejay"
          />

          <div className="about-content">
            <span className="eyebrow">THE HEART BEHIND THE BLUEBIRD</span>
            <h2>A little story behind the bluebird.</h2>

            <p>Birdie Blue Boutique grew from a love of making things by hand and rediscovering creativity as a gift from God.</p>
            <p>A bluebird appeared on the morning of my wedding, becoming a sweet reminder of beauty, hope, and the little moments that make life special.</p>
            <p>My hope is for this shop to feel like a cozy corner of the world — a slow morning, birds outside the window, and something lovely waiting to be made.</p>
            <p>A home for handmade gifts, thoughtful details, and creative inspiration.</p>
            <p><strong>“He has filled them with skill to do all kinds of work...” — Exodus 35:35</strong></p>
            <p><strong>Welcome to Birdie Blue Boutique.</strong></p>
            <Link className="text-link" to="/#collections">
              FIND YOUR LITTLE CORNER OF THE SHOP →
            </Link>
          </div>
          <BackToTop />
        </section>

        <section className="featured" id="faq">
          <SectionHeading
            eyebrow="A LITTLE HELP ALONG THE WAY"
            title="Frequently Asked Questions"
            description="A few things customers may like to know."
          />

          <div className="featured-grid">
            <div className="featured-card">
              <span>❀</span>
              <h3>How do custom orders work?</h3>
              <p>Choose a custom option, share your preferences, and we'll confirm the design, price, and timeline before work begins.</p>
            </div>
            <div className="featured-card">
              <span>✿</span>
              <h3>Can I request a product idea?</h3>
              <p>Absolutely. Send us your ideas for new handmade products through the contact section.</p>
            </div>
            <div className="featured-card">
              <span>✽</span>
              <h3>When will orders ship?</h3>
              <p>
                In-stock orders are expected to be processed within 1–3
                business days before shipment. Delivery times will depend on
                the shipping service.
              </p>
            </div>
            <div className="featured-card">
              <span>❁</span>
              <h3>What is your return policy?</h3>
              <p>
                Eligible return requests must be submitted within 7 days of
                delivery. Please review our Returns & Exchanges policy for
                details.
              </p>
            </div>
          </div>
          <BackToTop />
        </section>

        <section className="featured" id="policies">
          <SectionHeading
            eyebrow="THE LITTLE DETAILS"
            title="Shop Policies"
            description="A few helpful details so you know what to expect when shopping with us."
          />

          <div className="featured-grid">
            <div className="featured-card">
              <span>✿</span>
              <h3>Shipping & Delivery</h3>
              <p>
                At launch, Birdie Blue Boutique will ship within the United
                States. In-stock orders are expected to be processed within
                1–3 business days. Shipping options, rates, and estimated
                delivery times will be displayed at checkout before you
                complete your purchase.
              </p>
            </div>
            <div className="featured-card">
              <span>❀</span>
              <h3>Returns & Exchanges</h3>
              <p>
                Eligible return requests must be submitted within 7 days of
                delivery. Items must be unused and in their original condition.
                Please contact us for approval before mailing a return.
                Customers are responsible for return shipping on change-of-mind
                returns. Refund eligibility and processing details will be
                confirmed when the final policy is published.
              </p>
            </div>
            <div className="featured-card">
              <span>✽</span>
              <h3>Custom Orders</h3>
              <p>
                Custom creations are made with special care and planned
                together with you. We'll confirm the design, details, price,
                and estimated timeline before work begins. Custom and
                personalized items are final sale, except when an item arrives
                damaged or is incorrect.
              </p>
            </div>
            <div className="featured-card">
              <span>❁</span>
              <h3>Something Not Quite Right?</h3>
              <p>
                If your order arrives damaged or incorrect, please contact us
                promptly with your order details and photos where helpful.
                We'll work with you to find an appropriate resolution.
              </p>
            </div>
          </div>
          <BackToTop />
        </section>

        <ContactSection />
      </main>
    </PageLayout>
  )
}

function SubcategoryCards({ category }) {
  const options = shopOptions[category]

  return (
    <div className={`subcategory-grid count-${options.length}`}>
      {options.map((item) => (
        <Link
          className="subcategory-card"
          to={`/collections/${category}/${item.id.replace(`${category}-`, '')}`}
          key={item.id}
        >
          <div className="subcategory-photo">
            <span>PHOTO COMING SOON</span>
          </div>
          <div className="subcategory-copy">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            {item.products && <ul className="subcategory-products">{item.products.map((product) => <li key={product}>{product}</li>)}</ul>}
            <span className="subcategory-link">EXPLORE →</span>
          </div>
        </Link>
      ))}
    </div>
  )
}

function CollectionGuidance({ collection }) {
  const guidance = [
    { title: 'A Lovely Place to Begin', text: collection.beginner },
    { title: 'For the Experienced Maker', text: collection.experienced },
    { title: 'What Could You Create?', text: collection.projects },
    { title: 'Our Handmade Collection', text: collection.offerings },
  ]

  return (
    <section className="featured collection-guidance">
      <SectionHeading
        eyebrow="A LITTLE INSPIRATION"
        title="Find Your Creative Starting Point"
        description="Whether you're just beginning or have been crafting for years, there's always something new to explore."
      />

      <div className="featured-grid">
        {guidance.map((item) => (
          <div className="featured-card" key={item.title}>
            <span>✿</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CollectionPage() {
  const { categorySlug } = useParams()
  const collection = collections.find((item) => item.id === categorySlug)

  if (!collection) {
    return <Navigate to="/" replace />
  }

  return (
    <PageLayout>
      <main>
        <section className={`shop-section ${collection.id}`}>
          <div className="shop-section-inner">
            <div className="shop-section-copy">
              <span className="eyebrow">
                COLLECTION {collection.number}
              </span>
              <h2>{collection.title}</h2>
              <h3>{collection.tagline}</h3>
              <p>{collection.intro}</p>
              <p>{collection.longDescription}</p>
            </div>

            <div className="shop-section-art">
              <span>{['✿', '❀', '✽', '❁'][Number(collection.number) - 1]}</span>
              <h3>{collection.art}</h3>
              <p>{collection.artCaption}</p>
            </div>
          </div>

          <div className="destination-inner">
            <SectionHeading
              eyebrow="EXPLORE THE COLLECTION"
              title="Choose Your Little Corner"
              description="Explore handmade pieces, personalized creations, and original hand painted canvas."
            />
            <SubcategoryCards category={collection.id} />
          </div>
        </section>

        <CollectionGuidance collection={collection} />
        <BackToTop />

        <section className="welcome-section">
          <span className="eyebrow">MADE FOR CREATIVE DAYS</span>
          <h2>There's no one right way to make something.</h2>
          <p>
            Take your time, try something new, and enjoy the little details.
            Birdie Blue Boutique is here to celebrate the joy of making.
          </p>
          <Link className="text-link" to="/">
            BACK TO THE SHOP →
          </Link>
        </section>
      </main>
    </PageLayout>
  )
}

function ProductPlaceholder({ number, type, category, productName }) {
  const names = placeholderNames[type] || placeholderNames.inventory
  const collectionName = collections.find(
    (item) => item.id === category
  )?.name

  return (
    <div className="destination-product">
      <div className="destination-product-photo">
        <span>PRODUCT PHOTO COMING SOON</span>
      </div>

      <div className="destination-product-copy">
        <span className="destination-product-number">
          {String(number).padStart(2, '0')}
        </span>
        <h3>{productName || names[number - 1]}</h3>
        <p>
          {type === 'custom'
            ? 'Custom order information will be available soon.'
            : `${collectionName} product details coming soon.`}
        </p>
        <span className="destination-product-price">
          {type === 'custom' ? 'CUSTOM DETAILS COMING SOON' : 'PRICE COMING SOON'}
        </span>
      </div>
    </div>
  )
}

function SubcategoryPage() {
  const { categorySlug, subcategorySlug } = useParams()

  const collection = collections.find((item) => item.id === categorySlug)
  const options = shopOptions[categorySlug] || []
  const item = options.find(
    (option) => option.id === `${categorySlug}-${subcategorySlug}`
  )

  if (!collection || !item) {
    return <Navigate to="/" replace />
  }

  const isCustom = item.type === 'custom'
  const heading = isCustom
    ? 'Made Just for You'
    : item.type === 'inventory'
      ? 'Handcrafted Treasures'
      : 'Handcrafted Favorites'

  return (
    <PageLayout>
      <main>
        <section className="destination-section">
          <div className="destination-inner">
            <Link
              className="destination-back"
              to={`/collections/${categorySlug}`}
            >
              ← BACK TO {collection.name.toUpperCase()}
            </Link>

            <div className="destination-heading">
              <span className="eyebrow">{collection.title.toUpperCase()}</span>
              <h2>{item.name}</h2>
              <p>{item.intro}</p>
            </div>

            <div className="destination-banner">
              <span>{collection.tagline}</span>
              <h3>{heading}</h3>
              <p>{item.description}</p>
            </div>

            {isCustom ? (
              <CustomOrderForm category={categorySlug} />
            ) : (
              <div className="destination-product-grid">
                {(item.products || ['Personalized Designs', 'Classic Favorites', 'Seasonal Creations', 'Custom Details']).map((product, index) => (
                  <ProductPlaceholder key={`${item.id}-${index}`} number={index + 1} type={item.type} category={categorySlug} productName={product} />
                ))}
              </div>
            )}

            <BackToTop />
            <div className="destination-footer">
              <p>Something else in mind? We'd love to help you find it.</p>
              <Link to="/#contact" className="text-link">
                GET IN TOUCH →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  )
}

function CustomOrderForm({ category }) {
  const isFelt = category === 'needle-felt'
  const isNeedlepointBag = category === 'needlepoint'
  const sections = isFelt
    ? [
        { id: 'hoop-size', label: 'Hoop size', options: ['Small', 'Medium', 'Large'], hint: 'Share any size preferences or dimensions.' },
        { id: 'design-type', label: 'Design style', options: ['Silhouette (pet, person, simple profile)', 'Portrait (photo of a pet or person)', 'Names or lettering', 'Phrase or quote', 'Other'], hint: 'Describe your subject and attach or share a reference photo when we connect uploads.' },
        { id: 'background', label: 'Background color and style', options: ['Solid color', 'Stripes', 'Polka dots', 'Floral', 'Checkerboard', 'Other pattern'], hint: 'Tell us the colors or pattern details you would love.' },
      ]
    : isNeedlepointBag
      ? [
          { id: 'font', label: 'Font style', options: ['Sweet Script', 'Simple Serif', 'Soft Rounded', 'Playful Print', 'Classic Block', 'Choose for me'], hint: 'Tell us the lettering style you prefer.' },
          { id: 'words', label: 'Words or personalization', options: ['Name', 'Initials', 'Short phrase', 'No wording', 'Other'], hint: 'Enter the exact spelling, wording, and capitalization.' },
          { id: 'image', label: 'Image or design', options: ['None', 'Flower', 'Heart', 'Bow', 'Butterfly', 'Pet or animal', 'Other simple design'], hint: 'Describe the image, colors, and placement.' },
          { id: 'bag-color', label: 'Canvas bag color', options: ['Ivory', 'Natural', 'Blue', 'Pink', 'Other'], hint: 'Share your preferred bag color.' },
        ]
      : [
        { id: 'item', label: 'What would you like embroidered?', options: ['Shirt', 'Hat', 'Pants', 'Towels', 'Bag Tag', 'Scrapbook', 'Other'], hint: 'Include the item type, color, placement, and any sizing details.' },
        { id: 'font', label: 'Font style', options: ['Sweet Script', 'Simple Serif', 'Soft Rounded', 'Playful Print', 'Classic Block', 'Choose for me'], hint: 'Choose a style above; the options are previewed in their matching typefaces below.' },
        { id: 'image', label: 'Simple embroidery image', options: ['None', 'Flower', 'Heart', 'Butterfly', 'Star', 'Bow', 'Leaf', 'Smiley Face', 'Small Animal', 'Other simple design'], hint: 'Describe the image, placement, or any changes you would like.' },
      ]

  return (
    <section className="custom-order-panel">
      <div className="custom-order-heading">
        <span className="eyebrow">LET'S MAKE SOMETHING PERSONAL</span>
        <h3>{isFelt ? 'Design Your Custom Felted Hoop' : isNeedlepointBag ? 'Design Your Custom Needlepoint Canvas Bag' : 'Plan Your Custom Embroidery'}</h3>
        <p>{isFelt ? 'Choose the details that will help bring your felted hoop idea to life.' : isNeedlepointBag ? 'Choose your bag, lettering, and design details.' : 'Choose a few starting details for your embroidered piece. Simple designs work best for our embroidery setup.'}</p>
      </div>
      <div className="custom-order-fields">
        {sections.map((section, index) => (
          <div className="custom-order-field" key={section.id}>
            <label htmlFor={`custom-${category}-${section.id}`}>
              <span className="custom-field-number">0{index + 1}</span>
              {section.label}
            </label>
            <select className={section.id === 'font' ? 'font-preview-select' : ''} id={`custom-${category}-${section.id}`} defaultValue="">
              <option value="" disabled>Choose an option</option>
              {section.options.map((option, optionIndex) => <option className={section.id === 'font' ? `font-choice font-choice-${optionIndex}` : ''} key={option}>{option}</option>)}
            </select>
            <textarea rows="2" placeholder={section.hint} aria-label={`${section.label} extra details`} />
          </div>
        ))}
      </div>
      <div className="custom-order-extra">
        <label htmlFor={`custom-${category}-notes`}>Anything else you'd like us to know?</label>
        <textarea id={`custom-${category}-notes`} rows="4" placeholder="Share any other ideas, colors, or special details..." />
      </div>
      <div className="custom-order-notice">
        <strong>Just a preview for now.</strong> Your selections are not submitted or saved. We'll connect the inquiry process later, without adding checkout or payment features yet.
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-heading">
          <span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span>
          <h2>Come say hello.</h2>
          <p>Have a question, an idea for a new handmade product, or a custom creation in mind? We'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>A Little Note From You</h3>
            <p>Questions, custom ideas, or suggestions for new handmade products are always welcome.</p>

            <form className="contact-form" action="https://formsubmit.co/birdieblueboutique@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="New message from Birdie Blue Boutique" />
              <input type="hidden" name="_template" value="table" />
              <label>
                Your Name
                <input type="text" name="name" placeholder="Your name" required />
              </label>

              <label>
                Your Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>

              <label>
                What Can We Help With?
                <select name="topic" defaultValue="" required>
                  <option value="" disabled>Choose a topic</option>
                  <option>Product Question</option>
                  <option>Custom Order</option>
                  <option>New Handmade Product Idea</option>
                  <option>Shipping Question</option>
                  <option>Something Else</option>
                </select>
              </label>

              <label>
                Your Message
                <textarea name="message" placeholder="Write us a little note..." required />
              </label>

              <button type="submit">
                SEND YOUR MESSAGE
              </button>
            </form>

            <p className="contact-note">
              We'd love to hear from you.
            </p>
          </div>

          <div className="contact-card">
            <h3>Custom Creations</h3>
            <p>
              Have something special in mind? We love the idea of creating
              meaningful, personalized pieces. Tell us about your inspiration
              and what you'd love to have made.
            </p>
            <span className="contact-detail">
              MADE WITH LOVE & A LITTLE WHIMSY
            </span>

            <div style={{ marginTop: '35px' }}>
              <h3>Find Us Around the Web</h3>
              <p>
                Follow along for little creative moments, new shop arrivals,
                handmade treasures, and inspiration.
              </p>
              <a className="contact-detail" href="https://www.instagram.com/birdieblueboutique/" target="_blank" rel="noreferrer">@BIRDIEBLUEBOUTIQUE</a>
            </div>

            <div style={{ marginTop: '35px' }}>
              <h3>Our Little Promise</h3>
              <p>
                Every message matters. We're building a shop where creativity,
                kindness, and community always have a place.
              </p>
            </div>
          </div>
        </div>
        <BackToTop />
      </div>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/collections/:categorySlug"
          element={<CollectionPage />}
        />
        <Route
          path="/collections/:categorySlug/:subcategorySlug"
          element={<SubcategoryPage />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App