"use client";
import { useEffect, useRef, useState } from "react";
import PhotoTourModal from "../components/PhotoTourModal";
import Navbar from "../components/Navbar";
import ListingHeader from "../components/ListingHeader";
import ListingContent from "../components/ListingContent";
import ReservationCard from "../components/ReservationCard";
import ReviewsSection from "../components/ReviewsSection";
import LocationSection from "../components/LocationSection";
import HostSection from "../components/HostSection";
import ThingsToKnow from "../components/ThingsToKnow";
import NearbyStays from "../components/NearbyStays";
import Footer from "../components/Footer";

export default function Home() {
  const stickyBarRef = useRef<HTMLDivElement>(null);
  const [photoTourOpen, setPhotoTourOpen] = useState(false);
  const [photoTourRoom, setPhotoTourRoom] = useState(0);

  useEffect(() => {
    const openTour = (e: Event) => {
      const room = (e as CustomEvent).detail?.room ?? 0;
      setPhotoTourRoom(room);
      setPhotoTourOpen(true);
    };
    window.addEventListener('openPhotoTour', openTour);
    return () => window.removeEventListener('openPhotoTour', openTour);
  }, []);

  useEffect(() => {
    // The hero photos section is the second section inside ListingHeader
    // We watch when _LYTWdd (photos grid) exits viewport
    const onScroll = () => {
      const heroSection = document.getElementById('_LYTWdd');
      if (!heroSection || !stickyBarRef.current) return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0) {
        stickyBarRef.current.classList.add('_slbRnI');
      } else {
        stickyBarRef.current.classList.remove('_slbRnI');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="root">
      <a className="_WaNvFm" href="#main">Skip to content</a>
      <Navbar />
      <div className="_ZltfzZ" id="_ZltfzZ" ref={stickyBarRef}>
        <div className="_QswPPK">
          <nav className="_uwYJfK" aria-label="Listing sections">
            <a href="#photos" data-target="photos" className="_AhbiGK">Photos</a>
            <a href="#amenities" data-target="amenities">Amenities</a>
            <a href="#reviews" data-target="reviews">Reviews</a>
            <a href="#location" data-target="location">Location</a>
          </nav>
          <div className="_UGmJLh">
            <div className="_ncZnCc">
              <div><span className="_rralkF">₹28,499</span> <span className="_hVbRBo">for 5 nights</span></div>
              <div className="_poLbZw">
                <span className="_vHjUXs" aria-hidden="true"></span> 4.95 · <span className="sn-reviews">19 reviews</span>
              </div>
            </div>
            <button className="_yUDphb _vhoBtL" type="button" onClick={() => {
              window.dispatchEvent(new CustomEvent("showToast", { detail: "You won't be charged yet" }));
            }}>Reserve</button>
          </div>
        </div>
      </div>
      <main id="main">
        <div className="_DyYHYD">
          <ListingHeader />
          <div className="_UPwKNi">
            <div className="_HlYqcO" id="contentLeft">
              <ListingContent />
            </div>
            <aside className="_nuIcYI">
              <ReservationCard />
            </aside>
          </div>
          <div className="_iJFHPP" id="wideSections">
            <ReviewsSection />
            <LocationSection />
            <HostSection />
            <ThingsToKnow />
            <NearbyStays />
          </div>
        </div>
      </main>
      <Footer />
      <PhotoTourModal isOpen={photoTourOpen} onClose={() => setPhotoTourOpen(false)} initialRoom={photoTourRoom} />
    </div>
  );
}
