"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import ReviewSection from "./components/ReviewSection";
import FAQSection from "./components/FAQSection";
import ViewContentTracker from "./components/ViewContentTracker";
import { AnnouncementBar, SiteFooter, SiteHeader } from "./components/SiteChrome";
import { trackBeginCheckout } from "@/lib/ga";
import { trackInitiateCheckout } from "@/lib/meta-pixel";
import { PRODUCT_CURRENCY, PRODUCT_ID, PRODUCT_PRICE } from "@/lib/site";
import { SITE_TEMPLATE, getCheckoutHref } from "@/lib/template";

const mediaItems = SITE_TEMPLATE.media;
const { hero, proofStrip, storyIntro, features, closingCta } = SITE_TEMPLATE.copy;

export default function Home() {
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const price = PRODUCT_PRICE;
  const videoRef = useRef<HTMLVideoElement>(null);

  const router = useRouter();

  const handleOrderNow = () => {
    const value = Number((price * quantity).toFixed(2));
    trackBeginCheckout({
      quantity,
      value,
      currency: PRODUCT_CURRENCY,
    });
    trackInitiateCheckout({
      content_ids: [PRODUCT_ID],
      num_items: quantity,
      value,
      currency: PRODUCT_CURRENCY,
    });
    const destination = getCheckoutHref(quantity);
    if (/^https?:\/\//i.test(destination)) {
      window.location.href = destination;
      return;
    }
    router.push(destination);
  };

  useEffect(() => {
    if (mediaItems[active].type === "video") {
      videoRef.current?.play();
    } else {
      videoRef.current?.pause();
    }
  }, [active]);

  const move = (direction: number) =>
    setActive((current) => (current + direction + mediaItems.length) % mediaItems.length);

  return (
    <main>
      <ViewContentTracker />
      <AnnouncementBar />
      <SiteHeader homeHref="#top" />

      <section className="hero" id="top">
        <div className="hero-gallery">
          <div className="carousel" aria-label="Product image carousel">
            <button className="arrow" onClick={() => move(-1)} aria-label="Previous product image">‹</button>
            <div className="carousel-main">
              {mediaItems[active].type === "video" ? (
                <video ref={videoRef} src={mediaItems[active].src} poster={mediaItems[active].poster} autoPlay muted loop playsInline style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <img src={mediaItems[active].src} alt={mediaItems[active].alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              )}
            </div>
            <button className="arrow" onClick={() => move(1)} aria-label="Next product image">›</button>
          </div>
          <div className="thumbs">
            {mediaItems.map((item, index) => (
              <button key={index} className={index === active ? "thumb active" : "thumb"} onClick={() => setActive(index)} aria-label={`View ${item.type} ${index + 1}`}>
                {item.type === "video" ? (
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <img src={item.poster} alt={item.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "24px", color: "white" }}>▶</span>
                  </div>
                ) : (
                  <img src={item.src} alt={item.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-content">
          <p className="kicker">{hero.kicker}</p>
          <h1>{hero.headline}</h1>
          <p className="lead">{hero.lead}</p>
          <div className="trust-row">
            {hero.trustBadges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
          <div className="hero-purchase">
            <label className="quantity-label">Quantity</label>
            <div className="quantity">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button
              className="buy-button"
              onClick={handleOrderNow}
            >
              {hero.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      <section className="proof-strip">
        {proofStrip.map((item) => (
          <div key={item.label}>
            <b>{item.label}</b>
            <span>{item.detail}</span>
          </div>
        ))}
      </section>

      <section className="story-intro">
        <p className="kicker">{storyIntro.kicker}</p>
        <h2>{storyIntro.title}</h2>
        <p>{storyIntro.body}</p>
      </section>

      <section className="features">
        {features.map((feature, index) => (
          <article className={`feature ${index % 2 ? "reverse" : ""}`} key={feature.title}>
            <div className="feature-image"><img src={feature.src} alt={feature.alt} /></div>
            <div className="feature-copy"><p className="kicker">{feature.eyebrow}</p><h2>{feature.title}</h2><p>{feature.body}</p></div>
          </article>
        ))}
      </section>
      <ReviewSection />
      <FAQSection />

      <section className="for-work">
        <p className="kicker">{closingCta.kicker}</p>
        <h2>{closingCta.title}</h2>
        <p>{closingCta.body}</p>
        <a className="cta" href="#top">{closingCta.ctaLabel}</a>
        <small>{closingCta.subtext}</small>
      </section>

      <SiteFooter />
    </main>
  );
}
