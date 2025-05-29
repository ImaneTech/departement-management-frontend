import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchOrders,
  deleteOrder
} from "../../services/Orderservice";
import OrderTable from "../../components/tables/OrderTable";

export default function OrderList({ onSelectOrder, onEditOrder, onCreateNew }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || "Erreur lors du chargement");
      if (err.message.includes('authentication') || err.message.includes('Session expired')) {
        navigate('/login');
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, [navigate]);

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
    ? `${base} bg-green-600/50 text-gray`
    : status === "En cours"
    ? `${base} bg-yellow-400/50 text-gray-900`
    : status === "Annulée"
    ? `${base} bg-red-600/50 text-gray`
    : `${base} bg-gray-500/70 text-white`;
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
