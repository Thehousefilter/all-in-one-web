import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import {
  EMAIL,
  GALLERY,
  GOOGLE_LISTING,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GRASS_JOB,
  HISTORY,
  PHONE,
  PHONE_LINK,
  REVIEWS,
  SERVICES,
  SITE_URL,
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

function GoogleRating() {
  return (
    <a className="rating" href={GOOGLE_LISTING} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">★★★★★</span>
      <strong>{GOOGLE_RATING} stars</strong> {GOOGLE_REVIEW_COUNT} Google reviews
    </a>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }} />

      <header className="site-header">
        <div className="wrap">
          <Image src="/logo.png" alt="All In One Home Improvement Services" width={1024} height={368} priority sizes="220px" />
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a className="button" href="#quote">
              Get a quote
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <Image className="hero-photo" src="/photos/wall3.jpg" alt="" fill priority sizes="110vw" />
          <div className="hero-text">
            <h1>
              One call to <em>fix it all.</em>
            </h1>
            <p>
              Landscaping, trees, concrete and remodeling around Poplar Grove, Caledonia and Rockford, by Frank and his
              crew.
            </p>
            <div className="buttons">
              <a className="button" href="#quote">
                Get a free estimate <span aria-hidden="true">→</span>
              </a>
              <a className="button outline" href="#work">
                See our work
              </a>
            </div>
            <GoogleRating />
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <h2>What we do</h2>
            <div className="services">
              {SERVICES.map(({ title, text, photo }) => (
                <article className={photo ? "service reveal" : "service plain reveal"} key={title}>
                  {photo && (
                    <div className="frame">
                      <Image src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} fill sizes="(max-width: 700px) 100vw, 400px" />
                    </div>
                  )}
                  <div className="service-text">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="story dark">
          <div className="wrap">
            <div className="section-head">
              <h2>
                From old wall <i>to new patio</i>
              </h2>
              <p>One job, start to finish: a new timber retaining wall with drainage, then a concrete patio on top.</p>
            </div>
            <div className="steps">
              {WALL_STEPS.map(({ src, alt, caption }) => (
                <figure className="labeled reveal" key={src}>
                  <div className="frame">
                    <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 400px" />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
              <figure className="labeled after reveal">
                <div className="frame">
                  <Image
                    src="/photos/wall3.jpg"
                    alt="Workers finishing a new concrete patio held up by a new timber wall behind a white house"
                    fill
                    sizes="(max-width: 1240px) 100vw, 1200px"
                  />
                </div>
                <figcaption>After</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="work" className="pale">
          <div className="wrap">
            <div className="section-head">
              <h2>
                Our work <i>gallery</i>
              </h2>
              <p>Every photo here is a real job by our crew.</p>
            </div>
            <div className="gallery">
              {GALLERY.map(({ src, alt, position, title, job, size }) => (
                <figure className={`tile reveal ${size ?? ""}`} key={src}>
                  <Image
                    src={src}
                    alt={alt}
                    style={{ objectPosition: position }}
                    fill
                    sizes={size ? "(max-width: 700px) 100vw, 800px" : "(max-width: 700px) 100vw, 400px"}
                  />
                  <figcaption>
                    <span>{job}</span>
                    <strong>{title}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="grass-job">
              <div>
                <h3>From bare dirt to a full lawn</h3>
                <p>New grass around a shopping center sign. We take care of business properties too.</p>
              </div>
              {GRASS_JOB.map(({ src, alt, caption }) => (
                <figure className="labeled reveal" key={src}>
                  <div className="frame">
                    <Image src={src} alt={alt} fill sizes="(max-width: 700px) 50vw, 382px" />
                  </div>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="videos">
              <h3>Watch the crew work</h3>
              <div className="buttons">
                {VIDEOS.map((url, index) => (
                  <a className="button solid" key={url} href={url} target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true">▶</span> Job video {index + 1}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="about">
              <div className="frame reveal">
                <Image
                  src="/photos/crew.jpg"
                  alt="Two workers in orange shirts loading a yellow lift onto a trailer behind a white truck"
                  fill
                  sizes="(max-width: 900px) 100vw, 600px"
                />
              </div>
              <div>
                <h2>
                  Started by Frank <i>13 years ago</i>
                </h2>
                <p>
                  It began with landscaping, and the work grew from there. Now one number covers the yard, the driveway
                  and the kitchen.
                </p>
                <p>
                  <strong>Where we work:</strong> {TOWNS.join(", ")} and nearby.
                </p>
                <div className="award">
                  <Image
                    src="/photos/award.jpg"
                    alt="Glass award that reads All In One Home Improvement, Landscaper, Best of Elgin 2022"
                    width={300}
                    height={369}
                    sizes="130px"
                  />
                  <p>
                    <strong>Best of Elgin 2022</strong>
                    Landscaper award
                  </p>
                </div>
              </div>
            </div>
            <ol className="history">
              {HISTORY.map(({ when, what }) => (
                <li className="reveal" key={what}>
                  <span>{when}</span>
                  <strong>{what}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="reviews" className="pale">
          <div className="wrap">
            <div className="section-head">
              <h2>
                What customers <i>say</i>
              </h2>
              <GoogleRating />
            </div>
            <div className="reviews">
              {REVIEWS.map(({ job, quote, name }) => (
                <blockquote className="reveal" key={name}>
                  <h3>{job}</h3>
                  <p>&ldquo;{quote}&rdquo;</p>
                  <footer>{name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="dark">
          <div className="wrap quote">
            <div className="quote-text">
              <h2>
                Tell us about <em>the job</em>
              </h2>
              <p>Pick what you need and say a few words. We will call you to set up a time to look at it.</p>
              <p>
                Have photos, or rather talk? Call or text:
                <a className="big-link" href={PHONE_LINK}>
                  {PHONE}
                </a>
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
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

      <div className="phone-bar">
        <a className="button solid" href={PHONE_LINK}>
          Call or text
        </a>
        <a className="button" href="#quote">
          Free estimate
        </a>
      </div>
    </>
  );
}
