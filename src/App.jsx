import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Menu,
  X,
  Phone,
  MessageCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";

/* =========================================================
   SKV FLORAL BOUTIQUE
   Complete React App
========================================================= */

/* =========================================================
   IMAGE HELPER
========================================================= */

const img = (number) =>
  `/images/${String(number).padStart(2, "0")}.jpg`;

/* =========================================================
   CATEGORY DATA
========================================================= */

const categories = [
  "All",
  "Garlands",
  "Saami Alangaram",
  "Festival Decoration",
  "Stage Decoration",
];

/* =========================================================
   GALLERY DATA
   Uses actual filenames from public/images
========================================================= */

const gallery = [
  {
    id: 1,
    image: "01.jpg",
    category: "Garlands",
    title: "Sacred Garland",
    orientation: "portrait",
  },
  {
    id: 2,
    image: "02.jpg",
    category: "Garlands",
    title: "Traditional Garland",
    orientation: "portrait",
  },
  {
    id: 4,
    image: "04.jpg",
    category: "Garlands",
    title: "Floral Garland",
    orientation: "landscape",
  },
  {
    id: 6,
    image: "06.jpg",
    category: "Garlands",
    title: "Wedding Garland",
    orientation: "portrait",
  },
  {
    id: 7,
    image: "07.jpg",
    category: "Garlands",
    title: "Garland Design",
    orientation: "square",
  },
  {
    id: 8,
    image: "08.jpg",
    category: "Garlands",
    title: "Door Decoration",
    orientation: "portrait",
  },
  {
    id: 9,
    image: "09.jpg",
    category: "Garlands",
    title: "Floral Garland",
    orientation: "portrait",
  },
  {
    id: 10,
    image: "10.jpg",
    category: "Garlands",
    title: "Temple Garland",
    orientation: "portrait",
  },
  {
    id: 11,
    image: "11.jpg",
    category: "Saami Alangaram",
    title: "Saami Alangaram",
    orientation: "landscape",
  },
  {
    id: 12,
    image: "12.jpg",
    category: "Saami Alangaram",
    title: "Temple Decoration",
    orientation: "portrait",
  },
  {
    id: 13,
    image: "13.jpg",
    category: "Saami Alangaram",
    title: "Divine Decoration",
    orientation: "portrait",
  },
  {
    id: 14,
    image: "14.jpg",
    category: "Saami Alangaram",
    title: "Saami Alangaram",
    orientation: "portrait",
  },
  {
    id: 23,
    image: "23.jpg",
    category: "Saami Alangaram",
    title: "Traditional Alangaram",
    orientation: "portrait",
  },
  {
    id: 15,
    image: "15.jpg",
    category: "Festival Decoration",
    title: "Festival Decoration",
    orientation: "portrait",
  },
  {
    id: 16,
    image: "16.jpg",
    category: "Festival Decoration",
    title: "Traditional Decoration",
    orientation: "portrait",
  },
  {
    id: 17,
    image: "17.jpg",
    category: "Festival Decoration",
    title: "Floral Arrangement",
    orientation: "landscape",
  },
  {
    id: 18,
    image: "18.jpg",
    category: "Festival Decoration",
    title: "Temple Decoration",
    orientation: "landscape",
  },
  {
    id: 19,
    image: "19.jpg",
    category: "Festival Decoration",
    title: "Floral Design",
    orientation: "portrait",
  },
  {
    id: 20,
    image: "20.jpg",
    category: "Festival Decoration",
    title: "Floral Decoration",
    orientation: "landscape",
  },
  {
    id: 21,
    image: "21.jpg",
    category: "Festival Decoration",
    title: "Traditional Floral Design",
    orientation: "portrait",
  },
  {
    id: 24,
    image: "24.jpg",
    category: "Stage Decoration",
    title: "Floral Stage Decoration",
    orientation: "landscape",
  },
  {
    id: 25,
    image: "25.jpg",
    category: "Stage Decoration",
    title: "Stage Decoration",
    orientation: "portrait",
  },
];

/* =========================================================
   COLLECTIONS
========================================================= */

const collections = [
  {
    number: "01",
    title: "Wedding Garlands",
    subtitle: "CRAFTED FOR YOUR SPECIAL DAY",
    image: "/images/06.jpg",
  },
  {
    number: "02",
    title: "Saami Alangaram",
    subtitle: "DIVINE FLORAL ARTISTRY",
    image: "/images/14.jpg",
  },
  {
    number: "03",
    title: "Stage Decoration",
    subtitle: "CELEBRATIONS IN BLOOM",
    image: "/images/25.jpg",
  },
];

/* =========================================================
   PETAL DATA
========================================================= */

const petalData = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  delay: (i * 1.7) % 7,
  duration: 5 + ((i * 3) % 5),
  size: 8 + ((i * 7) % 13),
}));

/* =========================================================
   PETALS COMPONENT
========================================================= */

function Petals({ enabled }) {
  if (!enabled) return null;

  return (
    <div className="petal-container" aria-hidden="true">
      {petalData.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.4}px`,
          }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   REVEAL ANIMATION
========================================================= */

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================
   HEADER
========================================================= */

function Header({ onLogoClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["Our Story", "#about"],
    ["Collections", "#collections"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="brand"
          onClick={onLogoClick}
          aria-label="SKV Floral Boutique logo"
        >
          <span className="brand-icon ganapathy-symbol">ॐ</span>

          <span className="brand-text">
            <span className="brand-name">SKV</span>
            <span className="brand-subtitle">
              FLORAL BOUTIQUE
            </span>
          </span>
        </button>

        <nav
          className={`desktop-nav ${
            menuOpen ? "mobile-open" : ""
          }`}
        >
          {links.map(([label, href]) => (
            <a
              href={href}
              key={label}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Enquire
            <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

/* =========================================================
   HERO SECTION
========================================================= */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo">
        <img
          src={img(22)}
          alt="SKV Floral Boutique floral artistry"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.1,
          }}
        >
          <p className="hero-tag">
            <span />
            FLOWERS · TRADITION · ARTISTRY
          </p>

          <h1>
            The art of
            <br />
            <em>beautiful</em>
            <br />
            moments.
          </h1>

          <p className="hero-description">
            Where timeless traditions meet
            <br />
            the beauty of flowers.
          </p>

          <a
            href="#collections"
            className="button button-light"
          >
            Discover our creations
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <span>CRAFTED WITH LOVE</span>

        <a href="#about">
          SCROLL TO DISCOVER
          <span className="scroll-line" />
        </a>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT SECTION
========================================================= */

function About() {
  return (
    <section
      className="about-section section-padding"
      id="about"
    >
      <Reveal className="about-heading">
        <p className="eyebrow">A LITTLE ABOUT US</p>

        <h2>
          Flowers are more
          <br />
          than beautiful.
          <br />
          <em>They hold meaning.</em>
        </h2>
      </Reveal>

      <Reveal className="about-body">
        <Flower2 className="about-flower" />

        <p>
          At SKV Floral Boutique, we believe every flower
          carries a story. From sacred garlands and divine
          alangaram to unforgettable wedding celebrations,
          every creation is made with care, creativity and
          a deep love for tradition.
        </p>

        <a href="#gallery" className="text-link">
          Explore our artistry
          <ArrowRight size={17} />
        </a>
      </Reveal>
    </section>
  );
}

/* =========================================================
   COLLECTIONS SECTION
========================================================= */

function Collections() {
  return (
    <section
      className="collections-section section-padding"
      id="collections"
    >
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">CURATED WITH CARE</p>

          <h2>
            Our <em>collections.</em>
          </h2>
        </div>

        <p className="section-description">
          Every occasion deserves its own floral story.
        </p>
      </Reveal>

      <div className="collection-grid">
        {collections.map((item, index) => (
          <motion.a
            href="#gallery"
            className={`collection-card collection-${index + 1}`}
            key={item.number}
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: index * 0.1,
              duration: 0.7,
            }}
          >
            <div className="collection-image">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="collection-overlay" />

              <span className="collection-number">
                {item.number}
              </span>

              <span className="collection-arrow">
                <ArrowUpRight />
              </span>

              <div className="collection-caption">
                <p>{item.subtitle}</p>
                <h3>{item.title}</h3>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   FEATURE SECTION
========================================================= */

function Feature() {
  return (
    <section className="feature-section">
      <div className="feature-image">
        <img
          src={img(14)}
          alt="Floral artistry"
          loading="lazy"
        />
      </div>

      <div className="feature-content">
        <Reveal>
          <p className="eyebrow">THE SKV SIGNATURE</p>

          <h2>
            An eye for detail.
            <br />
            <em>A heart for flowers.</em>
          </h2>

          <p className="feature-description">
            We combine the beauty of nature with thoughtful
            design to create floral arrangements that feel
            personal, meaningful and unforgettable.
          </p>

          <a href="#contact" className="text-link">
            Create something beautiful
            <ArrowRight size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   GALLERY DECORATIVE TILE
========================================================= */

function DecorativeFlowerTile({ id }) {
  return (
    <motion.div
      key={id}
      layout
      className="gallery-decor-tile"
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
      }}
    >
      <div className="decor-flower decor-flower-large">
        ✿
      </div>

      <div className="decor-flower decor-flower-small">
        ❀
      </div>

      <div className="decor-leaf">
        ❧
      </div>

      <span className="decor-label">
        THE LANGUAGE
        <br />
        OF FLOWERS
      </span>
    </motion.div>
  );
}

/* =========================================================
   GALLERY QUOTE TILE
========================================================= */

function GalleryQuoteTile({ id }) {
  return (
    <motion.div
      key={id}
      layout
      className="gallery-quote-tile"
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
    >
      <span className="quote-symbol">“</span>

      <p>
        Some moments
        <br />
        deserve to
        <br />
        <em>blossom forever.</em>
      </p>

      <span className="quote-bottom">
        SKV FLORAL BOUTIQUE
      </span>
    </motion.div>
  );
}

/* =========================================================
   GALLERY IMAGE CARD
========================================================= */

function GalleryCard({ item, onClick }) {
  return (
    <motion.button
      layout
      className={`gallery-card ${item.orientation || ""}`}
      initial={{
        opacity: 0,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.9,
      }}
      transition={{
        duration: 0.35,
      }}
      onClick={onClick}
    >
      <img
        src={`/images/${item.image}`}
        alt={item.title}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      <div className="gallery-card-overlay">
        <div>
          <span>{item.category}</span>
          <h3>{item.title}</h3>
        </div>

        <ArrowUpRight className="gallery-card-icon" />
      </div>
    </motion.button>
  );
}

/* =========================================================
   LIGHTBOX
========================================================= */

function GalleryLightbox({
  selected,
  filtered,
  onClose,
  onNext,
  onPrevious,
}) {
  if (!selected) return null;

  return (
    <AnimatePresence>
      {selected && (
        <motion.div
          className="lightbox"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
        >
          <button
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close image"
          >
            <X />
          </button>

          <button
            className="lightbox-arrow previous"
            onClick={(event) => {
              event.stopPropagation();
              onPrevious();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>

          <motion.div
            className="lightbox-content"
            key={selected.id}
            initial={{
              opacity: 0,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={`/images/${selected.image}`}
              alt={selected.title}
            />

            <div className="lightbox-caption">
              <span>{selected.category}</span>
              <h3>{selected.title}</h3>
            </div>
          </motion.div>

          <button
            className="lightbox-arrow next"
            onClick={(event) => {
              event.stopPropagation();
              onNext();
            }}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>

          <span className="lightbox-counter">
            {filtered.findIndex(
              (item) => item.id === selected.id
            ) + 1}
            {" / "}
            {filtered.length}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   GALLERY SECTION
========================================================= */

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "All"
      ? gallery
      : gallery.filter(
          (item) => item.category === filter
        );

  /* Decor tiles only appear in All */
  const galleryItems =
    filter === "All"
      ? [
          filtered[0],
          { type: "decor", id: "decor-1" },
          ...filtered.slice(1, 5),
          { type: "quote", id: "quote-1" },
          ...filtered.slice(5, 10),
          { type: "decor", id: "decor-2" },
          ...filtered.slice(10, 15),
          { type: "quote", id: "quote-2" },
          ...filtered.slice(15),
        ]
      : filtered;

  const currentIndex = selected
    ? filtered.findIndex(
        (item) => item.id === selected.id
      )
    : -1;

  const nextImage = () => {
    if (currentIndex < 0 || filtered.length === 0) return;

    setSelected(
      filtered[
        (currentIndex + 1) % filtered.length
      ]
    );
  };

  const previousImage = () => {
    if (currentIndex < 0 || filtered.length === 0) return;

    setSelected(
      filtered[
        (currentIndex - 1 + filtered.length) %
          filtered.length
      ]
    );
  };

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow = "";

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selected, currentIndex]);

  return (
    <section
      className="gallery-section section-padding"
      id="gallery"
    >
      {/* Gallery heading */}
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">
            A VISUAL JOURNEY
          </p>

          <h2>
            Made to be <em>remembered.</em>
          </h2>
        </div>

        <p className="section-description">
          Explore our floral creations.
        </p>
      </Reveal>

      {/* Filters */}
      <div className="gallery-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`gallery-filter ${
              filter === category ? "active" : ""
            }`}
            onClick={() => {
              setFilter(category);
              setSelected(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <motion.div
        layout
        className="gallery-grid"
      >
        <AnimatePresence mode="popLayout">
          {galleryItems.map((item) => {
            if (item.type === "decor") {
              return (
                <DecorativeFlowerTile
                  key={item.id}
                  id={item.id}
                />
              );
            }

            if (item.type === "quote") {
              return (
                <GalleryQuoteTile
                  key={item.id}
                  id={item.id}
                />
              );
            }

            return (
              <GalleryCard
                key={item.id}
                item={item}
                onClick={() => setSelected(item)}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Count */}
      <p className="gallery-count">
        {filtered.length} floral creations
      </p>

      {/* Lightbox */}
      <GalleryLightbox
        selected={selected}
        filtered={filtered}
        onClose={() => setSelected(null)}
        onNext={nextImage}
        onPrevious={previousImage}
      />
    </section>
  );
}

/* =========================================================
   EXPERIENCE SECTION
========================================================= */

function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-image">
        <img
          src={img(11)}
          alt="Floral decoration"
          loading="lazy"
        />
      </div>

      <div className="experience-content">
        <Reveal>
          <p className="eyebrow">
            YOUR SPECIAL MOMENT
          </p>

          <h2>
            Your celebration.
            <br />
            <em>Our creation.</em>
          </h2>

          <p>
            From the smallest detail to the grandest
            celebration, let flowers make your moments
            extraordinary.
          </p>

          <a
            href="#contact"
            className="button button-dark"
          >
            Let's talk about your event
            <ArrowRight size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT SECTION
========================================================= */

function Contact() {
  // Replace these with your boutique's actual details.
  const address = "..Keelanilaikottai,Karaikudi to Arantangi Road.. ";
  const phone1 = "+919789764739";
  const phone2 = "+91997695029";
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
   <section className="contact-section section-padding" id="contact">
  <Reveal className="contact-inner">

    {/* Decorative flower */}
    <Flower2 className="contact-flower" />

    {/* Heading */}
    <p className="eyebrow">LET'S CREATE SOMETHING</p>

    <h2>
      Beautiful things
      <br />
      <em>begin with a conversation.</em>
    </h2>

    <p className="contact-description">
      Tell us about your occasion. We'll help bring your floral vision to life.
    </p>

    {/* Action Buttons */}
    <div className="contact-actions">

      <a
        href="https://wa.me/91997695029"
        target="_blank"
        rel="noopener noreferrer"
        className="button button-dark"
      >
        <MessageCircle size={18} />
        <span>WhatsApp Enquiry</span>
        <ArrowUpRight size={17} />
      </a>

      <a
        href="tel:+919876543210"
        className="button button-outline"
      >
        <Phone size={17} />
        <span>Call Us</span>
      </a>

    </div>

    {/* Contact Information Cards */}
    <div className="contact-details">

      {/* Boutique Address */}
      <div className="contact-detail-card contact-address-card">

        <MapPin
          className="contact-detail-icon"
          size={24}
        />

        <span className="contact-detail-label">
          VISIT OUR BOUTIQUE
        </span>

        <p className="contact-address">
          {address}
        </p>

        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-detail-link"
        >
          <span>Get Directions</span>
          <ArrowUpRight size={15} />
        </a>

      </div>

      {/* Contact Numbers */}
      <div className="contact-detail-card contact-phone-card">

        <Phone
          className="contact-detail-icon"
          size={24}
        />

        <span className="contact-detail-label">
          CALL / CONTACT
        </span>

        <a
          href={`tel:${phone1}`}
          className="contact-phone"
        >
          {phone1}
        </a>

        <a
          href={`tel:${phone2}`}
          className="contact-phone"
        >
          {phone2}
        </a>

      </div>

    </div>

  </Reveal>
</section>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer({
  onLogoClick,
  onSecretFlowerClick,
}) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <button
          className="brand footer-brand"
          onClick={onLogoClick}
        >
          <Flower2 className="brand-icon" />

          <span className="brand-text">
            <span className="brand-name">SKV</span>
            <span className="brand-subtitle">
              FLORAL BOUTIQUE
            </span>
          </span>
        </button>

        <p>
          Rooted in tradition.
          <br />
          Blooming with elegance.
        </p>

        <a
          href="#home"
          className="footer-top-link"
        >
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom">
  <span>
    © {new Date().getFullYear()} SKV Floral Boutique
  </span>

  <button
    className="hidden-footer-flower"
    onClick={onSecretFlowerClick}
    aria-label="Secret flower"
  >
    ✿
  </button>

  <span>Made with love & flowers</span>
</div>
    </footer>
  );
}

/* =========================================================
   EASTER EGG 1
   SECRET GARDEN
   Activated with 4 logo clicks
========================================================= */

function EasterEgg({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="easter-egg"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
        >
          {/* Floating flowers */}
          <div className="egg-particles">
            {[
              "✿",
              "❀",
              "✾",
              "❋",
              "✽",
              "✿",
              "❀",
              "✾",
            ].map((flower, index) => (
              <span
                key={index}
                style={{
                  "--i": index,
                }}
              >
                {flower}
              </span>
            ))}
          </div>

          <motion.div
            className="easter-card"
            initial={{
              scale: 0.7,
              y: 40,
              rotate: -3,
            }}
            animate={{
              scale: 1,
              y: 0,
              rotate: 0,
            }}
            exit={{
              scale: 0.8,
              y: 20,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
            }}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <button
              className="egg-close"
              onClick={onClose}
              aria-label="Close secret"
            >
              <X />
            </button>

            <div className="egg-orbit">
              <Flower2 className="egg-flower-icon" />
            </div>

            <p className="egg-eyebrow">
              YOU FOUND OUR LITTLE SECRET
            </p>

            <h2>
              Every flower
              <br />
              <em>has a story.</em>
            </h2>

            <div className="egg-divider">
              <span />
              ✿
              <span />
            </div>

            <p className="egg-message">
              The most beautiful stories are the ones
              we create together.
              <br />
              <br />
              Thank you for visiting SKV Floral Boutique.
            </p>

            <div className="egg-flower">
              ✿
            </div>

            <button
              className="egg-return"
              onClick={onClose}
            >
              Return to the garden
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   EASTER EGG 2
   HIDDEN BLOOM
   Activated with 5 footer flower clicks
========================================================= */

function BloomEasterEgg({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
      <motion.div
        className="golden-bloom-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="golden-bloom-card"
          initial={{ opacity: 0, scale: 0.75, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="golden-bloom-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>

          <div className="golden-bloom-topline">
            <span>SKV FLORAL BOUTIQUE</span>
          </div>

          <div className="golden-bloom-symbol-wrapper">
            <div className="golden-bloom-orbit orbit-one"></div>
            <div className="golden-bloom-orbit orbit-two"></div>

            <motion.div
              className="golden-bloom-symbol"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: {
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              ✿
            </motion.div>

            <div className="golden-bloom-glow"></div>
          </div>

          <motion.div
            className="golden-bloom-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="golden-bloom-label">
              A SECRET GARDEN
            </span>

            <h2>
              The Golden
              <br />
              <span>Bloom</span>
            </h2>

            <div className="golden-bloom-divider">
              <span></span>
              ✦
              <span></span>
            </div>

            <p>
              Some flowers are meant to be discovered.
              <br />
              Some beauty exists beyond what the eyes can see.
            </p>

            <p className="golden-bloom-message">
              Thank you for finding this little secret.
              <br />
              May your world always bloom with beauty,
              <br />
              love, and golden moments.
            </p>

            <div className="golden-bloom-signature">
              <span>With love,</span>
              <strong>SKV Floral Boutique</strong>
            </div>
          </motion.div>

          <div className="golden-bloom-bottom">
            <span>✦</span>
            <span>EST. WITH LOVE</span>
            <span>✦</span>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   MAIN APP
========================================================= */

export default function App() {
  const [petals, setPetals] = useState(true);
  const [eggOpen, setEggOpen] = useState(false);
  const [secondEggOpen, setSecondEggOpen] = useState(false);
  const [firstEggSeen, setFirstEggSeen] = useState(false);
  const [secondEggSeen, setSecondEggSeen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [footerFlowerClicks, setFooterFlowerClicks] = useState(0);

  // Petals turn off automatically after 7 seconds.
  useEffect(() => {
    const timer = setTimeout(() => setPetals(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  // First Easter egg: opens 30 seconds after page load if not discovered.
  useEffect(() => {
    if (firstEggSeen || eggOpen || secondEggOpen) return;
    const timer = setTimeout(() => {
      setEggOpen(true);
      setFirstEggSeen(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, [firstEggSeen, eggOpen, secondEggOpen]);

  // Second Easter egg: opens 30 seconds after the first is closed,
  // unless the visitor already discovered it manually.
  useEffect(() => {
    if (!firstEggSeen || eggOpen || secondEggSeen || secondEggOpen) return;
    const timer = setTimeout(() => {
      setSecondEggOpen(true);
      setSecondEggSeen(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, [firstEggSeen, eggOpen, secondEggSeen, secondEggOpen]);

  const togglePetals = () => setPetals((previous) => !previous);

  // Easter Egg 1: four clicks on the SKV logo.
  const logoClick = () => {
    const count = logoClicks + 1;
    if (count >= 4) {
      setEggOpen(true);
      setFirstEggSeen(true);
      setLogoClicks(0);
    } else {
      setLogoClicks(count);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Easter Egg 2: five clicks on the hidden footer flower.
  const footerFlowerClick = () => {
    const count = footerFlowerClicks + 1;
    if (count >= 5) {
      setSecondEggOpen(true);
      setSecondEggSeen(true);
      setFooterFlowerClicks(0);
    } else {
      setFooterFlowerClicks(count);
    }
  };

  return (
    <>
      <Petals enabled={petals} />
      <Header onLogoClick={logoClick} />

      <main>
        <Hero />
        <About />
        <Collections />
        <Feature />
        <Gallery />
        <Experience />
        <Contact />
      </main>

      <Footer
        onLogoClick={logoClick}
        onSecretFlowerClick={footerFlowerClick}
      />

      <a
        href="https://wa.me/9876543210"
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="WhatsApp"
      >
        <MessageCircle />
        <span>Let's talk</span>
      </a>

      <button className="petal-toggle" onClick={togglePetals}>
        <Flower2 size={17} />
        <span>{petals ? "Petals On" : "Petals Off"}</span>
      </button>

      <EasterEgg open={eggOpen} onClose={() => setEggOpen(false)} />
      <BloomEasterEgg
        open={secondEggOpen}
        onClose={() => setSecondEggOpen(false)}
      />
    </>
  );
}
