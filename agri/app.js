const $ = id => document.getElementById(id);
const rupees = n => "₹" + Math.round(n).toLocaleString("en-IN");
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

// Fill dropdowns
const options = list => list.map(v => `<option>${v}</option>`).join("");

// 1. Crop prediction: weather = 60% present + 40% past; score = 60% weather fit + 40% demand
if ($("pDistrict")) {
  $("pDistrict").innerHTML = options(Object.keys(DISTRICTS));

  function showPast() {
    const past = DISTRICTS[$("pDistrict").value].past;
    $("temp").value = past[2][0];
    $("rain").value = past[2][1];
    $("pastInfo").textContent = `3-season average: ${avg(past.map(p => p[0])).toFixed(1)} °C, ${Math.round(avg(past.map(p => p[1])))} mm rain`;
    $("pResult").innerHTML = "";
  }
  function predict() {
    if (!$("temp").value || !$("rain").value) return void ($("pResult").textContent = "Enter both temperature and rain.");
    const past = DISTRICTS[$("pDistrict").value].past;
    const t = 0.6 * $("temp").value + 0.4 * avg(past.map(p => p[0]));
    const r = 0.6 * $("rain").value + 0.4 * avg(past.map(p => p[1]));
    const top = CROPS.map(c => {
      const fit = Math.max(0, 100 - Math.abs(t - c.temp) * 8 - Math.abs(r - c.rain) / 10);
      return { name: c.name, score: Math.round(0.6 * fit + 0.4 * c.demand) };
    }).sort((a, b) => b.score - a.score).slice(0, 3);
    $("pResult").innerHTML = top.map(c => `<div class="box"><b>${c.name}</b>: score ${c.score}/100<div class="bar" style="width:${c.score}%"></div></div>`).join("");
  }
  $("pDistrict").onchange = showPast;
  $("predictBtn").onclick = predict;
  showPast();
}

// 2. Rent and buy (orders are saved in the browser)
let orders = [];
function drawOrders() {
  if (!$("orders")) return;
  $("orders").innerHTML = orders.map(o => `<li>${o.text}: ${rupees(o.cost)}</li>`).join("") || "<li>No orders yet.</li>";
  $("total").textContent = "Total: " + rupees(orders.reduce((s, o) => s + o.cost, 0));
  try { localStorage.setItem("orders", JSON.stringify(orders)); } catch (e) {}
}
if ($("items")) {
  try { orders = JSON.parse(localStorage.getItem("orders")) || []; } catch (e) {}
  $("items").innerHTML = ITEMS.map((it, i) => `<article class="box product-card">
    <img class="product-image" src="${ITEM_IMAGE_BASE}${it.image}" alt="Illustration of ${it.name}; not a brand-specific product photo" loading="lazy" width="640" height="360">
    <div class="product-card-content">
      <h3>${it.name}</h3>
      <label>Choose a brand
        <select class="product-brand" id="brand${i}" data-i="${i}">${it.brands.map(brand => `<option${brand === it.brand ? " selected" : ""}>${brand}</option>`).join("")}</select>
      </label>
      <p class="product-specialization">${it.specialization}</p>
      <a class="product-image-search" id="imageSearch${i}" href="https://www.google.com/search?tbm=isch&amp;q=${encodeURIComponent(`${it.brand} ${it.name}`)}" target="_blank" rel="noopener noreferrer">Search ${it.brand} ${it.name} images on Google</a>
      <p class="product-price">${it.rent ? `Rent ${rupees(it.rent)} per ${it.unit}<br>` : ""}Buy ${rupees(it.buy)}</p>
      <label>Quantity or ${it.unit || "bags"} <input id="q${i}" type="number" min="1" value="1"></label>
      <div class="product-actions">
        ${it.rent ? `<button data-i="${i}" data-type="rent">Rent</button>` : ""}<button data-i="${i}" data-type="buy">Buy</button>
      </div>
    </div>
  </article>`).join("");
  $("items").addEventListener("change", e => {
    const select = e.target.closest(".product-brand");
    if (!select) return;
    const item = ITEMS[Number(select.dataset.i)];
    const brand = select.value;
    const link = $("imageSearch" + select.dataset.i);
    link.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${brand} ${item.name}`)}`;
    link.textContent = `Search ${brand} ${item.name} images on Google`;
  });
  $("items").onclick = e => {
    const { i, type } = e.target.dataset;
    if (!type) return;
    const q = Number($("q" + i).value), it = ITEMS[i];
    if (!Number.isInteger(q) || q < 1) return;
    const brand = $("brand" + i).value;
    orders.push({ text: `${type === "rent" ? "Rent" : "Buy"} ${brand} ${it.name} × ${q}`, cost: q * it[type] });
    drawOrders();
  };
  $("clearBtn").onclick = () => { orders = []; drawOrders(); };
  drawOrders();
}

// 3. Schemes with search
if ($("search")) {
  function drawSchemes() {
    const q = $("search").value.toLowerCase();
    const found = SCHEMES.filter(s => (s.name + s.tag + s.text).toLowerCase().includes(q));
    $("schemeList").innerHTML = found.map(s => `<div class="box"><b>${s.name}</b><br>${s.text}<br><a href="${s.url}" target="_blank" rel="noopener">Open official portal</a></div>`).join("") || "<p>No match. Try “loan” or “insurance”.</p>";
  }
  $("search").oninput = drawSchemes;
  drawSchemes();
}

// 4. Market prices and price check
if ($("mCrop")) {
  $("mCrop").innerHTML = options(CROPS.map(c => c.name));
  $("mDistrict").innerHTML = options(Object.keys(DISTRICTS));

  function marketRows() {
    const crop = CROPS.find(c => c.name === $("mCrop").value);
    return Object.entries(DISTRICTS).map(([name, d]) => ({ name, price: Math.round(crop.price * d.factor) })).sort((a, b) => b.price - a.price);
  }
  function drawPrices() {
    $("prices").innerHTML = marketRows().map((m, i) => `<tr class="${i ? "" : "best"}"><td>${m.name}${i ? "" : " (highest)"}</td><td>${rupees(m.price)}</td></tr>`).join("");
    $("verdict").textContent = "";
  }
  $("checkBtn").onclick = () => {
    const offer = Number($("offer").value);
    if (offer <= 0) return void ($("verdict").textContent = "Enter the price offered per quintal.");
    const rows = marketRows();
    const local = rows.find(m => m.name === $("mDistrict").value).price;
    const diff = (offer - local) / local * 100;
    const word = diff >= 0 ? "Good offer" : diff > -5 ? "Fair, try to negotiate" : "Low offer";
    $("verdict").textContent = `${word}: ${diff.toFixed(1)}% compared with your market (${rupees(local)}). Highest is ${rows[0].name} at ${rupees(rows[0].price)}, before transport costs.`;
  };
  $("mCrop").onchange = $("mDistrict").onchange = drawPrices;
  drawPrices();
}
