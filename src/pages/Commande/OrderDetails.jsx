import React, { useEffect, useState } from "react";
import { fetchOrderById } from "../../services/Orderservice";

export default function OrderDetails({ orderId, onBack }) {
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

  if (loading)
    return <p className="text-gray-600 text-center mt-10">Chargement...</p>;
  if (error)
    return <p className="text-red-600 text-center mt-10">{error}</p>;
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

      <button
        onClick={onBack}
        className="inline-flex items-center text-blue-600 hover:underline mb-6 text-sm"
      >
        ← Retour à la liste
      </button>

      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        Commande <span className="text-blue-500">#{order.id}</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <p>
          <span className="font-medium text-gray-700">Date :</span>{" "}
          {new Date(order.date).toLocaleDateString()}
        </p>
        <p>
          <span className="font-medium text-gray-700">Statut :</span>{" "}
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
              order.status
            )}`}
          >
            {order.status}
          </span>
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Articles commandés
        </h3>
        {order.items && order.items.length > 0 ? (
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
          <p className="text-gray-600 italic mt-2">
            Aucun article renseigné.
          </p>
        )}
      </div>
  
    
{/* Section commentaire */}
<div className="sm:col-span-2 mt-6">
  <span className="block text-lg font-semibold text-gray-800 mb-2">
    Commentaires
  </span>

  {order.comments && order.comments.length > 0 ? (
    <ul className="space-y-3 max-h-40 overflow-y-auto px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-gray-700">
      {order.comments.map((comment, idx) => (
        <li
          key={idx}
          className="relative pl-5 before:absolute before:left-0 before:top-1.5 before:h-2 before:w-2 before:rounded-full before:bg-blue-500"
        >
          {comment.text}
          {comment.createdAt && (
            <time
              dateTime={comment.createdAt}
              className="block text-xs text-gray-400 mt-0.5"
            >
              {new Date(comment.createdAt).toLocaleDateString()}
            </time>
          )}
        </li>
      ))}
    </ul>
  ) : (
    <p className="mt-1 italic text-gray-500">Aucun commentaire.</p>
  )}
</div>

</div>

     
  );
}
