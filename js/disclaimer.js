/* ==========================================================================
   DISCLAIMER.JS  -  General legal disclaimer for the WHOLE site.
   It is written to cover every tool, present and future, so you never need
   to edit it when you add a new project.
   BEFORE PUBLISHING: replace the [BRACKETED] details in section 12 with your
   own, and have a Namibian lawyer review the wording.
   ========================================================================== */
Dune.register({
  id: "disclaimer",
  scope: "dc",
  system: true,                          // true = menu + footer link only, no home card
  title: "Disclaimer",
  tag: "Legal",
  desc: "Important legal notice that applies to everything on this site.",

  mount(root) {
    root.innerHTML = `
      <a class="back" href="#/">← Back to dashboard</a>
      <div class="tool-head">
        <h1>Disclaimer &amp; terms of use</h1>
        <p class="updated">Last updated: October 2026</p>
      </div>

      <div class="doc">
        <div class="alert-box" role="note">
          <p>Everything on Dune Deck, including every calculator, tool, figure and piece of information, is for general information and rough ESTIMATES only. It is not accurate, not final, and not advice.</p>
          <p>Do not make any financial, legal, tax, business or purchasing decision based on anything on this site. Always contact the correct official body or a qualified professional (see section 5) to get correct, current information.</p>
        </div>

        <section>
          <h2>1. This notice covers the whole site</h2>
          <p>This disclaimer applies to every page, calculator, tool, project and piece of content on this site, including any that are added later, whether or not they are named here. Where a tool shows its own short note, that note adds to this notice and does not replace it.</p>
        </section>

        <section>
          <h2>2. Estimates only, not final figures</h2>
          <p>Every result shown on this site is a simplified estimate. Results may be higher or lower than the real amounts, and may be completely wrong for your situation. Nothing here is a quote, an offer, an approval, an assessment, an invoice, a valuation or a binding calculation of any kind.</p>
        </section>

        <section>
          <h2>3. Not professional advice</h2>
          <p>This site does not provide financial, banking, credit, legal, tax, customs, accounting, investment, property, business or any other professional advice. Using it does not create an advisor–client, attorney–client or any other professional relationship between you and the owner of this site.</p>
        </section>

        <section>
          <h2>4. Why the results may be wrong</h2>
          <p>The tools on this site use simplified assumptions, fixed rates and built-in formulas. Among other things:</p>
          <ul>
            <li>Rates, taxes, duties, levies, fees and interest can change at any time, and this site may not be updated when they do.</li>
            <li>The tools may be outdated, incomplete, or built on assumptions that do not match the rules that banks, authorities or other organisations actually apply.</li>
            <li>The tools leave out costs, conditions, exemptions, exceptions and personal circumstances that can change the real result a great deal.</li>
            <li>Results depend on the information you enter, which may be wrong, incomplete or not accepted by the organisation that makes the final decision.</li>
            <li>A tool saying a result is "within" a limit, "affordable", "low" or "acceptable" does not mean any bank, authority or other organisation will agree.</li>
            <li>The tools may contain mistakes, including errors in calculation or in how the rules were understood.</li>
          </ul>
          <p>The final amount, decision or outcome is decided only by the relevant bank, authority or organisation, and can differ greatly from what you see here.</p>
        </section>

        <section>
          <h2>5. Who to contact for correct information</h2>
          <p>Before you act on anything you see here, confirm the facts with the right party:</p>
          <div class="contacts rows">
            <div class="row"><span>Customs, import duty and VAT</span><span>Namibia Revenue Agency (NamRA), or a licensed customs clearing agent</span></div>
            <div class="row"><span>Loans, interest rates and approval</span><span>Your bank or a registered financial institution</span></div>
            <div class="row"><span>Property, transfer and bond costs</span><span>A conveyancer or attorney</span></div>
            <div class="row"><span>Tax, accounting and financial planning</span><span>A registered tax practitioner, accountant or licensed financial advisor</span></div>
            <div class="row"><span>Legal questions</span><span>A qualified Namibian legal practitioner</span></div>
            <div class="row"><span>Anything else</span><span>The government body, company or qualified professional responsible for that subject</span></div>
          </div>
        </section>

        <section>
          <h2>6. No guarantee</h2>
          <p>The site and everything on it is provided "as is" and "as available", without any promise or warranty, whether express or implied. This includes any promise that the site or its results are accurate, complete, current, reliable, error free, always available or suitable for any purpose.</p>
        </section>

        <section>
          <h2>7. Limitation of liability</h2>
          <p>To the fullest extent allowed by Namibian law, the owner, creators and contributors of this site are not responsible or liable for any loss, damage, cost or expense of any kind, whether direct, indirect, incidental, consequential or special. This includes loss of money, profit, business or opportunity, penalties, fines, extra duties or taxes, rejected applications, or poor financial or purchasing decisions, that comes from using this site, relying on its results, or being unable to use it. You use the site and its results entirely at your own risk.</p>
          <p>Nothing in this notice limits any liability that cannot lawfully be limited.</p>
        </section>

        <section>
          <h2>8. Your responsibility</h2>
          <p>By using this site you accept that you are responsible for checking every figure, for the information you enter, and for your own decisions. You agree not to rely on this site as the basis for any financial, legal, tax, business or purchasing decision.</p>
        </section>

        <section>
          <h2>9. Privacy</h2>
          <p>The tools work inside your own browser. The figures you type in are not sent to a server or saved by this site. If you host or change the site later, any new data collection should be added to this section.</p>
        </section>

        <section>
          <h2>10. Independence, links and third parties</h2>
          <p>This site is independent. It is not connected to, endorsed by, or acting for NamRA, any bank, any government body or any other organisation named or linked on it. Names and links are used only to point you to the right place. This site is not responsible for the content of any other website.</p>
        </section>

        <section>
          <h2>11. Changes, and governing law</h2>
          <p>This notice, the tools and all other content may be changed, corrected or removed at any time without warning. Check this page again each time you use the site. This notice is governed by the laws of the Republic of Namibia. If any part of it is found to be invalid or unenforceable, the rest stays in force.</p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>Questions about this site: [YOUR NAME OR BUSINESS NAME], [YOUR EMAIL ADDRESS].</p>
        </section>
      </div>`;
  }
});