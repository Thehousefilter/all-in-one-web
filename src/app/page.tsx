import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import {
  EMAIL,
  HISTORY,
  MORE_WORK,
  PHONE,
  PHONE_LINK,
  REVIEWS,
  SERVICES,
  SITE_URL,
  TOP_REVIEW,
  TOWNS,
  VIDEOS,
  WALL_STEPS,
} from "@/content";

const businessData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "All In One Home Improvement Services LLC",
  url: SITE_URL,
  telephone: "+1-815-516-3716",
  email: EMAIL,
  image: `${SITE_URL}/photos/wall3.jpg`,
  areaServed: TOWNS.map((town) => `${town}, IL`),
};

function Photo({ src, alt, caption, sizes }: { src: string; alt: string; caption: string; sizes: string }) {
  return (
    <figure>
      <div className="frame">
        <Image src={src} alt={alt} fill sizes={sizes} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} />

      <header className="site-header">
        <div className="wrap">
          <Image src="/logo.png" alt="All In One Home Improvement Services" width={1024} height={368} priority sizes="190px" />
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#reviews">Reviews</a>
            <a className="phone" href={PHONE_LINK}>
              {PHONE}
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero dark">
          <div className="wrap">
            <div className="hero-text">
              <h1>Landscaping, trees, concrete and remodeling. We do it all.</h1>
              <p>
                Frank and his crew have worked on yards and homes around Poplar Grove, Caledonia and Rockford for 13
                years.
              </p>
              <div className="buttons">
                <a className="button primary" href="#quote">
                  Get a free estimate
                </a>
                <a className="button outline" href={PHONE_LINK}>
                  Call or text Frank
                </a>
              </div>
            </div>
            <div className="hero-photos">
              <div className="frame tall">
                <Image
                  src="/photos/lift.jpg"
                  alt="A yellow lift raising a worker beside a tall tree while another worker holds the ropes"
                  fill
                  priority
                  sizes="(max-width: 900px) 55vw, 330px"
                />
              </div>
              <div className="frame">
                <Image
                  src="/photos/stones.jpg"
                  alt="A stone path by a pool, with the left stones dirty and the right stones cleaned"
                  fill
                  sizes="(max-width: 900px) 45vw, 270px"
                />
              </div>
              <div className="frame">
                <Image
                  src="/photos/patio.jpg"
                  alt="A finished gray stamped concrete patio along the back of a white house"
                  fill
                  sizes="(max-width: 900px) 90vw, 540px"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="quote" className="quote pale">
          <div className="wrap">
            <div className="quote-text">
              <h2>Tell us about the job</h2>
              <p>Pick what you need and say a few words. We will call you to set up a time to look at it.</p>
              <p>
                Have photos, or rather talk? Call or text <a href={PHONE_LINK}>{PHONE}</a>.
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <h2>What we do</h2>
            <div className="services">
              {SERVICES.map(({ title, text, photo }) => (
                <div className="service" key={title}>
                  <div className="thumb">
                    {photo ? (
                      <Image src={photo.src} alt={photo.alt} fill sizes="124px" />
                    ) : (
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <path d="M24 6v36M8.4 15l31.2 18M39.6 15 8.4 33M24 13l-5-5M24 13l5-5M24 35l-5 5M24 35l5 5" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="dark">
          <div className="wrap">
            <div className="story-head">
              <h2>From an old wall to a new patio</h2>
              <p>One job, start to finish: a new timber retaining wall with drainage, then a concrete patio on top.</p>
            </div>
            <div className="wide">
              <Photo
                src="/photos/wall3.jpg"
                alt="Workers finishing a new concrete patio held up by a new timber wall behind a white house"
                caption="The finished wall and patio"
                sizes="(max-width: 1240px) 100vw, 1200px"
              />
              <div className="wall-steps">
                {WALL_STEPS.map((step) => (
                  <Photo key={step.src} {...step} sizes="(max-width: 700px) 100vw, 390px" />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>More of our work</h2>
            <div className="more-work">
              {MORE_WORK.map((photo) => (
                <Photo key={photo.src} {...photo} sizes="(max-width: 700px) 50vw, 285px" />
              ))}
            </div>
          </div>
        </section>

        <section className="pale">
          <div className="wrap videos">
            <div>
              <h2>Watch the crew work</h2>
              <p>Real job videos from our Facebook page.</p>
            </div>
            <div className="video-links">
              {VIDEOS.map((url, index) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 44 44" aria-hidden="true">
                    <circle cx="22" cy="22" r="22" />
                    <path d="M17 13l15 9-15 9z" />
                  </svg>
                  Job video {index + 1}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="wrap">
            <h2 className="visually-hidden">What customers say</h2>
            <blockquote className="top-review">
              <p>&ldquo;{TOP_REVIEW.quote}&rdquo;</p>
              <footer>{TOP_REVIEW.name}</footer>
            </blockquote>
            <div className="reviews">
              {REVIEWS.map(({ job, quote, name }) => (
                <blockquote key={name}>
                  <h3>{job}</h3>
                  <p>&ldquo;{quote}&rdquo;</p>
                  <footer>{name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="pale">
          <div className="wrap">
            <div className="about">
              <div className="frame">
                <Image
                  src="/photos/crew.jpg"
                  alt="Two workers in orange shirts loading a yellow lift onto a trailer behind a white truck"
                  fill
                  sizes="(max-width: 900px) 100vw, 550px"
                />
              </div>
              <div>
                <h2>Started by Frank 13 years ago</h2>
                <p>
                  It began with landscaping, and the work grew from there. Now one number covers the yard, the driveway
                  and the kitchen.
                </p>
                <p>
                  <strong>Where we work:</strong> {TOWNS.join(", ")} and nearby.
                </p>
              </div>
            </div>
            <ol className="history">
              {HISTORY.map(({ when, what }) => (
                <li key={what}>
                  <span>{when}</span>
                  <strong>{what}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="site-footer dark">
        <div className="wrap">
          <div>
            <strong>All In One Home Improvement Services LLC</strong>
            <span>Serving Poplar Grove, Caledonia, Rockford and nearby</span>
          </div>
          <div>
            <a href={PHONE_LINK}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
