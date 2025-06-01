import React, { useState } from "react";
import OrderList from "../../pages/Commande/OrderList";
import OrderForm from "../../pages/Commande/OrderForm";
import OrderDetails from "../../pages/Commande/OrderDetails";
import ModifyOrderForm from "../../pages/Commande/modifyOrder";

export default function OrdersPage() {
  const [view, setView] = useState("list"); // 'list', 'create', 'edit', 'details'
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Affiche les détails d'une commande
  const handleViewOrder = (id) => {
    setSelectedOrderId(id);
    setView("details");
  };

  // Lance la création d'une nouvelle commande
  const handleCreateNew = () => {
    setSelectedOrderId(null);
    setView("create");
  };

  // Lance l'édition d'une commande
  const handleEditOrder = (id) => {
    setSelectedOrderId(id);
    setView("edit");
  };

  // Annule et revient à la liste
  const handleCancel = () => {
    setSelectedOrderId(null);
    setView("list");
  };

  // Revenir à la liste depuis la page détails
  const handleBackFromDetails = () => {
    setSelectedOrderId(null);
    setView("list");
  };

  // Après sauvegarde, revenir à la liste
  const handleSave = () => {
    setSelectedOrderId(null);
    setView("list");
  };

  return (
  <div className="min-h-screen flex justify-center items-start py-3 bg-gray-50">
      <main className="w-full">
        {view === "list" && (
          <OrderList
            onSelectOrder={handleViewOrder}
            onEditOrder={handleEditOrder}
            onCreateNew={handleCreateNew}
          />
        )}

        {view === "create" && (
          <OrderForm onCancel={handleCancel} onSave={handleSave} />
        )}

        {view === "edit" && selectedOrderId && (
          <ModifyOrderForm
            orderId={selectedOrderId}
            onCancel={handleCancel}
            onSave={handleSave}
          />
        )}

        {view === "details" && selectedOrderId && (
          <OrderDetails orderId={selectedOrderId} onBack={handleBackFromDetails} />
        )}
      </main>
    </div>
  );
}
