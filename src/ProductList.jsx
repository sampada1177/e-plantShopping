import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const mk = (name, cost, description) => ({
  name,
  cost,
  description,
  image: `https://picsum.photos/seed/${encodeURIComponent(name)}/200/200`,
});

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      mk('Snake Plant', 15, 'Produces oxygen at night and removes toxins.'),
      mk('Spider Plant', 12, 'Filters formaldehyde and xylene.'),
      mk('Peace Lily', 18, 'Removes mold spores and purifies the air.'),
      mk('Boston Fern', 20, 'Adds humidity and removes pollutants.'),
      mk('Rubber Plant', 17, 'Easy care and great at cleaning indoor air.'),
      mk('Aloe Vera', 14, 'Purifies the air and soothes skin.'),
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      mk('Lavender', 20, 'Calming scent that promotes relaxation.'),
      mk('Jasmine', 18, 'Sweet floral fragrance for any room.'),
      mk('Rosemary', 15, 'Fragrant herb for cooking and decor.'),
      mk('Mint', 12, 'Refreshing scent and easy to grow.'),
      mk('Lemon Balm', 14, 'Citrus aroma that reduces stress.'),
      mk('Basil', 10, 'Aromatic herb that repels pests.'),
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      mk('ZZ Plant', 25, 'Thrives on neglect and low light.'),
      mk('Pothos', 10, 'Fast-growing trailing vine.'),
      mk('Cast Iron Plant', 22, 'Nearly indestructible in shade.'),
      mk('Jade Plant', 16, 'Succulent that needs little water.'),
      mk('Ponytail Palm', 24, 'Stores water, so it forgives forgetful owners.'),
      mk('Chinese Evergreen', 19, 'Tolerates low light and irregular watering.'),
    ],
  },
];

function Navbar({ totalQuantity, onHome, onPlants, onCart }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Paradise Nursery</div>
      <div className="navbar-links">
        <a href="#home" onClick={(e) => { e.preventDefault(); onHome(); }}>Home</a>
        <a href="#plants" onClick={(e) => { e.preventDefault(); onPlants(); }}>Plants</a>
        <a href="#cart" className="cart-link" onClick={(e) => { e.preventDefault(); onCart(); }}>
          <span className="cart-icon" role="img" aria-label="Shopping cart">🛒</span>
          <span className="cart-count">{totalQuantity}</span>
        </a>
      </div>
    </nav>
  );
}

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // addedToCart[plant.name] is true when the plant is in the cart
  const addedToCart = {};
  cartItems.forEach((item) => {
    addedToCart[item.name] = true;
  });

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.cost }));
  };

  return (
    <div>
      <Navbar
        totalQuantity={totalQuantity}
        onHome={() => { setShowCart(false); onHomeClick(); }}
        onPlants={() => setShowCart(false)}
        onCart={() => setShowCart(true)}
      />

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((group) => (
            <section key={group.category}>
              <h2 className="category-title">{group.category}</h2>
              <div className="plant-row">
                {group.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <p className="product-price">${plant.cost}</p>
                    <button
                      className="add-to-cart-button"
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
