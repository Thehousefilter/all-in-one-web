import Image from "next/image";
import FacebookLink from "@/components/FacebookLink";
import Popup from "@/components/Popup";
import QuoteForm from "@/components/QuoteForm";
import {
  BEFORE_AFTER_JOBS,
  BIG_JOB_TOWN,
  CLIPS_ON_PAGE,
  EMAIL,
  GALLERY,
  GOOGLE_LISTING,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  HISTORY,
  PHONE,
  PHONE_LINK,
  REVIEWS,
  SERVICES,
  SITE_URL,
  TEXT_LINK,
  TOWNS,
  VIDEOS,
  WALL_STEPS,
} from "@/content";
import { getOpenRoles } from "@/hiring";

// Look again for open roles every minute.
export const revalidate = 60;

const businessData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "All In One Home Improvement Services LLC",
  url: SITE_URL,
  telephone: "+1-815-516-3716",
  email: EMAIL,
  image: `${SITE_URL}/photos/wall3.jpg`,
  areaServed: [...TOWNS.map((town) => `${town}, IL`), BIG_JOB_TOWN],
};

function GoogleRating() {
  return (
    <a className="rating" href={GOOGLE_LISTING} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">★★★★★</span>
      <strong>{GOOGLE_RATING} stars</strong> {GOOGLE_REVIEW_COUNT} Google reviews
    </a>
  );
}

/** Makes the photo it sits on open full size. */
function FullSize({ src, alt, title }: { src: string; alt: string; title: string }) {
  return (
    <Popup label={`Open photo: ${title}`} className="full-size">
      {/* The plain file, so it shows whole and at its own size. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
      <p>{title}</p>
    </Popup>
  );
}

function SilentVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  return (
    <video controls muted playsInline preload="none" poster={poster} aria-label={`${title}, video with no sound`}>
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default async function Home() {
  const roles = await getOpenRoles();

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
            {roles.length > 0 && <a href="#jobs">Jobs</a>}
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
            <p className="licensed">
              <span aria-hidden="true">✓</span> Licensed and insured
            </p>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <h2>What we do</h2>
            <div className="services">
              {SERVICES.map(({ title, text, details, card, video, jobs = [], photos }) => (
                <article className={card ? "service reveal" : "service plain reveal"} key={title}>
                  {card && (
                    <div className="frame">
                      <Image src={card.src} alt={card.alt} fill sizes="(max-width: 700px) 100vw, 400px" />
                    </div>
                  )}
                  {roles.some((role) => role.service === title) && (
                    <a className="hiring-tag" href="#jobs">
                      We&rsquo;re hiring
                    </a>
                  )}
                  <div className="service-text">
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <Popup label={`More about ${title}`} text="See more">
                      <h3>{title}</h3>
                      {details.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                      <div className="buttons">
                        <a className="button" href="#quote">
                          Get a free estimate
                        </a>
                        <a className="button solid" href={PHONE_LINK}>
                          Call or text {PHONE}
                        </a>
                      </div>
                      {video && <SilentVideo {...video} />}
                      {jobs.map(({ title: job, steps }) => (
                        <div className="popup-steps" key={job}>
                          {steps.map(({ label, photo }) => (
                            <figure key={label}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={photo.src} alt={photo.alt} loading="lazy" />
                              <figcaption>{label}</figcaption>
                            </figure>
                          ))}
                        </div>
                      ))}
                      {photos.length > 0 && (
                        <div className="popup-photos">
                          {photos.map(({ src, alt }) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={src} src={src} alt={alt} loading="lazy" />
                          ))}
                        </div>
                      )}
                    </Popup>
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
              <p>Every photo here is a real job by our crew. Click one to see it full size.</p>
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
                  <FullSize src={src} alt={alt} title={title} />
                </figure>
              ))}
            </div>
            <div className="jobs">
              {BEFORE_AFTER_JOBS.map(({ title, text, steps }) => (
                <article className="job reveal" key={title}>
                  {[steps[0], steps[steps.length - 1]].map(({ label, photo }) => (
                    <figure className="labeled" key={label}>
                      <div className="frame">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          style={{ objectPosition: photo.position }}
                          fill
                          sizes="(max-width: 900px) 50vw, 300px"
                        />
                      </div>
                      <figcaption>{label}</figcaption>
                      <FullSize src={photo.src} alt={photo.alt} title={`${title}: ${label.toLowerCase()}`} />
                    </figure>
                  ))}
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="clips">
              {CLIPS_ON_PAGE.map((clip) => (
                <figure key={clip.src}>
                  <SilentVideo {...clip} />
                  <figcaption>
                    <h3>{clip.title}</h3>
                    <p>{clip.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="videos">
              <h3>More videos</h3>
              <p>Our BB 302 bark blower puts down mulch, even up very steep hills.</p>
              <div className="buttons">
                {VIDEOS.map(({ title, url }) => (
                  <a className="button solid" key={url} href={url} target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true">▶</span> {title}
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
                  It began with landscaping, and the work grew from there. We are licensed and insured.
                </p>
                <p className="slogan">Why call 10 different people when you can call one? All In One.</p>
                <p>
                  <strong>Where we work:</strong> {TOWNS.join(", ")} and nearby. For bigger jobs and
                  business properties, we also go to {BIG_JOB_TOWN}, where we have looked after the
                  grounds of a commercial property for 4 years.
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
            <div className="home-show">
              <div className="frame reveal">
                <Image
                  src="/photos/home-show.jpg"
                  alt="The All In One tent at an indoor home show, with a board of job photos in front"
                  fill
                  sizes="(max-width: 900px) 100vw, 500px"
                />
              </div>
              <div>
                <h3>Out meeting people in 2026</h3>
                <p>
                  We set up our tent at the 2026 home show with photos of our jobs, and a mini putting course to keep the
                  kids busy.
                </p>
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

        {roles.length > 0 && (
          <section id="jobs" className="dark">
            <div className="wrap">
              <div className="section-head">
                <h2>
                  We&rsquo;re hiring. <em>Join the crew.</em>
                </h2>
                <p>Call or text us at {PHONE} with your name and what you have done before.</p>
              </div>
              <div className="roles">
                {roles.map(({ id, title, text, photo }) => (
                  <article className="role reveal" key={id}>
                    {photo && (
                      <div className="frame">
                        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 600px" />
                      </div>
                    )}
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                      <div className="buttons">
                        <a className="button" href={TEXT_LINK}>
                          Text us to apply
                        </a>
                        <a className="button outline" href={PHONE_LINK}>
                          Call {PHONE}
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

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
              <FacebookLink />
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
            <span>Licensed and insured</span>
          </div>
          <div>
            <a href={PHONE_LINK}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <FacebookLink />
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
