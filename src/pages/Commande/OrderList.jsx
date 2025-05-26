import React, { useEffect, useState } from "react";
import {
  fetchOrders,
  deleteOrder
} from "../../services/Orderservice";
import OrderTable from "../../components/OrderTable";

export default function OrderList({ onSelectOrder, onEditOrder, onCreateNew }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || "Erreur lors du chargement");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette commande ?")) return;
    try {
      await deleteOrder(id);
      setOrders((prev) => prev.filter((order) => order.id !== id));
    } catch {
      alert("Échec de suppression");
    }
  };

  const getStatusStyle = (status) => {
    const base = "px-4 py-1 text-sm font-medium rounded-full text-center";
    return status === "Livrée"
      ? `${base} bg-green-500 text-white`
      : status === "En cours"
      ? `${base} bg-yellow-300 text-gray-800`
      : status === "Annulée"
      ? `${base} bg-orange-500 text-white`
      : `${base} bg-gray-400 text-white`; 
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-0 pt-0.5 pb-1 pr-6 pl-6">
        <div /> {/* Keeps the button right-aligned */}
        <button
          onClick={onCreateNew}
          className="bg-blue-600 text-white px-5 py-3 rounded-md hover:bg-blue-700 transition pr-3"
        >
          Nouvelle commande
        </button>
      </div>

      {/* Table container */}
      <div className="bg-white rounded-lg shadow-md p-6">
  
        <OrderTable
          orders={orders}
          loading={loading}
          error={error}
          onView={onSelectOrder}
         onEdit={onEditOrder} 
          onDelete={handleDelete}
          getStatusStyle={getStatusStyle}
        />
      </div>
    </div>
  );
}
