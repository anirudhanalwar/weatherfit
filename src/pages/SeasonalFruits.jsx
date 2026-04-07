import React, { useState } from 'react';
import './Pages.css';

const FRUIT_DATA = {
  Spring: [
    { name: 'Strawberries', nutrition: 'High in Vitamin C and antioxidants.', benefits: 'Boosts immunity and heart health.' },
    { name: 'Apricots', nutrition: 'Rich in Vitamin A and fiber.', benefits: 'Good for eye health and digestion.' },
    { name: 'Cherries', nutrition: 'Contains melatonin and anthocyanins.', benefits: 'Improves sleep and reduces inflammation.' }
  ],
  Summer: [
    { name: 'Watermelon', nutrition: '92% water, high in Lycopene.', benefits: 'Ultimate hydration and skin protection.' },
    { name: 'Mango', nutrition: 'Vitamin A, C, and E.', benefits: 'Digestive enzyme boost and immunity.' },
    { name: 'Peaches', nutrition: 'Low calorie, good fiber.', benefits: 'Skin health and weight management.' }
  ],
  Winter: [
    { name: 'Oranges', nutrition: 'Extreme Vitamin C.', benefits: 'Prevents flu and boosts collagen.' },
    { name: 'Apples', nutrition: 'High in Pectin and fiber.', benefits: 'Regulates blood sugar.' },
    { name: 'Pomegranate', nutrition: 'Antioxidant powerhouse.', benefits: 'Heart health and blood flow.' }
  ],
  Monsoon: [
    { name: 'Jamun', nutrition: 'High in iron and Vitamin C.', benefits: 'Excellent for diabetes management.' },
    { name: 'Plums', nutrition: 'Vitamin K and potassium.', benefits: 'Bone health and blood pressure.' },
    { name: 'Pear', nutrition: 'High fiber, low GI.', benefits: 'Gut health and weight loss.' }
  ]
};

export default function SeasonalFruits() {
  const [selectedSeason, setSelectedSeason] = useState('Summer');
  const [activeFruit, setActiveFruit] = useState(null);

  const fruits = FRUIT_DATA[selectedSeason];

  return (
    <div className="page">
      <h1 className="page-title">Seasonal Fruit Mindmap</h1>
      <p className="page-subtitle">Interactive guide to nutritional fruits available each season.</p>

      <div className="cond-tabs" style={{ marginBottom: '30px' }}>
        {Object.keys(FRUIT_DATA).map(season => (
          <button 
            key={season} 
            className={`cond-tab ${selectedSeason === season ? 'active' : ''}`}
            onClick={() => setSelectedSeason(season)}
          >
            {season}
          </button>
        ))}
      </div>

      <div className="mindmap-container">
        {/* Center Node */}
        <div className="node center">
          {selectedSeason} Fruits
        </div>

        {/* Fruit Nodes */}
        {fruits.map((fruit, i) => {
          const angle = (i * (360 / fruits.length) * Math.PI) / 180;
          const radius = 180;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <React.Fragment key={fruit.name}>
              <div 
                className="connector" 
                style={{ 
                  width: `${radius}px`, 
                  transform: `rotate(${angle}rad)`,
                  left: '50%',
                  top: '50%'
                }}
              />
              <div 
                className="node"
                style={{ 
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  left: '50%',
                  top: '50%'
                }}
                onClick={() => setActiveFruit(fruit)}
              >
                {fruit.name}
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {activeFruit && (
        <>
          <div 
            className="popup-overlay" 
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 99 }} 
            onClick={() => setActiveFruit(null)}
          />
          <div className="fruit-popup">
            <h2 style={{ color: 'var(--accent)', marginBottom: '15px' }}>{activeFruit.name}</h2>
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Nutrition</h4>
              <p>{activeFruit.nutrition}</p>
            </div>
            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Health Benefits</h4>
              <p>{activeFruit.benefits}</p>
            </div>
            <button 
              className="chat-sug" 
              style={{ marginTop: '25px', width: '100%', padding: '12px' }}
              onClick={() => setActiveFruit(null)}
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
}
