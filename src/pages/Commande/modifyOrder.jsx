import React, { useState, useEffect } from "react";
import { createOrder, fetchOrderById, updateOrder } from "../../services/Orderservice";
import { PlusCircle, Trash2, ArrowLeft } from "lucide-react";

export default function OrderForm({ orderId, onCancel, onSave }) {
  const [orderData, setOrderData] = useState({
    date: orderId ? "" : new Date().toISOString().split("T")[0],
    status: "En cours",
    materials: [{ name: "", quantity: "", description: "" }],
    comment: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (orderId) {
      setLoading(true);
      fetchOrderById(orderId)
        .then((data) => {
          setOrderData({
            date: data.date ? data.date.split("T")[0] : "",
            status: data.status || "En cours",
            materials: data.items?.length
              ? data.items.map((item) => ({
                  name: item.name || "",
                  quantity: item.quantity?.toString() || "",
                  description: item.description || "",
                }))
              : [{ name: "", quantity: "", description: "" }],
            comment: data.comments?.[0]?.text || "",
          });
        })
        .catch(() => setError("Erreur de chargement"))
        .finally(() => setLoading(false));
    }
  }, [orderId]);

  const handleMaterialChange = (index, e) => {
    const { name, value } = e.target;
    setOrderData((prev) => {
      const materials = [...prev.materials];
      materials[index][name] = value;
      return { ...prev, materials };
    });
  };

  const addMaterial = () => {
    setOrderData((prev) => ({
      ...prev,
      materials: [...prev.materials, { name: "", quantity: "", description: "" }],
    }));
  };

  const removeMaterial = (index) => {
    setOrderData((prev) => ({
      ...prev,
      materials: prev.materials.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        date: orderData.date,
        status: orderData.status,
        items: orderData.materials.map(({ name, quantity, description }) => ({
          name,
          quantity: Number(quantity),
          description,
        })),
        comments: orderData.comment ? [{ text: orderData.comment }] : [],
      };

      orderId ? await updateOrder(orderId, payload) : await createOrder(payload);
      onSave();
    } catch (err) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50 px-4 pt-4 pb-8">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-md p-6">
        {/* Back Arrow */}
        <button
          onClick={onCancel}
          title="Retour"
          className="text-gray-600 hover:text-gray-800 transition mb-4"
        >
          <ArrowLeft size={24} />
        </button>
{/* 
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
          {orderId ? "Modifier la commande" : "Nouvelle commande"}
        </h2>

        {loading && <p className="text-gray-500 text-center">Chargement...</p>}
        {error && <p className="text-red-600 text-center mb-4">{error}</p>} */}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date and Status */}
          <div className="flex flex-col md:flex-row md:space-x-6">
            <div className="flex-1">
              <label htmlFor="date" className="block text-gray-700 font-medium mb-1">
                Date de la commande
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={orderData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex-1 mt-4 md:mt-0">
              <label htmlFor="status" className="block text-gray-700 font-medium mb-1">
                Statut
              </label>
              <select
                id="status"
                name="status"
                value={orderData.status}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="En cours">En cours</option>
                <option value="Livrée">Livrée</option>
                <option value="Annulée">Annulée</option>
              </select>
            </div>
          </div>

          {/* Materials Section */}
          <div>
            <label className="block text-gray-700 font-medium mb-3">Articles</label>
            {orderData.materials.map((material, idx) => (
              <div key={idx} className="flex space-x-3 mb-3 items-center">
                <input
                  type="text"
                  name="name"
                  placeholder="Nom"
                  value={material.name}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantité"
                  value={material.quantity}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  required
                  min="1"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description (optionnel)"
                  value={material.description}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => removeMaterial(idx)}
                  className="text-red-600 hover:text-red-800 p-2 rounded-full transition"
                  title="Supprimer cet article"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addMaterial}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition font-semibold"
            >
              <PlusCircle size={20} className="mr-1" />
              Ajouter un article
            </button>
          </div>

          {/* Comment Section */}
          <div>
            <label htmlFor="comment" className="block text-gray-700 font-medium mb-1">
              Commentaire de la commande
            </label>
            <textarea
              id="comment"
              name="comment"
              value={orderData.comment}
              onChange={handleChange}
              rows={4}
              placeholder="Ajouter un commentaire..."
              className="w-full px-4 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit & Cancel Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 rounded-md bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50"
            >
              {orderId ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
