import React from 'react';
import { ShoppingCart, Users, MessageSquare, Package, ShoppingBag, FileText } from 'lucide-react';
import MenuItem from './MenuItem';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      {/* Profile Block */}
      <div className="sidebar-block sidebar-profile">
        <div className="sidebar-profile-img">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=doctor" alt="Dr" />
        </div>
        <div>
          <h2>Dr Bijou Dramé</h2>
          <p>Titulaire</p>
        </div>
      </div>

      {/* Stats Block */}
      <div className="sidebar-block">
        <div className="sidebar-stats">
          <div className="sidebar-stat bg-red">5</div>
          <div className="sidebar-stat bg-cyan">4.5</div>
          <div className="sidebar-stat bg-cyan">6</div>
        </div>
        <div className="sidebar-icons">
          <ShoppingCart />
          <Users />
          <MessageSquare />
        </div>
      </div>

      {/* Menu Block */}
      <div className="sidebar-block">
        <MenuItem icon={<Package />} label="Sama Pharmax" active />
        <MenuItem icon={<Package />} label="Mon Stock" />
        <MenuItem icon={<ShoppingBag />} label="Ventes" />
        <MenuItem icon={<Users />} label="Clients" />
        <MenuItem icon={<FileText />} label="Comptabilité" />
      </div>

      {/* Promo Block */}
      <div className="sidebar-block sidebar-promo">
        <h3>Un Outil De Gestion <span>Gratuit</span></h3>
        <p>Pour Les Pharmacies Sénégalaises</p>
        <button>S'inscrire</button>
      </div>
    </div>
  );
};

export default Sidebar;
