import React, { useEffect, useState } from "react";
import { fetchOrderById } from "../../services/Orderservice";
import { ArrowLeft } from "lucide-react"; // arrow icon

export default function OrderDetails({ orderId, onCancel }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    setLoading(true);
    fetchOrderById(orderId)
      .then((data) => setOrder(data))
      .catch(() => setError("Erreur de chargement"))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <p className="text-center mt-10 text-gray-600">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (!order) return null;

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

  return (
    <div className="w-[95%] max-w-screen-xl mx-auto pt-4 px-10 pb-10 bg-white rounded-2xl shadow-xl border border-gray-200 mt-10">

      {/* Back Arrow */}
            <button
              onClick={onCancel}
              title="Retour"
              className="text-gray-600 hover:text-gray-800 transition mb-4"
            >
              <ArrowLeft size={24} />
            </button>
{/* 
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        Commande <span className="text-blue-500">#{order.id}</span>
      </h2> */}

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
                {order.items.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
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

      {/* Commentaires refactorisés */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Commentaires</h3>
        {order.comments?.length > 0 ? (
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {order.comments.map((comment, idx) => (
              <div
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm"
              >
                <p className="text-gray-700">{comment.text}</p>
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
