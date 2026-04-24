import logo from "../assets/hero.png";

function OfferCard({ offer, onSelect }) {
  return (
    <div className="card">
      {offer.recommended && <span className="badge">Recommended</span>}

      <div className="card-left">
        <img src={offer.img} alt="logo" />

        <div>
          <p>Amount</p>
          <strong>{offer.amount} DH</strong>
        </div>

        <div>
          <p>Rate</p>
          <strong>{offer.rate}%</strong>
        </div>
      </div>

      <button onClick={() => onSelect(offer)}>Details</button>
    </div>
  );
}

export default OfferCard;
