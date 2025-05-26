const API_BASE = "http://localhost:8080/api/orders";

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''

  };
};



export async function fetchOrders() {
  try {
    const res = await fetch(API_BASE, {
      headers: getAuthHeaders()
    });
    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Please login to access this resource");
      }
      const error = await res.text();
      throw new Error(error || "Failed to fetch orders");
    }
    return res.json();
  } catch (error) {
    console.error("Fetch orders error:", error);
    throw error;
  }
}

export async function fetchOrderById(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Please login to access this resource");
      }
      if (res.status === 404) {
        throw new Error("Order not found");
      }
      const error = await res.text();
      throw new Error(error || "Failed to fetch order");
    }
    return res.json();
  } catch (error) {
    console.error(`Fetch order ${id} error:`, error);
    throw error;
  }
}

export async function createOrder(orderDTO) {
  try {
    const headers = {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    };

    const res = await fetch(API_BASE, {
      method: 'POST',
      headers,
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




export async function updateOrder(id, orderDTO) {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(orderDTO),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error || "Failed to update order");
    }

    const responseText = await res.text();
    return responseText;

  } catch (error) {
    console.error("Update order error:", error);
    throw error;
  }
}


export async function deleteOrder(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders()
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
