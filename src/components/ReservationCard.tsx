"use client";

export default function ReservationCard() {
  return (
    <div className="_MpaXTl" id="bookingSticky">
      <div className="_kDefVU">
        <img className="_WGtRPa" src="https://airbnb-clone-umber-two.vercel.app/assets/images/ui/discount.svg" alt="" aria-hidden="true" />
        <div className="_uXBIIR">
          Get 10% off your next stay.<br />
          <a href="#">Terms apply</a>
        </div>
        <button className="_dUZzqb" type="button" onClick={() => alert("Claim discount")}>Claim</button>
      </div>
      <div className="_wquDFA">
        <div className="_KVzBtf">
          <span className="_ctCzOZ">₹28,499</span>
          <span className="_sHBaep">for 5 nights</span>
        </div>
        <div className="_pVUQKF">
          <div className="_KWmrmZ">
            <div className="_kKMKFu">
              <div className="_LrGBOE">CHECK-IN</div>
              <div className="_QDbcjH">10/18/2026</div>
            </div>
            <div className="_kKMKFu">
              <div className="_LrGBOE">CHECKOUT</div>
              <div className="_QDbcjH">10/23/2026</div>
            </div>
          </div>
          <div className="_txAGtY">
            <div>
              <div className="_LrGBOE">GUESTS</div>
              <div className="_QDbcjH">2 guests</div>
            </div>
            <span className="_SHwZRb">
              <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="M4 10l12 12 12-12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </span>
          </div>
        </div>
        <div className="_ICtBAS">Free cancellation before <b>17 October</b></div>
        <button className="_yUDphb _rOppNP" type="button" id="reserveBtn" onClick={() => {
          window.dispatchEvent(new CustomEvent("showToast", { detail: "You won't be charged yet" }));
        }}>Reserve</button>
        <div className="_uNGnOu">You won't be charged yet</div>
      </div>
      <div className="_uwXNpr">
        <span className="ico">
          <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
            <path d="m7.5011 1c.5272 0 .9591.40794.99725.92537l.00275.07463v1h5.5c.31265 0 .5435.281645.4935.581075l-.01275.056285-.96125 3.36264.96125 3.36265c.08055.2818-.0967.5625-.36775.62465l-.0554.00945-.0576.00325h-5.5c-.5272 0-.9591-.40795-.99725-.92535l-.00275-.07465v-1h-5v6h-1v-14zm1 3h-1v4h1z"></path>
          </svg>
        </span>
        <a href="#">Report this listing</a>
      </div>
    </div>
  );
}
