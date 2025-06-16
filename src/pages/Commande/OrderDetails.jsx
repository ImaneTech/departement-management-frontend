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
          message: error.message || "Une erreur est survenue lors du chargement des détails de la commande. Veuillez réessayer." 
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
        <p className="text-gray-600">Chargement des détails de la commande...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Aucune commande trouvée avec cet identifiant.</p>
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
    <div className="w-[95%] max-w-3xl mx-auto pt-4 px-6 pb-6 bg-white rounded-lg shadow-md border border-gray-200 mt-16">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}

      {/* Header avec bouton retour */}
      <div className="flex items-center gap-3 mb-4">
        <button
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          onClick={handleBack}
        >
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </button>
        <h1 className="text-xl font-bold">Détails de la Commande</h1>
      </div>

      {/* Infos principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <p className="text-sm">
          <span className="font-medium text-gray-700">Date :</span>{" "}
          {new Date(order.date).toLocaleDateString()}
        </p>
        <p className="text-sm">
          <span className="font-medium text-gray-700">Statut :</span>{" "}
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}
          >
            {order.status}
          </span>
        </p>
      </div>

      {/* Articles commandés */}
      <div>
        <h3 className="text-base font-semibold mb-3 text-gray-800">Articles commandés</h3>
        {order.items?.length > 0 ? (
          <div className="overflow-x-auto rounded-md border border-gray-200">
            <table className="w-full table-auto border-collapse">
              <thead className="bg-gray-100 text-gray-700 text-xs">
                <tr>
                  <th className="px-4 py-2 text-left">Nom du matériel</th>
                  <th className="px-4 py-2 text-left">Quantité</th>
                  <th className="px-4 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody className="text-xs text-gray-800 divide-y divide-gray-200">
                {order.items.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2">{item.name}</td>
                    <td className="px-4 py-2">{item.quantity}</td>
                    <td className="px-4 py-2">{item.description || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-600 italic mt-2">Aucun article renseigné.</p>
        )}
      </div>

      {/* Commentaires */}
      <div className="mt-4">
        <h3 className="text-base font-semibold text-gray-800 mb-2">Commentaires</h3>
        {order.comment ? (
          <div className="bg-gray-50 border border-gray-200 rounded-md p-3 shadow-sm">
            <p className="text-sm text-gray-700">{order.comment}</p>
          </div>
        ) : (
          <p className="text-sm italic text-gray-500">Aucun commentaire.</p>
        )}
      </div>
    </div>
  );
}
