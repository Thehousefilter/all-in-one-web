import type { Metadata } from "next";
import Image from "next/image";
import FacebookLink from "@/components/FacebookLink";
import QuoteForm from "@/components/QuoteForm";
import { SilentVideo, SiteFooter, SiteHeader } from "@/components/Site";
import { CLIPS, PHONE, PHONE_LINK, PHOTOS, REVIEWS, TOWNS } from "@/content";

export const revalidate = 60;

const title = "Snow contracts for homes and businesses | All In One";
const description = `Sign up for plowing, shoveling and salting for the season around ${TOWNS.slice(0, 3).join(", ")} and nearby. Call or text ${PHONE}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/snow-contracts" },
  openGraph: { title, description, url: "/snow-contracts", type: "website", images: [PHOTOS.plowTruck.src] },
};

const review = REVIEWS.find(({ job }) => job === "Snow");

export default function SnowContracts() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="page-top dark">
          <div className="wrap about">
            <div className="page-text">
              <h1>
                Snow handled <em>for the season</em>
              </h1>
              <p>
                Sign up your home or business for plowing, shoveling and salting. Fall is the best time to ask, before
                the first snow. If winter is already here, ask us anyway.
              </p>
              <div className="buttons">
                <a className="button" href="#quote">
                  Ask for a snow contract
                </a>
                <a className="button outline" href={PHONE_LINK}>
                  Call or text {PHONE}
                </a>
              </div>
            </div>
            <div className="frame">
              <Image src={PHOTOS.plowTruck.src} alt={PHOTOS.plowTruck.alt} fill priority sizes="(max-width: 900px) 100vw, 600px" />
            </div>
          </div>
        </section>

        <section>
          <div className="wrap snow">
            <SilentVideo {...CLIPS.snow} />
            <div>
              <h2>
                For homes <i>and businesses</i>
              </h2>
              <h3>Homes</h3>
              <p>Driveways plowed, walkways cleared and salt put down.</p>
              <h3>Businesses</h3>
              <p>Parking lots and entrances plowed and salted, day or night.</p>
              <h3>How it works</h3>
              <p>
                Tell us about the property below. We will call you, look at it, and talk through what you need and the
                price.
              </p>
              {review && (
                <blockquote>
                  <p>&ldquo;{review.quote}&rdquo;</p>
                  <footer>{review.name}</footer>
                </blockquote>
              )}
            </div>
          </div>
        </section>

        <section id="quote" className="dark">
          <div className="wrap quote">
            <div className="quote-text">
              <h2>
                Ask for a <em>snow contract</em>
              </h2>
              <p>We work in {TOWNS.join(", ")} and nearby.</p>
              <FacebookLink />
            </div>
            <QuoteForm snow />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
