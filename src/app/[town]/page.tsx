import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FacebookLink from "@/components/FacebookLink";
import QuoteForm from "@/components/QuoteForm";
import { GoogleRating, SiteFooter, SiteHeader } from "@/components/Site";
import { PHONE, PHONE_LINK, SERVICES } from "@/content";
import { TOWN_PAGES } from "@/towns";

export const revalidate = 60;
export const dynamicParams = false;

type Props = { params: Promise<{ town: string }> };

export function generateStaticParams() {
  return TOWN_PAGES.map(({ slug }) => ({ town: slug }));
}

async function findTown({ params }: Props) {
  const { town } = await params;
  return TOWN_PAGES.find(({ slug }) => slug === town) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, name, photo } = await findTown(props);
  const title = `${name}, IL landscaping, trees, concrete and remodeling | All In One`;
  const description = `Landscaping, tree service, concrete, decks, remodeling and snow removal in ${name}, Illinois. Licensed and insured. Get a free estimate or call ${PHONE}.`;
  return {
    title,
    description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title, description, url: `/${slug}`, type: "website", images: [photo.src] },
  };
}

export default async function TownPage(props: Props) {
  const { name, intro, photo, permits } = await findTown(props);

  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="page-top dark">
          <div className="wrap about">
            <div className="page-text">
              <h1>
                One call in <em>{name}</em>
              </h1>
              <p>{intro}</p>
              <p>
                <strong>Licensed and insured.</strong>
              </p>
              <div className="buttons">
                <a className="button" href="#quote">
                  Get a free estimate
                </a>
                <a className="button outline" href={PHONE_LINK}>
                  Call or text {PHONE}
                </a>
              </div>
              <GoogleRating />
            </div>
            <div className="frame">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 900px) 100vw, 600px" />
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>
              What we do <i>in {name}</i>
            </h2>
            <ul className="town-services">
              {SERVICES.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <Link className="button solid" href="/#work">
              See photos of our work
            </Link>
          </div>
        </section>

        <section className="pale">
          <div className="wrap permits">
            <h2>
              Permits <i>in {name}</i>
            </h2>
            <div>
              {permits.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>Ask us who takes care of the permit when we give you the estimate.</p>
              <p className="source">
                From the{" "}
                <a href={permits.url} target="_blank" rel="noopener noreferrer">
                  {permits.source}
                </a>
                , checked in December 2026. Rules change, so check there before you start.
              </p>
            </div>
          </div>
        </section>

        <section id="quote" className="dark">
          <div className="wrap quote">
            <div className="quote-text">
              <h2>
                Got a job <em>in {name}?</em>
              </h2>
              <p>Pick what you need and say a few words. We will call you to set up a time to look at it.</p>
              <FacebookLink />
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
