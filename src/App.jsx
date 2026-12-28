
import { BrowserRouter, Routes, Route, Link, useParams, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'

const BUSINESS_EMAIL = 'birdieblueboutique@gmail.com'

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
    supplies: 'Handmade felted hoop designs, wool textures, and custom details shaped around your inspiration.',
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
    beginner: 'New to embroidery? Start with simple designs, a few basic stitches, and the supplies that help you feel comfortable learning at your own pace.',
    experienced: 'For longtime stitchers, explore ideas for more detailed designs, thoughtful color combinations, decorative techniques, and finishing touches.',
    projects: 'Think personalized gifts, decorative hoops, clothing details, keepsakes, seasonal designs, and small pieces made with meaning.',
    supplies: 'Personalized bag tags, embroidered apparel, custom lettering, and simple stitched designs.',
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
    supplies: 'Original hand painted canvas designs in a variety of thoughtful themes and styles.',
    art: 'Stitch a little beauty.',
    artCaption: 'Make something timeless.',
  },
]

const shopOptions = {
  'needle-felt': [
    {
      id: 'needle-felt-handmade-felted-hoops',
      name: 'Handmade Felted Hoops',
      description: 'One-of-a-kind felted art, made by hand.',
      type: 'inventory',
      intro: 'Explore handmade felted hoop art, each piece carefully shaped from wool and created with its own personality.',
    },
    {
      id: 'needle-felt-custom-hoops',
      name: 'Custom Hoops',
      description: 'A felted hoop designed around your idea.',
      type: 'custom',
      intro: 'Dreaming of a special felted hoop? Share your design inspiration and a few details to begin planning a one-of-a-kind piece.',
    },
  ],
  embroidery: [
    {
      id: 'embroidery-bag-tags',
      name: 'Bag Tags',
      description: 'Personalized details for your favorite bags.',
      type: 'inventory',
      intro: 'Browse embroidered bag tags and thoughtful personalized details to make your everyday bags feel a little more like you.',
    },
    {
      id: 'embroidery-apparel',
      name: 'Apparel',
      description: 'A little stitch of personality to wear.',
      type: 'inventory',
      intro: 'Discover embroidered details for clothing, from simple personal touches to sweet designs made to wear.',
    },
    {
      id: 'embroidery-custom',
      name: 'Custom',
      description: 'Personalized embroidery made just for you.',
      type: 'custom',
      intro: 'Choose an item, a font, and an optional simple image. Add your notes so we can understand the little details that make your idea yours.',
    },
  ],
  needlepoint: [
    {
      id: 'needlepoint-hand-painted-canvas',
      name: 'Hand Painted Canvas',
      description: 'Original canvas designs, painted with care.',
      type: 'inventory',
      intro: 'Explore hand painted needlepoint canvases made to inspire your next slow, lovely stitching project.',
    },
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
  supplies: [
    'Creative Essentials',
    'Little Details',
    'Project Favorites',
    'More to Explore',
  ],
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let attempts = 0
    let frameId

    const scrollToLocation = () => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))

        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }

        attempts += 1
        if (attempts < 20) {
          frameId = requestAnimationFrame(scrollToLocation)
          return
        }
      }

      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    frameId = requestAnimationFrame(scrollToLocation)

    return () => cancelAnimationFrame(frameId)
  }, [pathname, hash])

  return null
}

function Header() {
  return (
    <>
      <div className="announcement">
        A LITTLE CREATIVITY, A LITTLE VINTAGE CHARM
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

      <small>Social links coming soon.</small>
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
              Create something<em> beautiful.</em>
            </h2>
            <p>
              A charming little corner for creative souls. Discover handcrafted
              gifts, thoughtfully curated supplies, and inspiration for your
              next project.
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
                <Link className="text-link" to={`/collections/${item.id}`}>
                  EXPLORE {item.name.toUpperCase()} →
                </Link>
              </div>

              <div className="shop-section-art">
                <span>{['✿', '❀', '✽'][Number(item.number) - 1]}</span>
                <h3>{item.art}</h3>
                <p>{item.artCaption}</p>
              </div>
            </div>

            <SubcategoryCards category={item.id} />
          </section>
        ))}

        <section className="featured" id="featured">
          <SectionHeading
            eyebrow="A FEW THINGS WE LOVE"
            title="Featured Finds"
            description="A special place for our favorite products and new arrivals."
          />

          <div className="featured-grid">
            <div className="featured-card">
              <span>✿</span>
              <h3>Embroidery Favorites</h3>
              <p>Lovely supplies for your next stitching project.</p>
            </div>
            <div className="featured-card">
              <span>❀</span>
              <h3>Needle Felt Favorites</h3>
              <p>Little tools and treasures for woolly creations.</p>
            </div>
            <div className="featured-card">
              <span>✽</span>
              <h3>Needlepoint Favorites</h3>
              <p>Beautiful canvases, threads, and stitching essentials.</p>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <img
            src="/birdie-blue-logo.png"
            alt="Birdie Blue Boutique bluejay"
          />

          <div className="about-content">
            <span className="eyebrow">THE HEART BEHIND THE BLUEBIRD</span>
            <h2>A little story behind the bluebird.</h2>

            <p>
              Sometimes, finding your purpose means finding your way back to
              something you have always loved.
            </p>
            <p>
              After years of searching, exploring different paths, and
              wondering where creativity fit into my life, I began to
              rediscover the joy of making things with my hands. I realized
              that creativity had been there all along. It was a gift from God,
              one I wanted to embrace and share.
            </p>
            <p>
              The bluebird holds a special place in this story. On the morning
              of my wedding, a bluebird appeared, becoming a little reminder of
              beauty, hope, and the unexpected moments that make life special.
            </p>
            <p>
              Birdie Blue Boutique was created from that love of creativity
              and those little moments of inspiration.
            </p>
            <p>
              My hope is for this shop to feel like a little craft store tucked
              away in a cozy corner of the world — a slow morning at home,
              birds outside the window, and something lovely waiting to be
              made.
            </p>
            <p>
              A home for the hobbyist, filled with handcrafted gifts and
              thoughtfully curated supplies.
            </p>
            <p>
              <strong>Welcome to Birdie Blue Boutique.</strong>
            </p>
            <Link className="text-link" to="/#collections">
              FIND YOUR LITTLE CORNER OF THE SHOP →
            </Link>
          </div>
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
              <h3>Do you offer custom orders?</h3>
              <p>
                Yes! Visit our Custom section under Needle Felt or Embroidery
                to share your idea and request a personalized creation.
              </p>
            </div>
            <div className="featured-card">
              <span>✿</span>
              <h3>Will you sell craft supplies?</h3>
              <p>
                Absolutely! The shop is being built around handmade treasures
                and thoughtfully curated supplies for creative hobbies.
              </p>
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
    { title: 'What You May Find Here', text: collection.supplies },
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
              <span>{['✿', '❀', '✽'][Number(collection.number) - 1]}</span>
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

function ProductPlaceholder({ number, type, category }) {
  const names = placeholderNames[type]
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
        <h3>{names[number - 1]}</h3>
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
      : 'Gather Your Supplies'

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
                {Array.from({ length: 4 }, (_, index) => (
                  <ProductPlaceholder
                    key={`${item.id}-${index}`}
                    number={index + 1}
                    type={item.type}
                    category={categorySlug}
                  />
                ))}
              </div>
            )}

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

  const sections = isFelt
    ? [
        {
          id: 'design',
          label: 'Design inspiration',
          options: ['Image', 'Names', 'Phrase'],
          hint: 'Describe the image, name, or phrase you have in mind.',
        },
        {
          id: 'shape',
          label: 'Size and shape',
          options: ['Square', 'Round'],
          hint: 'Share a preferred size or any shape details.',
        },
        {
          id: 'background',
          label: 'Background color and style',
          options: ['Solid color', 'Stripes', 'Polka dots', 'Floral', 'Checkerboard', 'Other pattern'],
          hint: 'Tell us the colors or pattern details you would love.',
        },
      ]
    : [
        {
          id: 'item',
          label: 'What would you like embroidered?',
          options: ['Shirt', 'Hat', 'Pants', 'Towels', 'Bag Tag', 'Scrapbook', 'Other'],
          hint: 'Include the item type, color, placement, and any sizing details.',
        },
        {
          id: 'font',
          label: 'Font style',
          options: ['Sweet Script', 'Simple Serif', 'Soft Rounded', 'Playful Print', 'Classic Block', 'Choose for me'],
          hint: 'Describe the lettering style or share a font preference.',
        },
        {
          id: 'image',
          label: 'Simple embroidery image',
          options: ['None', 'Flower', 'Heart', 'Butterfly', 'Star', 'Bow', 'Leaf', 'Smiley Face', 'Small Animal', 'Other simple design'],
          hint: 'Describe the image, placement, or any changes you would like.',
        },
      ]

  const formTitle = isFelt
    ? 'Custom Felted Hoop Request'
    : 'Custom Embroidery Request'

  return (
    <section className="custom-order-panel">
      <div className="custom-order-heading">
        <span className="eyebrow">LET'S MAKE SOMETHING PERSONAL</span>
        <h3>{isFelt ? 'Design Your Custom Felted Hoop' : 'Plan Your Custom Embroidery'}</h3>
        <p>
          {isFelt
            ? 'Choose the details that will help bring your felted hoop idea to life.'
            : 'Choose a few starting details for your embroidered piece. Simple designs work best for our basic embroidery-machine setup.'}
        </p>
      </div>

      <form
        className="custom-order-form"
        action={`https://formsubmit.co/${BUSINESS_EMAIL}`}
        method="POST"
        encType="multipart/form-data"
      >
        <input type="hidden" name="_subject" value={`New ${formTitle} - Birdie Blue Boutique`} />
        <input type="hidden" name="_template" value="table" />
        <input
          type="hidden"
          name="_autoresponse"
          value="Thank you for reaching out to Birdie Blue Boutique! We received your custom order inquiry and are so glad you shared your idea with us. We will review your details and get back to you as soon as we can. Please remember that this is an inquiry, not a confirmed order. We will confirm pricing and timing with you before beginning your creation. With love, Birdie Blue Boutique."
        />

        <input
          type="text"
          name="_honey"
          tabIndex="-1"
          autoComplete="off"
          aria-hidden="true"
          style={{ display: 'none' }}
        />

        <div className="custom-order-fields">
          <div className="custom-order-field">
            <label htmlFor={`custom-${category}-name`}>
              <span className="custom-field-number">01</span>
              Your name *
            </label>
            <input
              id={`custom-${category}-name`}
              type="text"
              name="Customer name"
              placeholder="Your first and last name"
              autoComplete="name"
              required
            />
          </div>

          <div className="custom-order-field">
            <label htmlFor={`custom-${category}-email`}>
              <span className="custom-field-number">02</span>
              Your email address *
            </label>
            <input
              id={`custom-${category}-email`}
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          {sections.map((section, index) => (
            <div className="custom-order-field" key={section.id}>
              <label htmlFor={`custom-${category}-${section.id}`}>
                <span className="custom-field-number">
                  {String(index + 3).padStart(2, '0')}
                </span>
                {section.label} *
              </label>

              <select
                id={`custom-${category}-${section.id}`}
                name={section.label}
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Choose an option
                </option>
                {section.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <textarea
                rows="2"
                name={`${section.label} additional details`}
                placeholder={section.hint}
                aria-label={`${section.label} extra details`}
              />
            </div>
          ))}
        </div>

        <div className="custom-order-extra">
          <label htmlFor={`custom-${category}-notes`}>
            Anything else you'd like us to know?
          </label>
          <textarea
            id={`custom-${category}-notes`}
            name="Additional notes"
            rows="4"
            placeholder="Share any other ideas, colors, measurements, or special details..."
          />
        </div>

        <div className="custom-order-extra">
          <label htmlFor={`custom-${category}-photo`}>
            Add a reference photo (optional)
          </label>
          <p>
            Have an inspiration photo, color palette, or example? Attach it
            here. Please upload an image no larger than 10 MB.
          </p>
          <input
            id={`custom-${category}-photo`}
            type="file"
            name="Reference photo"
            accept="image/png,image/jpeg,image/webp"
          />
        </div>

        <div className="custom-order-notice">
          <strong>A little note before you send:</strong> This form sends a
          custom-order inquiry, not a paid order. We'll review your idea and
          contact you to confirm the design, price, and estimated timeline
          before any work begins.
        </div>

        <button type="submit" className="shop-button">
          SEND MY CUSTOM REQUEST
        </button>

        <p className="contact-note">
          Your request will be sent to Birdie Blue Boutique. We look forward
          to seeing what you have in mind!
        </p>
      </form>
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
          <p>
            Have a question, an idea for a custom creation, or just want to
            share what you're making? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>A Little Note From You</h3>
            <p>
              Whether you're curious about a product, interested in a custom
              order, or simply want to say hello, this is the place to start.
            </p>

            <form
              className="contact-form"
              action={`https://formsubmit.co/${BUSINESS_EMAIL}`}
              method="POST"
            >
              <input type="hidden" name="_subject" value="New Website Message - Birdie Blue Boutique" />
              <input type="hidden" name="_template" value="table" />
              <input
                type="text"
                name="_honey"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <label>
                Your Name *
                <input
                  type="text"
                  name="Customer name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                Your Email *
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                What Can We Help With?
                <select name="Topic" defaultValue="">
                  <option value="" disabled>Choose a topic</option>
                  <option>Product Question</option>
                  <option>Custom Order</option>
                  <option>Shipping Question</option>
                  <option>Something Else</option>
                </select>
              </label>

              <label>
                Your Message *
                <textarea
                  name="Message"
                  placeholder="Write us a little note..."
                  required
                />
              </label>

              <button type="submit">
                SEND YOUR MESSAGE
              </button>
            </form>

            <p className="contact-note">
              Messages are sent directly to Birdie Blue Boutique.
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
              <span className="contact-detail">SOCIAL LINKS COMING SOON</span>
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
      </div>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
