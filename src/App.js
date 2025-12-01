import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import OrderCard from './components/OrderCard';
import MedicineCard from './components/MedicineCard';
import PrescriptionCard from './components/PrescriptionCard';
import { Search, Filter, Upload, Package } from 'lucide-react';
import './App.css'; // for general layout styles
import MedicineSection from "./components/MedicineSection";
import ordonnance from './assets/ordonnance.png';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState('Aminata Hellis Fall');
  const [cart, setCart] = useState([ /*
    { id: 1, name: 'Doliprane 500mg', code: 'CP-500 mg', quantity: 2, price: 1200, image: 'https://www.illicopharma.com/77043-large_default/doliprane-500mg-12sachets.jpg' },
    { id: 2, name: 'Flagyl 500mg', code: 'CP-500 mg', quantity: 1, price: 800, image: 'https://5d94e0prbtgc.b-cdn.net/7fucdcn18huo/w_1400/voorkant.png' },
    { id: 3, name: 'Efferalgan', code: 'CP Eff-1000 mg', quantity: 2, price: 1500,  image: 'https://www.upsa-nosproduits.com/sites/default/files/styles/produit/public/pack_3d_efferalgan_1000_agrumes.png?itok=FMWTgvbX'}
      */
  ]);

  const orders = [
    { name: 'Aminata Hellis Fall', time: '15h 45', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aminata&backgroundColor=b6e3f4' },
    { name: 'Alfred Wally Diop', time: '15h 02', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alfred&backgroundColor=c0aede' },
    { name: 'Oulymata Diallo', time: '13h 48', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oulymata&backgroundColor=ffd5dc' },
    { name: 'Scylla Diakité', time: '13h 23', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Scylla&backgroundColor=d1d4f9' }
  ];

  const prescriptionImages = [
    ordonnance, ordonnance, ordonnance 
   // 'https://via.placeholder.com/200x280/e0e0e0/666666?text=Ordonnance+1',
   // 'https://via.placeholder.com/200x280/e0e0e0/666666?text=Ordonnance+2',
   // 'https://via.placeholder.com/200x280/e0e0e0/666666?text=Ordonnance+3'
  ];

  const medicineDatabase = [
    {
      id: 4,
      name: 'Doliprane 500mg',
      code: 'CP-500 mg',
      price: 1200,
      category: 'Antalgique',
      image: 'https://www.illicopharma.com/77043-large_default/doliprane-500mg-12sachets.jpg'
    },
    {
      id: 6,
      name: 'Flagyl 500mg',
      code: 'CP-500 mg',
      price: 800,
      category: 'Antibiotique',
      image: 'https://5d94e0prbtgc.b-cdn.net/7fucdcn18huo/w_1400/voorkant.png'
    },
    {
      id: 8,
      name: 'Efferalgan',
      code: 'CP Eff-1000 mg',
      price: 1500,
      category: 'Antalgique',
      image: 'https://www.upsa-nosproduits.com/sites/default/files/styles/produit/public/pack_3d_efferalgan_1000_agrumes.png?itok=FMWTgvbX'
    },
    // add other medicines...
  ];

  const filteredMedicines = medicineDatabase.filter(med => 
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const addToCart = (medicine) => {
    const existingItem = cart.find(item => item.id === medicine.id);
    if (existingItem) {
      updateQuantity(medicine.id, 1);
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div className="left-column">
          {/* Orders */}
          <div className="orders-section">
            <div className="orders-header">
              <h2>Ordonnances</h2>
              <span>25 Octobre</span>
            </div>
            {orders.map((order, idx) => (
              <OrderCard 
                key={idx} 
                {...order} 
                isSelected={selectedPatient === order.name}
                onClick={() => setSelectedPatient(order.name)}
              />
            ))}
          </div>

          <MedicineSection
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  filteredMedicines={filteredMedicines}
  addToCart={addToCart}
/>

        </div>

        {/* Right Column */}
        <div className="right-column">
          {/* Prescriptions */}
          {selectedPatient && (
            <div className="prescriptions">
              <h3>Prescriptions - {selectedPatient}</h3>
              <div className="prescriptions-list">
                {prescriptionImages.map((img, idx) => (
                  <PrescriptionCard key={idx} image={img} index={idx} />
                  
                ))}
              </div>
            </div>
          )}

          {/* Cart */}
          <div className="cart-section">
            <div className="cart-header">
              <h2>{selectedPatient}</h2>
              <div className="cart-total">{total} XOF</div>
            </div>
            <div className="cart-items">
              {cart.map(item => (
                <MedicineCard
                  key={item.id}
                  {...item}
                  isInCart={true}
                  onAdd={() => updateQuantity(item.id, 1)}
                  onRemove={() => updateQuantity(item.id, -1)}
                />
              ))}
            </div>
            <button className="send-btn">
              <Upload />
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
