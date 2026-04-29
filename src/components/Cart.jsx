import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, addItem } from '../cart/cartSlice';  // ← путь изменился
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const handleAddItem = () => {
    const title = prompt('Введите название товара:');
    if (title && title.trim()) {
      dispatch(addItem({ title: title.trim(), count: 1 }));
    } else if (title !== null) {
      alert('Название не может быть пустым');
    }
  };

  return (
    <div className="cart-container">
      <h1 className="cart-title">Корзина товаров</h1>

      <button className="add-button" onClick={handleAddItem}>
        Добавить товар
      </button>

      <div className="items-grid">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-card">
            <h3 className="item-title">{item.title}</h3>
            <div className="counter-wrapper">
              <button
                className="counter-button"
                onClick={() => dispatch(decrement(item.id))}
              >
                -
              </button>
              <span className="item-count">{item.count}</span>
              <button
                className="counter-button"
                onClick={() => dispatch(increment(item.id))}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {cartItems.length === 0 && (
        <div className="empty-cart">
          Корзина пуста. Добавьте товары!
        </div>
      )}
    </div>
  );
};

export default Cart;