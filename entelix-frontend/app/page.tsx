"use client";
import { useEffect, useState } from "react";
import axios from "axios";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [newProduct, setNewProduct] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    quantity: 0,
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    quantity: 0,
  });

  // Fetch products from backend
  useEffect(() => {
    setHasMounted(true);
    fetchProducts();
    const interval = setInterval(() => {
      fetchProducts();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/products`);
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async () => {
    try {
      const payload = {
        name: newProduct.name.trim(),
        description: newProduct.description,
        price: Number(newProduct.price),
        quantity: Number(newProduct.quantity),
      };
      if (!payload.name) {
        setError("Name is required");
        return;
      }
      if (Number.isNaN(payload.price) || payload.price < 0) {
        setError("Price must be a non-negative number");
        return;
      }
      if (Number.isNaN(payload.quantity) || payload.quantity < 0) {
        setError("Quantity must be a non-negative number");
        return;
      }

      await axios.post(`${API_URL}/api/products`, payload);
      setNewProduct({ name: "", description: "", price: 0, quantity: 0 });
      fetchProducts();
    } catch (error: any) {
      const message = error?.response?.data?.error || error?.message || "Error adding product";
      console.error("Error adding product:", message);
      setError(message);
    }
  };

  const startEdit = (p: Product) => {
    if (!p._id) return;
    setEditingId(p._id);
    setEditData({
      name: p.name,
      description: p.description,
      price: p.price,
      quantity: p.quantity,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      await axios.put(`${API_URL}/api/products/${editingId}`, editData);
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      await axios.delete(`${API_URL}/api/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const filteredProducts = products.filter((p) => {
    const text = searchText.trim().toLowerCase();
    const matchesText =
      !text ||
      p.name.toLowerCase().includes(text) ||
      (p.description || "").toLowerCase().includes(text);
    const min = minPrice !== "" ? Number(minPrice) : Number.NEGATIVE_INFINITY;
    const max = maxPrice !== "" ? Number(maxPrice) : Number.POSITIVE_INFINITY;
    const matchesPrice = p.price >= min && p.price <= max;
    return matchesText && matchesPrice;
  });

  if (!hasMounted) return null;

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">🧾 Entelix Inventory</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Search & Filter</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <input
            className="border p-2 w-full"
            placeholder="Search name or description"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <input
            className="border p-2 w-full"
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <input
            className="border p-2 w-full"
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
        <input
          className="border p-2 w-full mb-2"
          placeholder="Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
        />
        <input
          className="border p-2 w-full mb-2"
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: +e.target.value })}
        />
        <input
          className="border p-2 w-full mb-2"
          type="number"
          placeholder="Quantity"
          value={newProduct.quantity}
          onChange={(e) => setNewProduct({ ...newProduct, quantity: +e.target.value })}
        />
        <button
          onClick={handleAddProduct}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          Add Product
        </button>
      </div>

      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl font-semibold mb-4 text-center">📦 Product List</h2>
        {error && (
          <p className="text-center text-red-600 mb-2">{error}</p>
        )}
        {loading && (
          <p className="text-center text-gray-500 mb-2">Loading...</p>
        )}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500">No products to display.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((p) => (
              <div key={p._id} className="bg-white p-4 rounded-lg shadow">
                {editingId === p._id ? (
                  <div className="space-y-2">
                    <input
                      className="border p-2 w-full"
                      placeholder="Name"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    />
                    <input
                      className="border p-2 w-full"
                      placeholder="Description"
                      value={editData.description}
                      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    />
                    <input
                      className="border p-2 w-full"
                      type="number"
                      placeholder="Price"
                      value={editData.price}
                      onChange={(e) => setEditData({ ...editData, price: +e.target.value })}
                    />
                    <input
                      className="border p-2 w-full"
                      type="number"
                      placeholder="Quantity"
                      value={editData.quantity}
                      onChange={(e) => setEditData({ ...editData, quantity: +e.target.value })}
                    />
                    <div className="flex gap-2">
                      <button onClick={saveEdit} className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 w-full">Save</button>
                      <button onClick={cancelEdit} className="bg-gray-300 text-gray-800 px-3 py-2 rounded w-full">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    <p className="text-gray-600">{p.description}</p>
                    <p className="mt-2 font-semibold">Price: ${p.price}</p>
                    <p className="text-sm text-gray-500">Qty: {p.quantity}</p>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => startEdit(p)} className="bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600 w-full">Edit</button>
                      <button onClick={() => handleDelete(p._id)} className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 w-full">Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
