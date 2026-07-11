"use client";
import { useEffect, useRef, useState } from "react";

const BASE = "https://airbnb-clone-umber-two.vercel.app";

interface Room {
  id: string;
  label: string;
  amenities?: string;
  navImg: string;
  rows: { type: "_MtiPcU" | "_tmsphK"; imgs: string[] }[];
  alt: string;
}

const ROOMS: Room[] = [
  {
    id: "tour-room-0", label: "Living room 1", alt: "Living room 1",
    navImg: "/assets/images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg",
    amenities: "Sofa · Air conditioning · Ceiling fan · TV",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/a45feaa2-b607-4092-83ac-5fd4b2894959.jpeg", "/assets/images/f1da1c3d-0d10-481e-9b63-c71f9073f30b.jpeg"] },
    ],
  },
  {
    id: "tour-room-1", label: "Living room 2", alt: "Living room 2",
    navImg: "/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg",
    amenities: "Ceiling fan · Hot tub",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/090d8b0b-b539-42c0-84f8-e1fb0cdf9a93.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/9be71047-fc52-438a-9270-75cb470f6752.jpeg", "/assets/images/f6de1663-4e9c-4414-b63b-29a154a92ee1.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/2367476f-11c4-4a14-a7c6-267be62c1d59.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/34529829-a971-44d3-ac2f-90ea3678a34d.jpeg", "/assets/images/153aa732-4935-48b8-a6fe-b469b6af5efc.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/3c6e6809-1bb1-47a6-8e24-aff593e1c28f.jpeg"] },
    ],
  },
  {
    id: "tour-room-2", label: "Full kitchen", alt: "Full kitchen",
    navImg: "/assets/images/56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg",
    amenities: "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery",
    rows: [
      { type: "_tmsphK", imgs: ["/assets/images/56c44812-52c0-4481-90d8-101ec1f34c7a.jpeg", "/assets/images/ddc853d7-e658-405c-bedc-8f31106c447e.jpeg"] },
    ],
  },
  {
    id: "tour-room-3", label: "Bedroom", alt: "Bedroom",
    navImg: "/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg",
    amenities: "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/1c827136-4a85-4fe0-8e69-3fd8ea19bb17.jpeg", "/assets/images/0622ab42-b851-4d55-9d9f-df3143bc5909.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/a74e3c0b-3188-4442-9146-1cd4d6ea45df.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/48a8ffbc-fbf7-4f84-bc29-ee400da3f08b.jpeg", "/assets/images/3cf31697-f3f3-4c60-82c4-029acb119ae4.jpeg"] },
    ],
  },
  {
    id: "tour-room-4", label: "Full bathroom", alt: "Full bathroom",
    navImg: "/assets/images/97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg",
    amenities: "Hairdryer · Hot water · Shampoo · Shower gel",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/97c78f8a-5090-4663-aebc-ba4e13b47092.jpeg"] },
    ],
  },
  {
    id: "tour-room-5", label: "Gym", alt: "Gym",
    navImg: "/assets/images/9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg",
    amenities: "Air conditioning · Gym · Exercise equipment · Ceiling fan",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/9aa8e65f-94ac-4ba0-9a10-9ec91e536d22.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/246bd88d-4dd6-4117-a401-02a36ebfcf16.jpeg", "/assets/images/4fede77d-7a71-446f-89e3-263af937f3fa.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/79f59adb-5a5f-4d6c-8109-1f01f4ca0d03.jpeg", "/assets/images/f19d8c0a-1d88-42a4-9218-686d4f0db7e4.jpeg"] },
    ],
  },
  {
    id: "tour-room-6", label: "Exterior", alt: "Exterior",
    navImg: "/assets/images/23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/23ea6621-6f74-4baa-acea-2fd03e312b41.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/5adfdf3e-d497-4efc-ab8c-fc559dab311e.jpeg", "/assets/images/608748cd-6ee7-4a71-88a2-ba79d3ddba5a.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/5b856fde-a393-41bf-b373-c9d02e64221f.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/c904e1ab-a39d-4ef0-bdea-8c0bd16b9e3d.jpeg", "/assets/images/42befad7-fb29-473d-91db-b03e7a544d1d.jpeg"] },
    ],
  },
  {
    id: "tour-room-7", label: "Pool", alt: "Pool",
    navImg: "/assets/images/fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg",
    amenities: "Pool",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/fc02f48f-a937-42c5-895d-f9cc3113d6ca.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/929545d3-e241-46c0-8a70-c24531ce7b54.jpeg", "/assets/images/8eb65a8b-e795-4870-b141-6f63b1be24ae.jpeg"] },
    ],
  },
  {
    id: "tour-room-8", label: "Additional photos", alt: "Additional photos",
    navImg: "/assets/images/70325367-cbae-4993-b560-18cd3f6edd53.jpeg",
    rows: [
      { type: "_MtiPcU", imgs: ["/assets/images/70325367-cbae-4993-b560-18cd3f6edd53.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/cc7a56bd-242c-498a-9aef-0cffac619e54.jpeg", "/assets/images/30ad93b2-293f-494d-b645-626303c6cb93.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/9642a60d-e9de-4e1a-89c2-9ebd230f4a74.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/b6599f26-d65c-4df0-baf2-ef18c82a86a3.jpeg", "/assets/images/dc01fd46-b119-48d3-a43b-f6c093e26eca.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/fe37b80e-da8a-4225-b27b-dfbb5d763c01.jpeg"] },
      { type: "_tmsphK", imgs: ["/assets/images/3c90338e-86b4-423f-aae1-279e0ccc3a18.jpeg", "/assets/images/862d936c-0f34-4e50-af87-b519e2781d19.jpeg"] },
      { type: "_MtiPcU", imgs: ["/assets/images/79addceb-8c2d-419b-80ff-e29af426a94c.jpeg"] },
    ],
  },
];

const ALL_IMAGES = ROOMS.flatMap(room => 
  room.rows.flatMap(row => 
    row.imgs.map(src => ({ src: `${BASE}${src}`, alt: room.alt }))
  )
);

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialRoom?: number;
}

export default function PhotoTourModal({ isOpen, onClose, initialRoom = 0 }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeRoom, setActiveRoom] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // When modal opens, scroll to the target room
  useEffect(() => {
    if (!isOpen) return;
    // Give the modal time to render/animate before scrolling
    const timer = setTimeout(() => {
      const sec = sectionRefs.current[initialRoom];
      const container = scrollRef.current;
      if (!sec || !container) return;
      if (initialRoom === 0) {
        container.scrollTop = 0;
      } else {
        container.scrollTop = sec.offsetTop - 108;
      }
      setActiveRoom(initialRoom);
    }, 50);
    return () => clearTimeout(timer);
  }, [isOpen, initialRoom]);

  // Lock body scroll when open, reset scroll on close
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      setActiveRoom(0);
      setLightboxIdx(null);
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Escape key to close, Arrow keys for lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { 
      if (e.key === "Escape") {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      }
      if (lightboxIdx !== null) {
        if (e.key === "ArrowLeft") {
          setLightboxIdx(prev => (prev !== null && prev > 0 ? prev - 1 : prev));
        }
        if (e.key === "ArrowRight") {
          setLightboxIdx(prev => (prev !== null && prev < ALL_IMAGES.length - 1 ? prev + 1 : prev));
        }
      }
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, lightboxIdx]);

  // Track active nav item on scroll
  useEffect(() => {
    if (!isOpen) return;
    const container = scrollRef.current;
    if (!container) return;
    const onScroll = () => {
      const scrollTop = container.scrollTop + 120;
      let active = 0;
      sectionRefs.current.forEach((sec, i) => {
        if (sec && sec.offsetTop <= scrollTop) active = i;
      });
      setActiveRoom(active);
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [isOpen]);

  const scrollToRoom = (idx: number) => {
    const sec = sectionRefs.current[idx];
    const container = scrollRef.current;
    if (!sec || !container) return;
    container.scrollTo({ top: sec.offsetTop - 108, behavior: "smooth" });
  };

  let imgIdx = 0;

  return (
    <div
      className={`_oWhLZR${isOpen ? " _obaSfT" : ""}`}
      id="_oWhLZR"
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
    >
      {/* Header */}
      <header className="_UJsabN" id="tourBar">
        <button className="_rtCrsm _FBItiT" type="button" aria-label="Back" id="tourBack" onClick={onClose}>
          <span>
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
              <path d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </span>
        </button>
        <h2 className="_ozTpIL">Photo tour</h2>
        <div className="_QVGfOT">
          <button className="_FBItiT" type="button" aria-label="Share" onClick={() => window.dispatchEvent(new CustomEvent("showToast", { detail: "Link copied to clipboard" }))}>
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="m27 18v9c0 1.1046-.8954 2-2 2h-18c-1.10457 0-2-.8954-2-2v-9m11-15v21m-10-11 9.2929-9.29289c.3905-.39053 1.0237-.39053 1.4142 0l9.2929 9.29289" fill="none"></path>
              </svg>
            </span>
          </button>
          <button className="_FBItiT" type="button" aria-label="Save" onClick={() => window.dispatchEvent(new CustomEvent("showToast", { detail: "Saved to wish list" }))}>
            <span>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="m15.9998 28.6668c7.1667-4.8847 14.3334-10.8844 14.3334-18.1088 0-1.84951-.6993-3.69794-2.0988-5.10877-1.3996-1.4098-3.2332-2.11573-5.0679-2.11573-1.8336 0-3.6683.70593-5.0668 2.11573l-2.0999 2.11677-2.0988-2.11677c-1.3995-1.4098-3.2332-2.11573-5.06783-2.11573-1.83364 0-3.66831.70593-5.06683 2.11573-1.39955 1.41083-2.09984 3.25926-2.09984 5.10877 0 7.2244 7.16667 13.2241 14.3333 18.1088z"></path>
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* Scrollable content area */}
      <div className="_Osyhys" id="tourScroll" ref={scrollRef}>
        <div className="_yeWszT">
          {/* Category nav */}
          <nav className="_ZQcutP" id="tourNav" aria-label="Photo categories">
            {ROOMS.map((room, i) => (
              <button
                key={room.id}
                className={`_gDaVky${activeRoom === i ? " _bsNZuK" : ""}`}
                type="button"
                aria-label={room.label}
                onClick={() => scrollToRoom(i)}
              >
                <img loading="lazy" alt="" src={`${BASE}${room.navImg}`} />
                <span className="_mhLNzB">{room.label}</span>
              </button>
            ))}
          </nav>

          {/* Room sections */}
          <div className="tour-rooms" id="tourRooms">
            {ROOMS.map((room, roomIdx) => (
              <section
                key={room.id}
                className="_OlOLRt"
                id={room.id}
                ref={(el) => { sectionRefs.current[roomIdx] = el; }}
              >
                <div className="_DQzhsx">
                  <div className="_lgUqJM">{room.label}</div>
                  {room.amenities && <div className="_EcLglz">{room.amenities}</div>}
                </div>
                <div className="_FsgHfd">
                  {room.rows.map((row, rowIdx) => (
                    <div key={rowIdx} className={`_BsHCmt ${row.type}`}>
                      {row.imgs.map((src) => {
                        const currentIdx = imgIdx++;
                        return (
                          <button
                            key={src}
                            className="_TXAURU"
                            type="button"
                            data-idx={currentIdx}
                            aria-label={`Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image ${currentIdx + 1}`}
                            onClick={() => setLightboxIdx(currentIdx)}
                          >
                            <img loading="lazy" alt={room.alt} src={`${BASE}${src}`} />
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox overlay */}
      <div
        className={`_jpQWAt${lightboxIdx !== null ? " _obaSfT" : ""}`}
        id="lightbox"
        aria-hidden={lightboxIdx === null ? "true" : "false"}
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
      >
        <header className="_GQZxxo">
          <button className="_WRYSMW _FBItiT" type="button" aria-label="Show all photos" id="lbGrid" onClick={() => setLightboxIdx(null)}>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
                <path fillRule="evenodd" d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"></path>
              </svg>
            </span>
          </button>
          <div className="_pEdWOt" id="lbTitle"></div>
          <div className="_ciBqRj">
            <span className="_uSDKJC" id="lbCounter">{lightboxIdx !== null ? `${lightboxIdx + 1} / ${ALL_IMAGES.length}` : ""}</span>
            <button className="lb-close _FBItiT" type="button" aria-label="Close" id="lbClose" onClick={() => { setLightboxIdx(null); onClose(); }}>
              <span>
                <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                  <path d="M6 6l20 20M26 6 6 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </button>
          </div>
        </header>

        <button 
          className="_JtaGkq _WNmZsT _FBItiT" 
          type="button" 
          aria-label="Previous" 
          id="lbPrev" 
          disabled={lightboxIdx === 0}
          onClick={() => setLightboxIdx(prev => (prev !== null && prev > 0 ? prev - 1 : prev))}
        >
          <span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4"></path>
            </svg>
          </span>
        </button>

        <div className="_HHwNGZ" id="lbStage">
          {lightboxIdx !== null && (
            <img key={lightboxIdx} src={ALL_IMAGES[lightboxIdx].src} alt={ALL_IMAGES[lightboxIdx].alt} className="_KYsVCD" />
          )}
        </div>

        <button 
          className="_JtaGkq _dpriPg _FBItiT" 
          type="button" 
          aria-label="Next" 
          id="lbNext" 
          disabled={lightboxIdx === ALL_IMAGES.length - 1}
          onClick={() => setLightboxIdx(prev => (prev !== null && prev < ALL_IMAGES.length - 1 ? prev + 1 : prev))}
        >
          <span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28"></path>
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
