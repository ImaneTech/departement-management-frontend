import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchOrderById } from "../../services/Orderservice";
import { ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchOrderById(id)
      .then((data) => {
        console.log("Données de la commande:", data);
        setOrder(data);
      })
      .catch((error) => {
        setToast({ 
          open: true, 
          type: 'error', 
          message: error.message || "Erreur de chargement des détails de la commande" 
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleBack = () => {
    navigate("/orders");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Commande non trouvée</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "en cours":
        return "bg-yellow-100 text-yellow-800";
      case "livrée":
        return "bg-green-100 text-green-800";
      case "annulée":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const comments = Array.isArray(order.comments) ? order.comments : [];

  return (
    <div className="w-[95%] max-w-screen-xl mx-auto pt-4 px-10 pb-10 bg-white rounded-2xl shadow-xl border border-gray-200 mt-10">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}

      {/* Header avec bouton retour */}
      <div className="flex items-center gap-4 mb-6">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          onClick={handleBack}
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold">Détails de la Commande</h1>
      </div>

      {/* Infos principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <p>
          <span className="font-medium text-gray-700">Date :</span>{" "}
          {new Date(order.date).toLocaleDateString()}
        </p>
        <p>
          <span className="font-medium text-gray-700">Statut :</span>{" "}
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}
          >
            {order.status}
          </span>
        </p>
      </div>

      {/* Articles commandés */}
      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Articles commandés</h3>
        {order.items?.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full table-auto border-collapse">
              <thead className="bg-gray-100 text-gray-700 text-sm">
                <tr>
                  <th className="px-6 py-3 text-left">Nom du matériel</th>
                  <th className="px-6 py-3 text-left">Quantité</th>
                  <th className="px-6 py-3 text-left">Description</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-800 divide-y divide-gray-200">
                {order.items.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{item.name}</td>
                    <td className="px-6 py-4">{item.quantity}</td>
                    <td className="px-6 py-4">{item.description || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 italic mt-2">Aucun article renseigné.</p>
        )}
      </div>

      {/* Commentaires */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Commentaires</h3>
        {comments.length > 0 ? (
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {comments.map((comment, idx) => (
              <div
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm"
              >
                <p className="text-gray-700">{comment.text || comment}</p>
                {comment.createdAt && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="italic text-gray-500">Aucun commentaire.</p>
        )}
      </div>
    </div>
  );
}
