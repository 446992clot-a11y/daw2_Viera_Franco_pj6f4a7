document.getElementById('searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const code = document.getElementById('orderCode').value.trim();
  if (!code) return;

  const protocol = window.location.protocol;
  const baseURL = `${protocol}//francoviera/daw.pj6/eComerce/srv/view_order.php`;

  try {
    const res = await fetch(baseURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderCode: code })
    });

    console.log('Status:', res.status);

    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    const text = await res.text();
    console.log('Raw response:', text);

    let data;
    try {
      data = JSON.parse(text);
    } catch (parseErr) {
      throw new Error('❌ Error al interpretar JSON. Verifica view_order.php');
    }

    const result = document.getElementById('result');

    if (data.found) {
      const o = data.order;
      result.innerHTML = `
        <div class="card">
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
              <strong>Total with VAT (21%):</strong> ${data.totalWithIVA} €
            </p>
          </div>
        </div>`;
    } else {
      result.innerHTML = `
        <div class="alert alert-warning">
          ⚠️ Order code <strong>${code}</strong> not found.
        </div>`;
    }

  } catch (err) {
    console.error(err);
    document.getElementById('result').innerHTML = `
      <div class="alert alert-danger">
        ❌ Error fetching order.<br>
        <small>${err.message}</small>
      </div>`;
  }
});
