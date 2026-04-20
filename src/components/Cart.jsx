import { useEffect, useState } from "react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);
  const removeFromCart = (id) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    const updatedCart = cart.filter((item) => item.id !== id);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCartItems(updatedCart);
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">Cart</h1>

      {cartItems.length === 0 ? (
        <p>Savat bo‘sh</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} className="border p-3 mb-3">
            <img src={item.image} className="w-24" />
            <p>{item.title}</p>
            <p>{item.price} so'm</p>
            <p>Soni: {item.quantity}</p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 text-white px-3 py-1 mt-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
