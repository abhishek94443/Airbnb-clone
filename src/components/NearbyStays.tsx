"use client";
import { useRef, useState } from "react";

const BASE = "https://airbnb-clone-umber-two.vercel.app";

const STAR_SVG = (
  <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: "block", height: "100%", width: "100%", fill: "currentColor" }}>
    <path fillRule="evenodd" d="m15.1 1.58-4.13 8.88-9.86 1.27a1 1 0 0 0-.54 1.74l7.3 6.57-1.97 9.85a1 1 0 0 0 1.48 1.06l8.62-5 8.63 5a1 1 0 0 0 1.48-1.06l-1.97-9.85 7.3-6.57a1 1 0 0 0-.55-1.73l-9.86-1.28-4.12-8.88a1 1 0 0 0-1.82 0z"></path>
  </svg>
);

const stays = [
  { img: "s1.jpeg", title: "Beautiful Studio with a view to die for", price: "₹23,600", rating: "4.91" },
  { img: "s2.jpeg", title: "NAQAB - 1bhk with private pool", price: "₹42,218", rating: "4.95" },
  { img: "s3.jpeg", title: "Greentique Luxury Flat with plunge pool, Calangute", price: "₹44,506", rating: "4.94" },
  { img: "s4.jpeg", title: "The Tropical Studio | 5 mins to Beach", price: "₹22,824", rating: "4.96" },
  { img: "s5.jpeg", title: "Luxury Casa Bella 1BHK with plunge pool, Calangute", price: "₹39,942", rating: "4.95" },
  { img: "s6.jpeg", title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool", price: "₹45,648", rating: "5.0" },
  { img: "s2.jpeg", title: "Luxury Apt | Private Pool | 6 Mins from Beach", price: "₹48,786", rating: "4.93" },
  { img: "s4.jpeg", title: "Serendipity Cottage - Calm Stay in Calangute-Baga.", price: "₹22,824", rating: "4.92" },
];

const ITEMS_PER_PAGE = 5;
const TOTAL_PAGES = Math.ceil(stays.length / ITEMS_PER_PAGE);

export default function NearbyStays() {
  const [page, setPage] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToPage = (newPage: number) => {
    if (trackRef.current) {
      const width = trackRef.current.scrollWidth;
      trackRef.current.scrollTo({ left: (width / TOTAL_PAGES) * (newPage - 1), behavior: "smooth" });
    }
    setPage(newPage);
  };

  return (
    <div className="_AIFnOW">
      <section>
        <div className="_gjSeKQ">
          <h2 className="_ALTsyF" style={{ margin: 0 }}>More stays nearby</h2>
          <div className="_SQVNmy">
            <span className="_wBYuLY">{page} / {TOTAL_PAGES}</span>
            <button
              className="_zuEUty"
              id="simPrev"
              disabled={page <= 1}
              onClick={() => scrollToPage(page - 1)}
            >
              <span className="ico">
                <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{ display: "block", height: "100%", width: "100%", fill: "currentColor" }}>
                  <path d="m13.7 16.29a1 1 0 1 1-1.42 1.41l-8-8a1 1 0 0 1 0-1.41l8-8a1 1 0 1 1 1.42 1.41l-7.29 7.29z" fillRule="evenodd"></path>
                </svg>
              </span>
            </button>
            <button
              className="_zuEUty"
              id="simNext"
              disabled={page >= TOTAL_PAGES}
              onClick={() => scrollToPage(page + 1)}
            >
              <span className="ico">
                <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{ display: "block", height: "100%", width: "100%", fill: "currentColor" }}>
                  <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1-1.42-1.41l7.29-7.29z" fillRule="evenodd"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
        <div className="_vTPWvh" id="simTrack" ref={trackRef}>
          {stays.map((stay, i) => (
            <div className="_HRgUtV" key={i}>
              <img src={`${BASE}/assets/images/similar/${stay.img}`} alt="" loading="lazy" />
              <div className="_advEXQ">{stay.title}</div>
              <div className="p">
                {stay.price} &nbsp;
                <span className="star">{STAR_SVG}</span> {stay.rating}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
