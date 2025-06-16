const API_BASE = process.env.REACT_APP_API_URL + "/orders";

const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    console.error("🔐 No token found in localStorage!");
    throw new Error("Session expirée. Veuillez vous reconnecter.");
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
    const headers = getAuthHeaders();
    const res = await fetch(API_BASE, {
      method: "GET",
      headers: headers,
      credentials: 'include',
    });

    if (res.status === 401) {
      localStorage.removeItem('access_token');
      throw new Error("Session expirée. Veuillez vous reconnecter.");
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
    const headers = getAuthHeaders();
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      headers: headers,
      credentials: 'include',
    });

    if (res.status === 401) {
      localStorage.removeItem("access_token");
      throw new Error("Session expirée. Veuillez vous reconnecter.");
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
    const headers = getAuthHeaders();
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: headers,
      credentials: 'include',
      body: JSON.stringify(orderDTO),
    });

    if (res.status === 401) {
      localStorage.removeItem("access_token");
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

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
    console.log("Envoi de la mise à jour:", JSON.stringify(orderDTO, null, 2));
    
    const headers = getAuthHeaders();
    console.log("Headers d'authentification:", headers);
    
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: headers,
      credentials: 'include',
      body: JSON.stringify(orderDTO),
    });

    if (res.status === 401) {
      localStorage.removeItem("access_token");
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

    if (!res.ok) {
      const error = await res.text();
      console.error("Erreur serveur:", error);
      throw new Error(error || "Failed to update order");
    }

    const responseText = await res.text();
    console.log("Réponse du serveur:", responseText);
    
    return { message: responseText };
  } catch (error) {
    console.error("Update order error:", error);
    throw error;
  }
}

// Delete order
export async function deleteOrder(id) {
  try {
    const headers = getAuthHeaders();
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: headers,
      credentials: 'include',
    });

    if (res.status === 401) {
      localStorage.removeItem("access_token");
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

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

export const fetchOrdersCount = async () => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE}/count`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`Erreur lors de la récupération du nombre de commandes: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data; // Le backend doit retourner un nombre
    } catch (error) {
        console.error('Erreur lors de la récupération du nombre de commandes:', error);
        return 0; // Retourne 0 en cas d'erreur
    }
};

export const exportOrders = async () => {
  try {
    const token = localStorage.getItem('access_token');
    const response = await fetch(`${API_BASE}/export`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de l'exportation des commandes: ${response.status} ${response.statusText}`);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `commandes_${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (error) {
    console.error('Erreur lors de l\'exportation des commandes:', error);
    throw error;
  }
};
