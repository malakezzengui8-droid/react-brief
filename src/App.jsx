import { useState } from "react";
import OfferList from "./components/OfferList";
import OfferDetails from "./components/OfferDetails";
import "./App.css";

function App() {
  const [selectedOffer, setSelectedOffer] = useState(null);
console.log(selectedOffer);

  return (
    <div className="app">
      <h1>Compare Credit Offers</h1>
      <p>Select the best offer based on your needs</p>

      <div className="container">
        <OfferList onSelect={setSelectedOffer} />

        {selectedOffer && (
          <OfferDetails
            offer={selectedOffer}
            onClose={() => setSelectedOffer(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
