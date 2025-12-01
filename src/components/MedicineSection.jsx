import React from "react";
import { Search, Package } from "lucide-react";
import MedicineCard from "./MedicineCard";
import "./MedicineSection.css";

const MedicineSection = ({ searchTerm, setSearchTerm, filteredMedicines, addToCart }) => {
    return (
      <div className="medicine-section">
        {/* Search Bar */}
     {/*     <div className="search-box">  */}
       {/* <Search className="search-icon" />*/}
          <input
            type="text"
            placeholder="Search for medicines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
       {/*     </div> */}
  
        {/* Medicine List */}
        <div className="medicine-list">
          {filteredMedicines.length > 0 ? (
            filteredMedicines.map((med) => (
              <MedicineCard
                key={med.id}
                {...med}
                isInCart={false}
                onAdd={() => addToCart(med)}
              />
            ))
          ) : (
            <div className="no-results">No medicines found for "{searchTerm}"</div>
          )}
        </div>
      </div>
    );
  };
  
  export default MedicineSection;
/*
const MedicineSection = ({ searchTerm, setSearchTerm, filteredMedicines, addToCart }) => {
  return (
    <div className="medicine-section">
    
      <div className="search-box">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search for medicines..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

    
      <div className="medicine-list">
        {filteredMedicines.length > 0 ? (
          filteredMedicines.map((med) => (
            <MedicineCard
              key={med.id}
              {...med}
              onAdd={() => addToCart(med)}
            />
          ))
        ) : (
          <div className="no-results">
            <Package className="no-results-icon" />
            <p>No medicines found for "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};


export default MedicineSection; */
