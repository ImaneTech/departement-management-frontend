import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createOrder, fetchOrderById, updateOrder } from "../../services/Orderservice";
import { PlusCircle, Trash2, ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";

export default function OrderForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [orderData, setOrderData] = useState({
    date: "",
    status: "En cours",
    materials: [{ name: "", quantity: "", description: "" }],
    comment: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const data = await fetchOrderById(id);
      console.log("Données reçues:", data);
      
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
        comment: data.comment || "",
      });
    } catch (error) {
      console.error("Erreur de chargement:", error);
      setToast({
        open: true,
        type: 'error',
        message: "Erreur lors du chargement de la commande"
      });
    } finally {
      setLoading(false);
    }
  };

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
        comment: orderData.comment || ""
      };

      console.log("Payload envoyé:", payload);

      if (id) {
        const response = await updateOrder(id, payload);
        console.log("Réponse de mise à jour:", response);
        setToast({
          open: true,
          type: 'success',
          message: 'Commande modifiée avec succès'
        });
      } else {
        await createOrder(payload);
        setToast({
          open: true,
          type: 'success',
          message: 'Commande créée avec succès'
        });
      }

      setTimeout(() => {
        navigate("/orders");
      }, 1500);
    } catch (err) {
      console.error("Erreur lors de la soumission:", err);
      setToast({
        open: true,
        type: 'error',
        message: err.message || "Une erreur est survenue"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50 px-2 pt-2 pb-4">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-md p-4 mt-7">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate("/orders")}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <ArrowLeft className="w-4 h-4 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold">
            {id ? "Modifier la commande" : "Nouvelle commande"}
          </h1>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col md:flex-row md:space-x-4">
            <div className="flex-1">
              <label htmlFor="date" className="block text-gray-700 font-medium mb-1 text-sm">
                Date de la commande
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={orderData.date}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div className="flex-1 mt-2 md:mt-0">
              <label htmlFor="status" className="block text-gray-700 font-medium mb-1 text-sm">
                Statut
              </label>
              <select
                id="status"
                name="status"
                value={orderData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="En cours">En cours</option>
                <option value="Livrée">Livrée</option>
                <option value="Annulée">Annulée</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2 text-sm">Articles</label>
            {orderData.materials.map((material, idx) => (
              <div key={idx} className="flex space-x-2 mb-2 items-center">
                <input
                  type="text"
                  name="name"
                  placeholder="Nom"
                  value={material.name}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  required
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantité"
                  value={material.quantity}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  required
                  min="1"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description (optionnel)"
                  value={material.description}
                  onChange={(e) => handleMaterialChange(idx, e)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeMaterial(idx)}
                  className="text-red-600 hover:text-red-800 p-1 rounded-full transition"
                  title="Supprimer cet article"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addMaterial}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition font-semibold text-sm"
            >
              <PlusCircle size={16} className="mr-1" />
              Ajouter un article
            </button>
          </div>

          <div>
            <label htmlFor="comment" className="block text-gray-700 font-medium mb-1 text-sm">
              Commentaires (optionnel)
            </label>
            <textarea
              id="comment"
              name="comment"
              value={orderData.comment}
              onChange={handleChange}
              rows={3}
              placeholder="Ajouter un commentaire à la commande..."
              className="w-full px-3 py-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate("/orders")}
              className="px-4 py-2 rounded-md bg-gray-300 text-gray-700 hover:bg-gray-400 transition text-sm font-medium"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50 text-sm font-medium"
            >
              {id ? "Modifier" : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
