// src/App.jsx
import React, { useState, useEffect } from "react";

/* ---------- products ---------- */
const products = [
  {
    id: 1,
    category: "Handsfree",
    name: "Earphones",
    description: "Affordable wired earphones with mic",
    price: 9.0,
    image:
      "https://images.pexels.com/photos/248510/pexels-photo-248510.jpeg",
  },
  {
    id: 2,
    category: "Headphones",
    name: "Wireless Headphones",
    description: "High-quality sound with noise cancellation",
    price: 99.0,
    image:
      "https://images.pexels.com/photos/8000624/pexels-photo-8000624.jpeg",
  },
  {
    id: 3,
    category: "Earbuds",
    name: "True Wireless Earbuds",
    description: "Compact design with long battery life",
    price: 59.0,
    image:
      "https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg",
  },
  {
    id: 4,
    category: "Headphones",
    name: "Wireless Headphones",
    description: "High-quality sound with noise cancellation",
    price: 70.0,
    image:
      "https://images.pexels.com/photos/3394654/pexels-photo-3394654.jpeg",
  },
  {
    id: 5,
    category: "Earbuds",
    name: "Earbuds",
    description: "Compact design with long battery life",
    price: 59.0,
    image:
      "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg",
  },
  {
    id: 6,
    category: "Headphones",
    name: "Wireless Headphones",
    description: "High-quality sound with noise cancellation",
    price: 120.0,
    image:
      "https://images.pexels.com/photos/6686448/pexels-photo-6686448.jpeg",
  },
  {
    id: 7,
    category: "Earbuds",
    name: "Wireless Earbuds",
    description: "Compact design with long battery life",
    price: 80.0,
    image:
      "https://images.pexels.com/photos/18236755/pexels-photo-18236755.jpeg",
  },
  {
    id: 8,
    category: "Handsfree",
    name: "Handsfree",
    description: "Affordable wired earphones with mic",
    price: 19.0,
    image:
      "https://images.pexels.com/photos/11031586/pexels-photo-11031586.jpeg",
  },
];

const format = (n) => `$${n.toFixed(2)}`;

export default function App() {
  const [view, setView] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState("");
  const [checkoutData, setCheckoutData] = useState({
    name: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const subtotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal > 0 ? 5 : 0;
  const total = subtotal + shipping;

  function flash(msg = "", ms = 1400) {
    setToast(msg);
    if (msg) setTimeout(() => setToast(""), ms);
  }

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty,
        },
      ];
    });
    flash("Added to cart");
  }

  function buyNow(product) {
    setCart([
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: 1,
      },
    ]);
    setView("checkout");
  }

  function changeQty(id, qty) {
    if (qty < 1) {
      setCart((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  }

  function clearCart() {
    setCart([]);
  }

  /* Header */
  const Header = () => {
    const count = cart.reduce((s, it) => s + it.qty, 0);
    return (
      <header className="bg-gray-800/80 backdrop-blur sticky top-0 z-10 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => setView("home")}
            className="text-2xl font-bold text-blue-400 hover:scale-105 transition-transform"
          >
            SoundStore
          </button>
          <div className="flex items-center gap-4">
            <button
              className="hidden sm:inline hover:scale-100 text-sm text-gray-300"
              onClick={() => setView("home")}
            >
              Shop
            </button>
            <button
              onClick={() => setView("cart")}
              className="relative inline-flex items-center gap-2 px-3 py-1 rounded hover:bg-gray-700"
            >
              🛒
              <span className="inline-block bg-blue-500 text-white px-2 py-1 rounded text-sm">
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>
    );
  };

  /* Home view */
  const HomeView = () => {
    const filteredProducts =
      selectedCategory === "All"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    return (
      <>
        {/* Hero */}
        <section className="bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 text-white text-center py-20">
          <h2 className="text-5xl font-extrabold mb-4">
            Premium Audio Devices
          </h2>
          <p className="text-lg mb-8">
            Headphones, Earbuds & Handsfree at unbeatable prices
          </p>
          <button
            onClick={() =>
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn btn-primary px-8 py-3 text-lg rounded shadow hover:scale-105 transition-transform bg-blue-500"
          >
            Shop Now
          </button>
        </section>

        {/* Flash sale */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-gray-800 rounded-lg p-8 text-center">
            <img
              src="https://images.pexels.com/photos/8000624/pexels-photo-8000624.jpeg"
              alt="Flash Sale"
              className="mx-auto mb-4 w-full max-h-64 object-cover rounded-lg"
            />
            <h3 className="text-2xl font-bold mb-2">Flash Sale</h3>
            <p className="text-gray-300 mb-4">
              Up to 50% off for a limited time
            </p>
            <button className="btn bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
              Shop Deals
            </button>
          </div>
        </section>

        {/* Category filter */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h3 className="text-3xl font-bold text-center mb-8">
            Browse by Category
          </h3>
          <div className="grid sm:grid-cols-4 gap-6">
            {["All", "Headphones", "Earbuds", "Handsfree"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`p-6 rounded-lg text-center font-bold transition transform hover:-translate-y-1 ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product grid */}
        <section id="products" className="max-w-7xl mx-auto px-4 py-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            {selectedCategory === "All" ? "All Products" : selectedCategory}
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-lg shadow hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col bg-gray-800"
              >
                <div className="overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-52 object-cover transform hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h4 className="text-xl font-semibold mb-1 text-white">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 flex-grow">
                    {product.description}
                  </p>
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-blue-300">
                      {format(product.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => buyNow(product)}
                        className="border border-gray-600 text-gray-100 px-3 py-1 rounded hover:bg-gray-800"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  };

  /* Cart view */
  const CartView = () => (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h3 className="text-3xl font-bold mb-8 text-center">Your Cart</h3>
      {cart.length === 0 ? (
        <p className="text-center text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="bg-gray-800 rounded-lg p-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-3 border-b border-gray-700"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h4 className="text-lg font-semibold">{item.name}</h4>
                  <p className="text-blue-300">{format(item.price)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => changeQty(item.id, item.qty - 1)}
                  className="px-2 py-1 bg-gray-700 rounded"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => changeQty(item.id, item.qty + 1)}
                  className="px-2 py-1 bg-gray-700 rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <div className="text-right mt-4">
            <p className="text-gray-300">Subtotal: {format(subtotal)}</p>
            <p className="text-gray-300">Shipping: {format(shipping)}</p>
            <p className="text-lg font-bold text-white">Total: {format(total)}</p>
          </div>
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={clearCart}
              className="border border-gray-600 text-gray-100 px-4 py-2 rounded hover:bg-gray-800"
            >
              Clear Cart
            </button>
            <button
              onClick={() => setView("checkout")}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );

  /* Checkout view */
  const CheckoutView = () => {
    function handleSubmit(e) {
      e.preventDefault();
      clearCart();
      setView("confirmation");
    }
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <h3 className="text-3xl font-bold mb-8 text-center">Checkout</h3>
        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6">
          <label className="block mb-4">
            <span className="text-gray-300">Name</span>
            <input
              type="text"
              required
              className="w-full mt-1 p-2 rounded bg-gray-700 text-white"
              value={checkoutData.name}
              onChange={(e) =>
                setCheckoutData({ ...checkoutData, name: e.target.value })
              }
            />
          </label>
          <label className="block mb-4">
            <span className="text-gray-300">Email</span>
            <input
              type="email"
              required
              className="w-full mt-1 p-2 rounded bg-gray-700 text-white"
              value={checkoutData.email}
              onChange={(e) =>
                setCheckoutData({ ...checkoutData, email: e.target.value })
              }
            />
          </label>
          <label className="block mb-4">
            <span className="text-gray-300">Address</span>
            <textarea
              required
              className="w-full mt-1 p-2 rounded bg-gray-700 text-white"
              value={checkoutData.address}
              onChange={(e) =>
                setCheckoutData({ ...checkoutData, address: e.target.value })
              }
            ></textarea>
          </label>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
          >
            Place Order
          </button>
        </form>
      </div>
    );
  };

  /* Confirmation view */
  const ConfirmationView = () => (
    <div className="max-w-md mx-auto px-4 py-12 text-center">
      <h3 className="text-3xl font-bold mb-4">Thank you!</h3>
      <p className="text-gray-300 mb-6">
        Your order has been placed successfully.
      </p>
      <button
        onClick={() => setView("home")}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Back to Store
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main className="flex-1">
        {view === "home" && <HomeView />}
        {view === "cart" && <CartView />}
        {view === "checkout" && <CheckoutView />}
        {view === "confirmation" && <ConfirmationView />}
      </main>
      <footer className="bg-gray-950 text-gray-400 text-center py-6 mt-10">
        © {new Date().getFullYear()} SoundStore. All rights reserved.
      </footer>
      {toast && (
        <div className="fixed bottom-6 right-6 bg-white/10 text-white px-4 py-2 rounded shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
