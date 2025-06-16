import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchOrders,
  deleteOrder,
  exportOrders
} from "../../services/Orderservice";
import OrderTable from "../../components/tables/OrderTable";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";
import { Download, PlusCircle } from "lucide-react";

export default function OrderList({ onSelectOrder, onEditOrder, onCreateNew }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [deletePopup, setDeletePopup] = useState({ open: false, id: null });
  const navigate = useNavigate();

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      setToast({ open: true, type: 'error', message: err.message || "Une erreur est survenue lors du chargement des commandes. Veuillez réessayer." });
      if (err.message.includes('authentication') || err.message.includes('Session expired')) {
        navigate('/login');
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, [navigate]);

  const handleDelete = (id) => {
    setDeletePopup({ open: true, id });
  };

  const confirmDelete = async () => {
    try {
      await deleteOrder(deletePopup.id);
      setOrders((prev) => prev.filter((order) => order.id !== deletePopup.id));
      setToast({ open: true, type: 'success', message: "La commande a été supprimée avec succès." });
    } catch (error) {
      setToast({ open: true, type: 'error', message: "Une erreur est survenue lors de la suppression de la commande. Veuillez réessayer." });
    } finally {
      setDeletePopup({ open: false, id: null });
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

  const handleViewOrder = (id) => {
    if (onSelectOrder) {
      onSelectOrder(id);
    }
  };

  const handleEditOrder = (id) => {
    if (onEditOrder) {
      onEditOrder(id);
    }
  };

  const handleExportExcel = async () => {
    try {
      await exportOrders();
      setToast({ open: true, type: 'success', message: "Export des commandes réussi" });
    } catch (error) {
      setToast({ open: true, type: 'error', message: "Erreur lors de l'export des commandes" });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      {deletePopup.open && (
        <PopupMessage
          type="warning"
          message="Voulez-vous vraiment supprimer cette commande ?"
          onClose={() => setDeletePopup({ open: false, id: null })}
          onOk={confirmDelete}
        />
      )}
      {/* Header */}
      <div className="flex justify-end items-center gap-3 mb-4 px-6 py-2">
        <button
          onClick={handleExportExcel}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          <Download size={18} />
          Exporter Excel
        </button>
        <button
          onClick={onCreateNew}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          <PlusCircle size={18} />
          Nouvelle commande
        </button>
      </div>

      {/* Table container */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <OrderTable
          orders={orders}
          loading={loading}
          error={toast.open ? toast.message : null}
          onView={handleViewOrder}
          onEdit={handleEditOrder}
          onDelete={handleDelete}
          getStatusStyle={getStatusStyle}
        />
      </div>
    </div>
  );
}
