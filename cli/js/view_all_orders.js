document.addEventListener('DOMContentLoaded', () => {
  const ordersList = document.getElementById('ordersList');
  const refreshBtn = document.getElementById('refreshBtn');

  async function loadOrders() {
    ordersList.innerHTML = `<p class="text-white">Loading orders...</p>`;

    const protocol = window.location.protocol;
    const url = `${protocol}//localhost/daw.pj6/eComerce/srv/view_orders.php`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const text = await res.text();
      console.log('Raw response:', text);
      const data = JSON.parse(text);

      if (!data.found || !data.orders || data.orders.length === 0) {
        ordersList.innerHTML = `<div class="alert alert-warning">⚠️ No orders found.</div>`;
        return;
      }

      // Mostrar todos los pedidos
      ordersList.innerHTML = data.orders.map(o => `
        <div class="card mb-3">
          <div class="card-body">
            <h5 class="card-title">Order #${o.orderCode}</h5>
            <p class="card-text">
              <strong>Client:</strong> ${o.clientName}<br>
              <strong>Address:</strong> ${o.address || '-'}<br>
              <strong>Email:</strong> ${o.email || '-'}<br>
              <strong>Phone:</strong> ${o.phone || '-'}<br>
              <strong>Products:</strong><br>
              <ul>${(o.products || []).map(p =>
                `<li>${p.name} x ${p.quantity} — ${p.price}€</li>`
              ).join('')}</ul>
            </p>
          </div>
        </div>
      `).join('');

    } catch (err) {
      console.error(err);
      ordersList.innerHTML = `
        <div class="alert alert-danger">
          ❌ Error loading orders.<br><small>${err.message}</small>
        </div>`;
    }
  }

  refreshBtn.addEventListener('click', loadOrders);
  loadOrders(); 
});
