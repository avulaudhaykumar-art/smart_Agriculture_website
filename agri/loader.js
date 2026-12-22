document.body.insertAdjacentHTML("afterbegin", `
<div id="site-loader" role="status" aria-label="Loading Smart Agri">
  <div class="weather-scene">
    <div class="cloud"><i></i><i></i><i></i></div>
    <div class="rain"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="sun-orbit"><div class="sun"></div></div>
    <div class="field">
      <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    </div>
  </div>
  <p>Growing your farm view...</p>
</div>`);

const loader = document.getElementById("site-loader");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loaderTime = reduceMotion ? 700 : 2800;

window.setTimeout(() => {
  loader.classList.add("is-finished");
  window.setTimeout(() => loader.remove(), 500);
}, loaderTime);
