
// import './App.css'

// function App() {
  

//   return (

//   <>
//      <h1 className='bg-teal-300 py-11'>Hlw yeasin</h1>
//   </>

//   )
// }

// export default App

// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     // API theke data ana
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       <h1 className="bg-teal-300 py-6 text-center text-3xl font-bold">
//         Hlw Yeasin 🚀
//       </h1>

//       <div className="p-6">
//         <h2 className="text-2xl font-semibold mb-4">Users List</h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {users.map((user) => (
//             <div
//               key={user.id}
//               className="border rounded-lg p-4 shadow hover:shadow-lg transition"
//             >
//               <h3 className="text-lg font-semibold">{user.name}</h3>
//               <p className="text-gray-600">{user.email}</p>
//               <p className="text-gray-500">{user.phone}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;


// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     // Fakestore API theke product data
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <>
//       {/* Heading */}
//       <h1 className="bg-teal-300 py-6 text-center text-3xl font-bold">
//         🛒 Yeasin's Shop
//       </h1>

//       {/* Products List */}
//       <div className="p-6">
//         <h2 className="text-2xl font-semibold mb-4">Products</h2>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {products.map((product) => (
//             <div
//               key={product.id}
//               className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col"
//             >
//               {/* Product Image */}
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="h-40 object-contain mb-4 mx-auto"
//               />

//               {/* Product Info */}
//               <h3 className="text-lg font-semibold mb-2">
//                 {product.title.slice(0, 25)}...
//               </h3>
//               <p className="text-gray-600 flex-grow">{product.category}</p>
//               <p className="text-green-600 font-bold text-xl mt-2">
//                 ${product.price}
//               </p>

//               {/* Button */}
//               <button className="mt-4 bg-teal-500 text-white py-2 rounded hover:bg-teal-600">
//                 Add to Cart
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default App;

// 3333333333333333333333333333333333333333333333


import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  // Products fetch
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        // unique categories ber kora
        const uniqueCategories = ["all", ...new Set(data.map((p) => p.category))];
        setCategories(uniqueCategories);
      })
      .catch((err) => console.log(err));
  }, []);

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      category === "all" ? true : product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Header */}
      <h1 className="bg-teal-300 py-6 text-center text-3xl font-bold">
        🛒 Yeasin's Shop
      </h1>

      <div className="p-6">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          {/* Search Box */}
          <input
            type="text"
            placeholder="Search product..."
            className="border p-2 rounded w-full sm:w-1/3"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Category Filter */}
          <select
            className="border p-2 rounded w-full sm:w-1/4"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="border rounded-lg p-4 shadow hover:shadow-lg transition flex flex-col"
              >
                {/* Image */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 object-contain mb-4 mx-auto"
                />

                {/* Info */}
                <h3 className="text-lg font-semibold mb-2">
                  {product.title.slice(0, 25)}...
                </h3>
                <p className="text-gray-600 flex-grow">{product.category}</p>
                <p className="text-green-600 font-bold text-xl mt-2">
                  ${product.price}
                </p>

                {/* Button */}
                <button className="mt-4 bg-teal-500 text-white py-2 rounded hover:bg-teal-600">
                  Add to Cart
                </button>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 text-lg">
              ❌ No products found
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
