document.getElementById("orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const products = [];
  document.querySelectorAll("#products input:checked").forEach(chk => {
    products.push({
      name: chk.dataset.name,
      price: Number(chk.dataset.price),
      quantity: 1
    });
  });

  if (products.length === 0) {
    document.getElementById("result").innerHTML = `
      <div class="alert alert-warning mt-3">
        ⚠️ Please select at least one product.
      </div>`;
    return;
  }

  const order = {
    orderCode: document.getElementById("orderCode").value.trim(),
    clientName: document.getElementById("clientName").value.trim(),
    address: document.getElementById("address").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    products
  };

  try {
    const response = await fetch("https://francoviera/daw.pj6/eComerce/srv/create_order.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();

    document.getElementById("result").innerHTML = `
      <div class="alert alert-info mt-3">
        ✅ ${data.message} <br>
        <strong>Total with VAT:</strong> ${data.totalWithIVA} €
      </div>`;
  } catch (error) {
    console.error("❌ Error:", error);
    document.getElementById("result").innerHTML = `
      <div class="alert alert-danger mt-3">
        ❌ Error saving order. Check the server console.
      </div>`;
  }
});
