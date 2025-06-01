const API_BASE = "http://localhost:8080/api/orders";

const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  if (!token) {
    console.error("🔐 No token found in localStorage!");
    throw new Error("No token found. Please login.");
  }

  return {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
};

// Fetch all orders
export const fetchOrders = async () => {
  try {
    const res = await fetch(API_BASE, {
      method: "GET",
      headers: getAuthHeaders(),
        credentials: 'include',
    });

    if (res.status === 401) {
      throw new Error("Please login to access this resource");
    }

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Failed to fetch orders");
    }

    return await res.json();
  } catch (error) {
    console.error("Fetch orders error:", error);
    throw error;
  }
};

// Fetch order by ID
export async function fetchOrderById(id) {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      headers: getAuthHeaders(),
         credentials: 'include',
    });

    if (res.status === 401) {
      throw new Error("Please login to access this resource");
    }

    if (res.status === 404) {
      throw new Error("Order not found");
    }

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Failed to fetch order");
    }

    return await res.json();
  } catch (error) {
    console.error(`Fetch order ${id} error:`, error);
    throw error;
  }
}

// Create a new order
export async function createOrder(orderDTO) {
  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: getAuthHeaders(),
         credentials: 'include',
      body: JSON.stringify(orderDTO),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Response status:", res.status);
      console.error("Response body:", errorText);
      throw new Error(errorText || "Failed to create order");
    }

    return await res.json();
  } catch (error) {
    console.error("Create order error:", error);
    throw error;
  }
}

// Update order
export async function updateOrder(id, orderDTO) {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(orderDTO),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Failed to update order");
    }

    return await res.text(); // Assuming server returns text
  } catch (error) {
    console.error("Update order error:", error);
    throw error;
  }
}

// Delete order
export async function deleteOrder(id) {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Failed to delete order");
    }

    return true;
  } catch (error) {
    console.error("Delete order error:", error);
    throw error;
  }
}
