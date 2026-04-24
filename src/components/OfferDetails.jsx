function OfferDetails({ offer, onClose }) {
  const mensualite =
    (offer.amount * (1 + offer.rate / 100)) / (offer.duration * 12);

  const total = mensualite * offer.duration * 12;

  return (
    <div className="details">
      <h2>{offer.provider}</h2>

      <div className="box">
        <p> 📅 Loan Duration</p>
        <strong>{offer.duration} Years</strong>
      </div>

      <div className="box">
        <p>💳 Monthly Payment</p>
        <strong>{mensualite.toFixed(0)} DH</strong>
      </div>

        <p>💰 Total Cost</p>
      <div className="box total">
        <strong>{total.toFixed(0)} DH</strong>
      </div>

      <button onClick={onClose}>Close</button>
    </div>
  );
}

export default OfferDetails;



