import axios from "axios";
import { useEffect, useState } from "react";

const API = "https://69ce1bcc33a09f831b7ce988.mockapi.io/Product";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      cart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // 🔥 navbar update uchun
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    axios
      .get(API)
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-black p-2 mb-4 w-[50%] mt-20 ml-5 rounded-lg"
      />

      <h1 className="text-2xl my-5">Products</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredProducts.map((item) => (
          <div key={item.id} className="rounded-lg">
            <img src={item.image} className="w-full rounded-lg" />

            <p className="text-sm mt-2">{item.title}</p>

            <p className="text-gray-500 text-sm">
              ⭐ {item.rating}
            </p>

            <p className="font-medium">
              {item.price} so'm
            </p>

            <button
              onClick={() => addToCart(item)}
              className="w-full h-10 bg-blue-500 text-white rounded-lg mt-2"
            >
              Savatga qo‘shish
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;