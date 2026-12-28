import Image from "next/image";
import Link from "next/link";
import FacebookLink from "@/components/FacebookLink";
import { EMAIL, GOOGLE_LISTING, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, PHONE, PHONE_LINK } from "@/content";
import { getOpenRoles } from "@/hiring";
import { TOWN_PAGES } from "@/towns";

export async function SiteHeader() {
  const roles = await getOpenRoles();

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/#top" aria-label="Home">
          <Image src="/logo.png" alt="All In One Home Improvement Services" width={1024} height={368} priority sizes="220px" />
        </Link>
        <nav aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#about">About</Link>
          <Link href="/#reviews">Reviews</Link>
          {roles.length > 0 && <Link href="/#jobs">Jobs</Link>}
          <a className="button" href="#quote">
            Get a quote
          </a>
        </nav>
      </div>
    </header>
  );
}

/** The bottom of every page, with the call and estimate buttons that stay on screen on phones. */
export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <div>
            <strong>All In One Home Improvement Services LLC</strong>
            <span>Licensed and insured</span>
          </div>
          <nav aria-label="Towns and snow">
            {TOWN_PAGES.map(({ slug, name }) => (
              <Link key={slug} href={`/${slug}`}>
                {name}
              </Link>
            ))}
            <Link href="/snow-contracts">Snow contracts</Link>
          </nav>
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

export function GoogleRating() {
  return (
    <a className="rating" href={GOOGLE_LISTING} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">★★★★★</span>
      <strong>{GOOGLE_RATING} stars</strong> {GOOGLE_REVIEW_COUNT} Google reviews
    </a>
  );
}

export function SilentVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  return (
    <video controls muted playsInline preload="none" poster={poster} aria-label={`${title}, video with no sound`}>
      <source src={src} type="video/mp4" />
    </video>
  );
}
