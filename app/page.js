import assets from '../lib/generated-assets.json';
import { experiences, reviews } from '../lib/content';
import Header from '../components/Header';
import Picture from '../components/Picture';
import VillaShowcase from '../components/VillaShowcase';
import RetreatRail from '../components/RetreatRail';
import BookingForm from '../components/BookingForm';
import LayoutMetrics from '../components/LayoutMetrics';
import Motion from '../components/Motion';

export default function Home() {
  return (
    <>
      <Header />
      <Motion />
      <LayoutMetrics />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media" data-hero-media>
            <Picture asset={assets.hero} alt="Bagus Jati villa nestled in the tropical highland forest" sizes="100vw" priority />
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <h1 id="hero-title">
              <span className="hero-mask"><span data-hero-line>Escape.</span></span>
              <span className="hero-mask"><span data-hero-line>Breathe.</span></span>
              <span className="hero-mask"><span data-hero-line>Heal.</span></span>
            </h1>
            <p data-hero-after>Bagus Jati is a health and wellbeing retreat in the highlands of Tegallalang, Northern Ubud.</p>
            <div className="hero-actions" data-hero-after>
              <a className="button button-light" href="#resort">Explore the retreat</a>
              <a className="button button-outline" href="#booking">Reserve your stay</a>
            </div>
          </div>
          <ul className="hero-facts" data-hero-after aria-label="Resort facts">
            <li>Five hectares of hillside gardens</li>
            <li>750 metres above sea level</li>
            <li>Gianyar, Bali</li>
          </ul>
        </section>

        <section className="section fit-section section-cream" id="resort" aria-labelledby="resort-title">
          <div className="section-shell">
            <div className="split-heading">
              <h2 id="resort-title">Luxury in the highlands of Ubud</h2>
              <p>Tropical forest, mountain air and holistic Balinese hospitality shape every stay.</p>
            </div>
            <div className="resort-layout">
              <div className="resort-collage" data-reveal>
                <div className="resort-main-image leaf-frame">
                  <Picture asset={assets['resort-main']} alt="Traditional Balinese compound and gardens at Bagus Jati" sizes="(max-width: 800px) 92vw, 48vw" />
                </div>
                <div className="resort-inset oval-frame">
                  <Picture asset={assets['resort-aerial']} alt="Aerial view across the resort’s lush tropical grounds" sizes="260px" />
                </div>
              </div>
              <div className="resort-notes">
                <div className="resort-note-list" role="group" aria-label="Resort principles; scroll horizontally on small screens" tabIndex={0}>
                  <article>
                    <h3>Tri Hita Karana</h3>
                    <p>Harmony between people, nature and the divine.</p>
                  </article>
                  <article>
                    <h3>A restorative climate</h3>
                    <p>Fresh mountain air and temperatures around 20–25°C.</p>
                  </article>
                  <article>
                    <h3>Responsible by nature</h3>
                    <p>Local sourcing, organic produce and support for nearby artisans.</p>
                  </article>
                </div>
                <a className="text-link" href="#experiences">Explore the resort experience</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section fit-section section-sand" id="villas" aria-labelledby="villas-title">
          <div className="section-shell">
            <div className="split-heading">
              <h2 id="villas-title">Private space, forest views</h2>
              <p>From a superior chalet to a two-bedroom royal suite, each stay opens to the landscape.</p>
            </div>
            <VillaShowcase />
          </div>
        </section>

        <section className="section fit-section section-forest" id="retreats" aria-labelledby="retreats-title">
          <div className="section-shell">
            <div className="split-heading">
              <h2 id="retreats-title">A retreat with purpose</h2>
              <p>Choose a guided path through yoga, spa, nutrition, spiritual healing or shared wellness.</p>
            </div>
            <RetreatRail />
          </div>
        </section>

        <section className="section fit-section section-paper" id="experiences" aria-labelledby="experiences-title">
          <div className="section-shell experience-shell">
            <div className="experience-intro">
              <div>
                <h2 id="experiences-title">Days shaped by nature</h2>
                <p>Move, restore, cook and discover with experiences rooted in the resort’s surroundings.</p>
              </div>
              <div className="experience-intro-photo leaf-frame" data-reveal>
                <Picture asset={assets['farm-greens']} alt="Fresh organic greens growing in the Bagus Jati farm" sizes="300px" />
              </div>
            </div>
            <div className="experience-mosaic">
              {experiences.map((experience, index) => (
                <article className={`experience-item experience-item-${index + 1}`} key={experience.name}>
                  <div className="experience-photo">
                    <Picture asset={assets[experience.asset]} alt={experience.alt} sizes="(max-width: 700px) 46vw, 30vw" />
                  </div>
                  <div>
                    <h3>{experience.name}</h3>
                    <p>{experience.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section fit-section section-sand" id="dining" aria-labelledby="dining-title">
          <div className="section-shell">
            <div className="split-heading">
              <h2 id="dining-title">The forest, served at the table</h2>
              <p>Fresh produce, Balinese flavours and wholesome cooking connect the organic farm to every plate.</p>
            </div>
            <div className="dining-layout">
              <div className="dining-main-photo" data-reveal>
                <Picture asset={assets['surya-restaurant']} alt="Warm timber interior of Surya Restaurant" sizes="(max-width: 800px) 100vw, 58vw" />
              </div>
              <div className="dining-details">
                <article>
                  <h3>Surya Restaurant</h3>
                  <p>Indonesian and international dishes using produce from the resort gardens.</p>
                </article>
                <article>
                  <h3>Ishwari Poolside Café</h3>
                  <p>Poolside dining and floating brunch with tropical views.</p>
                </article>
                <div className="dining-pair">
                  <div className="oval-frame"><Picture asset={assets['garden-dining']} alt="Fresh garden salad prepared at Bagus Jati" sizes="240px" /></div>
                  <div><Picture asset={assets['floating-brunch']} alt="Floating brunch served in the resort pool" sizes="240px" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section fit-section section-forest weddings-section" id="weddings" aria-labelledby="weddings-title">
          <div className="section-shell wedding-layout">
            <div className="wedding-copy">
              <h2 id="weddings-title">Weddings, retreats and gatherings</h2>
              <p>Wisnu Pavilion, Balinese Djaja Compound and Ishwari Poolside Café offer distinctive settings surrounded by nature.</p>
              <p>A dedicated resort team supports weddings, corporate retreats and private events.</p>
              <a className="button button-light" href="#booking">Plan your gathering</a>
            </div>
            <div className="wedding-collage" data-reveal>
              <div className="wedding-main leaf-frame"><Picture asset={assets.wedding} alt="Floral-decorated wedding chairs overlooking the Bagus Jati gardens" sizes="(max-width: 800px) 88vw, 45vw" /></div>
              <div className="wedding-inset oval-frame"><Picture asset={assets['garden-event']} alt="Outdoor lounge arrangement for a garden event" sizes="250px" /></div>
            </div>
          </div>
        </section>

        <section className="section reviews-section" aria-labelledby="reviews-title">
          <div className="reviews-backdrop"><Picture asset={assets['superior-chalet']} alt="" sizes="100vw" /></div>
          <div className="section-shell reviews-content">
            <div className="split-heading">
              <h2 id="reviews-title">Notes from the forest</h2>
              <p>Reflections from guests who came to rest, reconnect and restore.</p>
            </div>
            <div className="review-grid">
              {reviews.map((review) => (
                <figure className="review-card" key={review.name}>
                  <blockquote>“{review.quote}”</blockquote>
                  <figcaption><strong>{review.name}</strong><span>{review.date}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section booking-section" id="booking" aria-labelledby="booking-title">
          <div className="section-shell booking-layout">
            <div className="booking-intro">
              <div>
                <h2 id="booking-title">Plan your stay in the forest</h2>
                <p>Share your preferred dates, villa or retreat with the Bagus Jati reservations team.</p>
              </div>
              <address>
                <span>Br. Jati, Desa Sebatu, Tegallalang, Gianyar, Bali 80561</span>
                <a href="tel:+62361901888">+62 361 901888</a>
                <a href="mailto:reservation@bagusjati.com">reservation@bagusjati.com</a>
              </address>
              <div className="booking-photo leaf-frame">
                <Picture asset={assets['resort-main']} alt="Balinese hospitality within the Bagus Jati gardens" sizes="360px" />
              </div>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#main-content">Bagus Jati</a>
          <nav aria-label="Footer navigation">
            <a href="#villas">Villas</a>
            <a href="#retreats">Retreats</a>
            <a href="#dining">Dining</a>
            <a href="#weddings">Events</a>
          </nav>
          <a href="mailto:info@bagusjati.com">info@bagusjati.com</a>
        </div>
        <div className="footer-base">
          <span>© 2026 Bagus Jati. All rights reserved.</span>
          <span>Health &amp; Wellbeing Retreat, Gianyar, Bali</span>
        </div>
      </footer>
    </>
  );
}
