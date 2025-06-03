import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import OrderList from "../../pages/Commande/OrderList";
import OrderForm from "../../pages/Commande/OrderForm";
import OrderDetails from "../../pages/Commande/OrderDetails";
import ModifyOrderForm from "../../pages/Commande/modifyOrder";

export default function OrdersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [view, setView] = useState("list"); // 'list', 'create', 'edit', 'details'
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Gérer la navigation basée sur l'URL
  useEffect(() => {
    const path = location.pathname;
    if (path === "/orders") {
      setView("list");
      setSelectedOrderId(null);
    } else if (path === "/create-commande") {
      setView("create");
      setSelectedOrderId(null);
    } else if (path.startsWith("/modify-order/")) {
      const id = path.split("/").pop();
      setView("edit");
      setSelectedOrderId(id);
    } else if (path.startsWith("/order-details/")) {
      const id = path.split("/").pop();
      setView("details");
      setSelectedOrderId(id);
    }
  }, [location]);

  // Affiche les détails d'une commande
  const handleViewOrder = (id) => {
    navigate(`/order-details/${id}`);
  };

  // Lance la création d'une nouvelle commande
  const handleCreateNew = () => {
    navigate("/create-commande");
  };

  // Lance l'édition d'une commande
  const handleEditOrder = (id) => {
    navigate(`/modify-order/${id}`);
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

        {view === "create" && <OrderForm />}

        {view === "edit" && selectedOrderId && (
          <ModifyOrderForm orderId={selectedOrderId} />
        )}

        {view === "details" && selectedOrderId && (
          <OrderDetails />
        )}
      </main>
    </div>
  );
}
