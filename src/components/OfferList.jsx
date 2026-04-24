import OfferCard from "./OfferCards";
import { offers } from "../data/offers";

function OfferList({ onSelect }) {
  return (
    <div className="list">
     {/* katdor 3la data o katseft l offer */}
      {offers.map((offer) => (
        <OfferCard
          key={offer.id}
          offer={offer}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default OfferList;