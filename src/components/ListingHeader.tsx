"use client";
import { useState } from "react";

const openPhotoTour = (room = 0) =>
  window.dispatchEvent(new CustomEvent('openPhotoTour', { detail: { room } }));

export default function ListingHeader() {
  const [isSaved, setIsSaved] = useState(false);

  const showToast = (message: string) => {
    window.dispatchEvent(new CustomEvent("showToast", { detail: message }));
  };

  const handleSave = () => {
    if (isSaved) {
      showToast("Removed from wishlist");
    } else {
      showToast("Saved to wishlist");
    }
    setIsSaved(!isSaved);
  };

  return (
    <>
      <section className="_nqOILr" id="photos">
        <h1 className="_XtZJrm">Romantic Jacuzzi 1BHK Candolim | Mirashya UG10</h1>
        <div className="_MIbhFG">
          <button className="_lXWmLq" type="button" id="shareBtn" onClick={() => showToast("Share options")}>
            <span className="_ffLphr">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: '2', overflow: 'visible' }}>
                <path d="m27 18v9c0 1.1046-.8954 2-2 2h-18c-1.10457 0-2-.8954-2-2v-9m11-15v21m-10-11 9.2929-9.29289c.3905-.39053 1.0237-.39053 1.4142 0l9.2929 9.29289" fill="none"></path>
              </svg>
            </span>
            <span className="_lBQzRQ">Share</span>
          </button>
          <button className={`_lXWmLq ${isSaved ? "_RxcXJB" : ""}`} type="button" id="saveBtn" onClick={handleSave}>
            <span className="_ffLphr">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: '2', overflow: 'visible' }}>
                <path d="m15.9998 28.6668c7.1667-4.8847 14.3334-10.8844 14.3334-18.1088 0-1.84951-.6993-3.69794-2.0988-5.10877-1.3996-1.4098-3.2332-2.11573-5.0679-2.11573-1.8336 0-3.6683.70593-5.0668 2.11573l-2.0999 2.11677-2.0988-2.11677c-1.3995-1.4098-3.2332-2.11573-5.06783-2.11573-1.83364 0-3.66831.70593-5.06683 2.11573-1.39955 1.41083-2.09984 3.25926-2.09984 5.10877 0 7.2244 7.16667 13.2241 14.3333 18.1088z"></path>
              </svg>
            </span>
            <span className="_lBQzRQ">Save</span>
          </button>
        </div>
      </section>
      <section className="_LYTWdd" id="_LYTWdd" aria-label="Photos of this place">
        <div className="_xabjMC" id="heroGrid">
          <button className="_bcKEnm" type="button" aria-label="Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 1" onClick={() => openPhotoTour(1)}>
            <img src="https://airbnb-clone-umber-two.vercel.app/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg" alt="" decoding="async" loading="eager" />
          </button>
          <button className="_bcKEnm" type="button" aria-label="Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 2" onClick={() => openPhotoTour(1)}>
            <img src="https://airbnb-clone-umber-two.vercel.app/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg" alt="" decoding="async" loading="lazy" />
          </button>
          <button className="_bcKEnm" type="button" aria-label="Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 3" onClick={() => openPhotoTour(1)}>
            <img src="https://airbnb-clone-umber-two.vercel.app/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg" alt="" decoding="async" loading="lazy" />
          </button>
          <button className="_bcKEnm" type="button" aria-label="Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 4" onClick={() => openPhotoTour(3)}>
            <img src="https://airbnb-clone-umber-two.vercel.app/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg" alt="" decoding="async" loading="lazy" />
          </button>
          <button className="_bcKEnm" type="button" aria-label="Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image 5" onClick={() => openPhotoTour(6)}>
            <img src="https://airbnb-clone-umber-two.vercel.app/assets/images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg" alt="" decoding="async" loading="lazy" />
          </button>
        </div>
        <button className="_ocjgQL" type="button" id="showAllPhotos" onClick={() => openPhotoTour(0)}>
          <span className="_bhnFoi">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
              <path fillRule="evenodd" d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"></path>
            </svg>
          </span> 
          Show all photos
        </button>
      </section>
    </>
  );
}
