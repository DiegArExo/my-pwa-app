/* ==========================================================================
   HOME-LOAN.JS  -  Namibian Home Loan Affordability & Budget Calculator
   Registers itself with the dashboard. Maths is unchanged from the original.
   ========================================================================== */
Dune.register({
  id: "home-loan",                       // used in the URL: #/home-loan
  scope: "hl",                           // CSS scope class (see css/home-loan.css)
  title: "Home Loan Calculator",         // menu text
  tag: "Finance",
  desc: "Monthly bond payment, leftover cash and a 30% affordability check at 11.25% over 20 years.",

  mount(root) {
    const ANNUAL_RATE = 11.25;                    // % p.a., fixed
    const MONTHLY_RATE = ANNUAL_RATE / 12 / 100;
    const TOTAL_MONTHS = 20 * 12;

    root.innerHTML = `
      <a class="back" href="#/">← All projects</a>
      <div class="tool-head">
        <h1>Namibian Home Loan Affordability &amp; Budget Calculator</h1>
        <p>See what a bond would cost each month and what you would have left after living expenses.</p>
      </div>
      <div class="two-col">
        <section class="panel" aria-labelledby="hl-in">
          <h2 id="hl-in">Inputs</h2>
          <div class="field">
            <label for="hl-price">Property purchase price</label>
            <div class="input-wrap"><span class="unit">N$</span>
              <input id="hl-price" type="number" min="0" step="1000" inputmode="decimal" placeholder="e.g. 1200000"></div>
          </div>
          <div class="field">
            <label for="hl-income">Gross monthly income</label>
            <div class="input-wrap"><span class="unit">N$</span>
              <input id="hl-income" type="number" min="0" step="100" inputmode="decimal" placeholder="e.g. 45000"></div>
          </div>
          <div class="field">
            <label for="hl-exp">Monthly living expenses</label>
            <div class="input-wrap"><span class="unit">N$</span>
              <input id="hl-exp" type="number" min="0" step="100" inputmode="decimal" placeholder="e.g. 12000"></div>
            <div class="hint">Groceries, insurance, car loans and other non-housing bills.</div>
          </div>
          <div class="fixed-terms">
            <div><small>Interest rate</small><b>11.25% p.a.</b></div>
            <div><small>Loan term</small><b>20 years</b></div>
          </div>
          <button type="button" class="btn" id="hl-calc">Calculate budget</button>
        </section>

        <section class="panel" aria-labelledby="hl-out" aria-live="polite">
          <h2 id="hl-out">Live budget breakdown</h2>
          <div class="result-hero">
            <small>Estimated monthly mortgage payment</small>
            <div class="big" id="hl-payment">N$ 0.00</div>
          </div>
          <div class="rows">
            <div class="row"><span>Gross monthly income</span><span id="hl-r-income">N$ 0.00</span></div>
            <div class="row"><span>Monthly living expenses</span><span id="hl-r-exp">N$ 0.00</span></div>
            <div class="row"><span>Mortgage as % of gross income</span><span id="hl-r-pct">0.0%</span></div>
          </div>
          <div class="callout" id="hl-left">
            <small>Leftover cash (net disposable income)</small>
            <div class="amt" id="hl-net">N$ 0.00</div>
            <p class="msg" id="hl-deficit" hidden>⚠️ Deficit: your monthly costs exceed your income.</p>
          </div>
          <div class="badge idle" id="hl-health">Enter your details to see the affordability check.</div>
          <p class="note">Estimate only. Excludes bond registration, transfer duty, insurance and rate changes.</p>
        </section>
      </div>`;

    const $ = id => root.querySelector("#" + id);
    const fmt = n => "N$ " + n.toLocaleString("en-NA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const num = el => { const v = parseFloat(el.value); return isNaN(v) || v < 0 ? 0 : v; };
    const pay = p => p <= 0 ? 0 : p * (MONTHLY_RATE / (1 - Math.pow(1 + MONTHLY_RATE, -TOTAL_MONTHS)));

    function calculate() {
      const price = num($("hl-price")), income = num($("hl-income")), expenses = num($("hl-exp"));
      const payment = pay(price);
      const net = income - payment - expenses;
      const pct = income > 0 ? (payment / income) * 100 : 0;

      $("hl-payment").textContent = fmt(payment);
      $("hl-r-income").textContent = fmt(income);
      $("hl-r-exp").textContent = fmt(expenses);
      $("hl-r-pct").textContent = pct.toFixed(1) + "%";
      $("hl-net").textContent = (net < 0 ? "-" : "") + fmt(Math.abs(net));
      $("hl-left").classList.toggle("deficit", net < 0);
      $("hl-deficit").hidden = net >= 0;

      const h = $("hl-health");
      if (price <= 0 || income <= 0) {
        h.className = "badge idle";
        h.textContent = "Enter your details to see the affordability check.";
      } else if (payment > income * 0.30) {
        h.className = "badge alert";
        h.textContent = "⚠️ Warning: This mortgage exceeds the Namibian 30% bank affordability threshold.";
      } else {
        h.className = "badge ok";
        h.textContent = "✅ Within the 30% affordability threshold (" + pct.toFixed(1) + "% of gross income).";
      }
    }

    ["hl-price", "hl-income", "hl-exp"].forEach(id => $(id).addEventListener("input", calculate));
    $("hl-calc").addEventListener("click", calculate);
    calculate();
  }
});
