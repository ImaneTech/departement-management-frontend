import React, { useState } from "react";
import OrderList from "../../pages/Commande/OrderList";
import OrderForm from "../../pages/Commande/OrderForm";
import OrderDetails from "../../pages/Commande/OrderDetails";
import ModifyOrderForm from "../../pages/Commande/modifyOrder";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";

export default function OrdersPage() {
  const [view, setView] = useState("list"); // 'list', 'create', 'edit', 'details'
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const handleSelectOrder = (id) => {
    setSelectedOrderId(id);
    setView("details");
  };

  const handleCreateNew = () => {
    setSelectedOrderId(null);
    setView("create");
  };

  const handleEdit = () => {
    setView("edit");
  };

  const handleSave = () => {
    setSelectedOrderId(null);
    setView("list");
  };

  const handleCancel = () => {
    setSelectedOrderId(null);
    setView("list");
  };

  const handleBackFromDetails = () => {
    setSelectedOrderId(null);
    setView("list");
  };
  const handleViewOrder = (id) => {
    setSelectedOrderId(id);
    setView("details");
  };

  const handleEditOrder = (id) => {
    setSelectedOrderId(id);
    setView("edit");
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content with Header */}
      <div className="flex-1 flex flex-col">
        <Header />

        {/* Main content */}

        <main className="flex justify-center  py-3 px-1">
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
            <>
              <OrderDetails
                orderId={selectedOrderId}
                onBack={handleBackFromDetails}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
