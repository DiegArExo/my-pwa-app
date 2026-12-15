/* ==========================================================================
   IMPORT-TAX.JS  -  Namibia Import Tax Calculator (Namrar)
   Registers itself with the dashboard.
   Formulas calibrated against a real customs receipt:
   invoice N$124,893 / 2494cc / petrol  ->  N$48,173.97
   ========================================================================== */
Dune.register({
  id: "import-tax",                      // used in the URL: #/import-tax
  scope: "it",                           // CSS scope class (see css/import-tax.css)
  title: "Namrar Tax Calculation",       // menu text
  tag: "Tax",
  desc: "Estimate vehicle import duty, VAT and environmental levy from invoice value, engine size and fuel type.",

  mount(root) {
    root.innerHTML = `
      <a class="back" href="#/">← All projects</a>
      <div class="tool-head">
        <h1>Namibia Import Tax Calculator</h1>
        <p>Estimate vehicle import taxes using the calculator's configured rates.</p>
      </div>
      <div class="two-col">
        <form class="panel" id="it-form" novalidate>
          <h2>Vehicle details</h2>
          <div class="field">
            <label for="it-value">Invoice total / customs value</label>
            <div class="input-wrap"><span class="unit">N$</span>
              <input id="it-value" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="e.g. 100000" required></div>
            <div class="hint">Enter the vehicle's invoice value in Namibian dollars.</div>
          </div>
          <div class="field">
            <label for="it-cc">Engine capacity</label>
            <div class="input-wrap">
              <input id="it-cc" type="number" min="1" step="1" inputmode="numeric" placeholder="e.g. 2000" required>
              <span class="unit after">cc</span></div>
          </div>
          <div class="field">
            <label for="it-fuel">Fuel type</label>
            <div class="input-wrap">
              <select id="it-fuel"><option value="P">Petrol</option><option value="D">Diesel</option></select></div>
          </div>
          <button type="submit" class="btn">Calculate import tax</button>
          <p class="note" id="it-error" hidden style="color:var(--bad);font-weight:700"></p>
        </form>

        <section class="panel" aria-live="polite">
          <h2>Tax breakdown</h2>
          <div class="result-hero">
            <small>Total estimated tax due</small>
            <div class="big" id="it-total">N$ 0.00</div>
          </div>
          <div class="rows">
            <div class="row"><span>Customs duty (25% of customs value)</span><span id="it-duty">N$ 0.00</span></div>
            <div class="row"><span>Import VAT (15% on customs value + 10%)</span><span id="it-vat">N$ 0.00</span></div>
            <div class="row"><span>CO2 environmental levy</span><span id="it-levy">N$ 0.00</span></div>
            <div class="row"><span>Ad valorem estimate</span><span id="it-adv">N$ 0.00</span></div>
          </div>
          <p class="note warn"><strong>Important:</strong> This is an estimate calibrated against a real customs
            receipt. The customs value factor and ad valorem rate are fitted values, so results may differ slightly
            from the official assessment. Actual Namibian vehicle import taxes and levies may differ. Confirm customs
            duties, VAT, environmental levies and any other charges with the relevant Namibian authorities before
            importing a vehicle.</p>
        </section>
      </div>`;

    const $ = id => root.querySelector("#" + id);
    const fmt = n => "N$ " + n.toLocaleString("en-NA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // ---- Calibration constants (fitted to one real receipt) ----
    const CV_FACTOR = 0.7521453;  // customs value as a share of the invoice value
    const ADV_RATE  = 0.04473;    // ad valorem rate on customs value (estimate)

    $("it-form").addEventListener("submit", e => {
      e.preventDefault();
      const value = Number($("it-value").value);
      const cc = Number($("it-cc").value);
      const fuel = $("it-fuel").value;
      const err = $("it-error");

      if (!Number.isFinite(value) || !Number.isFinite(cc) || value <= 0 || cc <= 0 || !Number.isInteger(cc)) {
        err.textContent = "Enter a customs value above 0 and a whole-number engine size in cc.";
        err.hidden = false;
        return;
      }
      err.hidden = true;

      const cv    = value * CV_FACTOR;                      // customs value
      const duty  = cv * 0.25;                              // ICD: customs duty 25%
      const vat   = cv * 1.10 * 0.15;                       // VAT 15% on customs value + 10% uplift
      const levy  = (cc * 0.05) * (fuel === "D" ? 45 : 40); // ENV: environmental levy
      const adv   = cv * ADV_RATE;                          // ADV: ad valorem estimate
      const total = duty + vat + levy + adv;

      $("it-duty").textContent = fmt(duty);
      $("it-vat").textContent = fmt(vat);
      $("it-levy").textContent = fmt(levy) + " (" + (fuel === "D" ? "Diesel" : "Petrol") + ")";
      $("it-adv").textContent = fmt(adv);
      $("it-total").textContent = fmt(total);
    });
  }
});