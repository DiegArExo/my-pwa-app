/* ==========================================================================
   BUDGET.JS  -  Monthly Budget Calculator
   Enter your salary, add your expenses, see what is left.
   Registers itself with the dashboard.
   ========================================================================== */
Dune.register({
  id: "budget",                          // used in the URL: #/budget
  scope: "bd",                           // CSS scope class (see css/budget.css)
  title: "Budget Calculator",            // menu text
  tag: "Finance",
  desc: "Add your salary and your monthly expenses to see how much money is left over.",

  mount(root) {
    root.innerHTML = `
      <a class="back" href="#/">← All projects</a>
      <div class="tool-head">
        <h1>Monthly Budget Calculator</h1>
        <p>Enter your salary, list your expenses, and see what is left at the end of the month.</p>
      </div>
      <div class="two-col">
        <section class="panel" aria-labelledby="bd-in">
          <h2 id="bd-in">Income &amp; expenses</h2>
          <div class="field">
            <label for="bd-salary">Monthly salary (take-home)</label>
            <div class="input-wrap"><span class="unit">N$</span>
              <input id="bd-salary" type="number" min="0" step="100" inputmode="decimal" placeholder="e.g. 20000"></div>
          </div>

          <div class="field">
            <label>Expenses</label>
            <div class="exp-list" id="bd-list"></div>
            <button type="button" class="add-btn" id="bd-add">+ Add expense</button>
          </div>

          <button type="button" class="btn" id="bd-calc">Calculate what is left</button>
        </section>

        <section class="panel" aria-labelledby="bd-out" aria-live="polite">
          <h2 id="bd-out">Your month</h2>
          <div class="result-hero">
            <small>Money left after expenses</small>
            <div class="big" id="bd-left">N$ 0.00</div>
          </div>
          <div class="rows">
            <div class="row"><span>Monthly salary</span><span id="bd-r-income">N$ 0.00</span></div>
            <div class="row"><span>Total expenses</span><span id="bd-r-exp">N$ 0.00</span></div>
            <div class="row"><span>Number of expenses</span><span id="bd-r-count">0</span></div>
            <div class="row"><span>Salary spent</span><span id="bd-r-pct">0.0%</span></div>
          </div>
          <div class="bar" aria-hidden="true"><div class="bar-fill" id="bd-bar"></div></div>
          <div class="badge idle" id="bd-health">Enter your salary to see your budget check.</div>
          <button type="button" class="btn alt" id="bd-pdf">⬇ Download PDF</button>
          <p class="note" id="bd-pdf-msg" hidden></p>
        </section>
      </div>`;

    const $ = id => root.querySelector("#" + id);
    const fmt = n => "N$ " + n.toLocaleString("en-NA", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const num = el => { const v = parseFloat(el.value); return isNaN(v) || v < 0 ? 0 : v; };
    const list = $("bd-list");

    function addRow(name, amount) {
      const row = document.createElement("div");
      row.className = "exp-row";
      row.innerHTML = `
        <input class="exp-name" type="text" placeholder="Expense name" aria-label="Expense name">
        <div class="input-wrap"><span class="unit">N$</span>
          <input class="exp-amt" type="number" min="0" step="10" inputmode="decimal" placeholder="0" aria-label="Amount"></div>
        <button type="button" class="rm" aria-label="Remove expense">✕</button>`;
      row.querySelector(".exp-name").value = name || "";
      row.querySelector(".exp-amt").value = amount || "";
      row.querySelector(".exp-amt").addEventListener("input", calculate);
      row.querySelector(".rm").addEventListener("click", () => { row.remove(); calculate(); });
      list.appendChild(row);
    }

    function calculate() {
      const income = num($("bd-salary"));
      const amounts = [...list.querySelectorAll(".exp-amt")].map(num);
      const total = amounts.reduce((a, b) => a + b, 0);
      const count = amounts.filter(a => a > 0).length;
      const left = income - total;
      const pct = income > 0 ? (total / income) * 100 : 0;

      $("bd-left").textContent = (left < 0 ? "-" : "") + fmt(Math.abs(left));
      $("bd-r-income").textContent = fmt(income);
      $("bd-r-exp").textContent = fmt(total);
      $("bd-r-count").textContent = count;
      $("bd-r-pct").textContent = pct.toFixed(1) + "%";
      $("bd-bar").style.width = Math.min(pct, 100) + "%";
      $("bd-bar").classList.toggle("over", pct > 100);

      const h = $("bd-health");
      if (income <= 0) {
        h.className = "badge idle";
        h.textContent = "Enter your salary to see your budget check.";
      } else if (left < 0) {
        h.className = "badge alert";
        h.textContent = "⚠️ Deficit: your expenses are " + fmt(-left) + " more than your salary.";
      } else if (pct > 90) {
        h.className = "badge alert";
        h.textContent = "⚠️ Tight: you spend " + pct.toFixed(1) + "% of your salary, with very little left.";
      } else {
        h.className = "badge ok";
        h.textContent = "✅ You keep " + fmt(left) + " (" + (100 - pct).toFixed(1) + "% of your salary).";
      }
    }

    /* ---- PDF export (jsPDF is loaded from cdnjs only when first needed) ---- */
    const JSPDF_URL = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    function loadJsPdf() {
      return new Promise((resolve, reject) => {
        if (window.jspdf) return resolve(window.jspdf);
        const s = document.createElement("script");
        s.src = JSPDF_URL;
        s.onload = () => window.jspdf ? resolve(window.jspdf) : reject(new Error("jsPDF missing"));
        s.onerror = () => reject(new Error("Could not load the PDF library"));
        document.head.appendChild(s);
      });
    }
    const pdfFmt = n => fmt(n).replace(/[\u00a0\u202f]/g, " ");

    async function downloadPdf() {
      const msg = $("bd-pdf-msg"), btn = $("bd-pdf");
      msg.hidden = true;
      btn.disabled = true; btn.textContent = "Preparing PDF…";
      try {
        const { jsPDF } = await loadJsPdf();
        const income = num($("bd-salary"));
        const items = [...list.querySelectorAll(".exp-row")].map(r => ({
          name: r.querySelector(".exp-name").value.trim() || "Unnamed expense",
          amt: num(r.querySelector(".exp-amt"))
        })).filter(i => i.amt > 0);
        const total = items.reduce((a, i) => a + i.amt, 0);
        const left = income - total;
        const pct = income > 0 ? (total / income) * 100 : 0;

        const doc = new jsPDF({ unit: "mm", format: "a4" });
        const L = 18, R = 192;
        let y = 22;
        const need = h => { if (y + h > 280) { doc.addPage(); y = 22; } };
        const rule = () => { doc.setDrawColor(214, 221, 227); doc.line(L, y, R, y); y += 6; };
        const rowOut = (label, value, bold) => {
          need(8);
          doc.setFont("helvetica", bold ? "bold" : "normal").setFontSize(11).setTextColor(20, 33, 43);
          doc.text(String(label), L, y);
          doc.text(String(value), R, y, { align: "right" });
          y += 7;
        };

        doc.setFont("helvetica", "bold").setFontSize(20).setTextColor(20, 33, 43);
        doc.text("Monthly Budget Summary", L, y); y += 8;
        doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(91, 107, 120);
        doc.text("Dune Deck  |  Generated " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), L, y);
        y += 10; rule();

        doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(91, 107, 120);
        doc.text("MONEY LEFT AFTER EXPENSES", L, y); y += 8;
        doc.setFont("helvetica", "bold").setFontSize(22);
        left < 0 ? doc.setTextColor(217, 45, 32) : doc.setTextColor(18, 161, 80);
        doc.text((left < 0 ? "-" : "") + pdfFmt(Math.abs(left)), L, y); y += 10; rule();

        rowOut("Monthly salary", pdfFmt(income));
        rowOut("Total expenses", pdfFmt(total));
        rowOut("Salary spent", pct.toFixed(1) + "%");
        y += 2; rule();

        doc.setFont("helvetica", "bold").setFontSize(13).setTextColor(20, 33, 43);
        doc.text("Expenses", L, y); y += 8;
        if (!items.length) rowOut("No expenses entered", "");
        items.forEach(i => rowOut(i.name, pdfFmt(i.amt)));
        y += 1; rule();
        rowOut("Total expenses", pdfFmt(total), true);

        y += 8; need(20);
        doc.setFont("helvetica", "normal").setFontSize(8.5).setTextColor(91, 107, 120);
        doc.text(doc.splitTextToSize("This summary is based only on the figures you entered and is for general information. It is not financial advice.", R - L), L, y);

        doc.save("budget-" + new Date().toISOString().slice(0, 10) + ".pdf");
      } catch (e) {
        msg.textContent = "Could not create the PDF. Check your internet connection and try again.";
        msg.hidden = false;
      } finally {
        btn.disabled = false; btn.textContent = "⬇ Download PDF";
      }
    }
    $("bd-pdf").addEventListener("click", downloadPdf);

    ["Rent", "Groceries", "Transport", "Electricity & water"].forEach(n => addRow(n, ""));
    $("bd-add").addEventListener("click", () => {
      addRow("", "");
      list.lastElementChild.querySelector(".exp-name").focus();
    });
    $("bd-salary").addEventListener("input", calculate);
    $("bd-calc").addEventListener("click", calculate);
    calculate();
  }
});
