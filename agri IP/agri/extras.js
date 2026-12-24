// Booking confirmation and demo payment
document.head.insertAdjacentHTML("beforeend", `<style>
dialog{border:0;border-radius:12px;padding:20px;width:min(340px,90vw)}
dialog::backdrop{background:rgba(0,0,0,.6)}
dialog input,dialog select{width:100%;margin-bottom:8px}
#qr{display:grid;grid-template-columns:repeat(15,10px);justify-content:center}
#qr i{width:10px;height:10px}
</style>`);

document.body.insertAdjacentHTML("beforeend", `
<dialog id="book">
  <h3>Confirm booking</h3>
  <p id="bInfo"></p>
  <input id="bName" placeholder="Your name">
  <input id="bPhone" placeholder="10-digit phone" type="tel">
  <input id="bAddr" placeholder="Village / address">
  <select id="bPay"><option>Cash on delivery</option><option>QR payment (demo)</option></select>
  <div id="qrBox" hidden><div id="qr"></div><p>Demo pattern only. Do not pay.</p></div>
  <p id="bMsg" role="status"></p>
  <button id="bOk">Confirm</button>
  <button id="bCancel">Cancel</button>
</dialog>`);

let pending = null;

$("items").onclick = e => {
  const { i, type } = e.target.dataset;
  if (!type) return;
  const q = Number($("q" + i).value), item = ITEMS[i];
  if (!Number.isInteger(q) || q < 1) return alert("Enter a whole number, 1 or more.");
  const brand = $("brand" + i).value;
  pending = { text: `${type === "rent" ? "Rent" : "Buy"} ${brand} ${item.name} × ${q}`, cost: q * item[type] };
  $("bInfo").textContent = `${pending.text}: ${rupees(pending.cost)}`;
  $("bMsg").textContent = "";
  $("bOk").hidden = false;
  $("bCancel").textContent = "Cancel";
  $("book").showModal();
};

$("bPay").onchange = () => {
  $("qrBox").hidden = $("bPay").value === "Cash on delivery";
  $("qr").innerHTML = Array.from({ length: 225 }, () =>
    `<i style="background:${Math.random() > 0.5 ? "#000" : "#fff"}"></i>`).join("");
};

$("bOk").onclick = () => {
  if (!$("bName").value.trim() || !/^\d{10}$/.test($("bPhone").value.trim()) || !$("bAddr").value.trim()) {
    $("bMsg").textContent = "Enter name, 10-digit phone and address.";
    return;
  }
  const id = "SA" + Date.now().toString().slice(-6);
  orders.push({ text: `${id}: ${pending.text} (${$("bPay").value})`, cost: pending.cost });
  drawOrders();
  $("bMsg").textContent = `✅ Booking confirmed! Your ID is ${id}.`;
  $("bOk").hidden = true;
  $("bCancel").textContent = "Close";
};

$("bCancel").onclick = () => $("book").close();