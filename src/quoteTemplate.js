// ─── HTML Template ───────────────────────────────────────────────────────────
// IDs starting with "section-" are used by the sections sidebar to toggle visibility.
// IDs starting with "label-" are used by the labels sidebar to rename text.
// Classes like "offering-*" are used by per-offering-detail toggles.

export const quoteHTML = `
<div class="quote-document">

  <!-- ═══════════════════ HEADER ═══════════════════ -->
  <div id="section-header" class="quote-header">
    <div class="header-left">
      <h1 class="quote-doc-title">Quote for Test54</h1>
      <div class="quote-meta"><strong>ID:</strong> quot_0rxrjYRe6po7Q</div>
      <div class="quote-meta"><strong>Prepared by:</strong> Kevin Titus</div>
    </div>
    <div class="header-right">
      <div class="logo-box">STARK INDUSTRIES&#9650;</div>
    </div>
  </div>

  <!-- ═══════════════════ ADDRESSES + SUMMARY ═══════════════════ -->
  <div class="addr-summary-row">
    <div class="addr-col">
      <div class="addr-label" id="label-from">From</div>
      <div>Stark Industries</div>
      <div>10880 Malibu Point</div>
      <div>Malibu, CA 90265, US</div>
      <div>kevin+si@monetizenow.io</div>
      <div id="field-vat-number-wrap"><span class="custom-field-label">VAT #</span> <span id="field-vat-number">VAT-123456</span></div>
    </div>
    <div class="addr-col">
      <div class="addr-label" id="label-ship-to">Ship To</div>
      <div>test 54</div>
      <div>Test54</div>
      <div>test54@test.com</div>
    </div>
    <div class="addr-col">
      <div class="addr-label" id="label-bill-to">Bill To</div>
      <div>test 54</div>
      <div>Test54</div>
      <div>test54@test.com</div>
    </div>
    <div class="summary-col">
      <div class="grand-total">$3,240.00</div>
      <div class="summary-rows">
        <div class="summary-row"><span class="srow-k">Contract Period</span><span class="srow-v">Apr 2, 2026 - Apr 1, 2029</span></div>
        <div class="summary-row"><span class="srow-k">Contract Length</span><span class="srow-v">36 Months</span></div>
        <div class="summary-row"><span class="srow-k">Quote Expiration</span><span class="srow-v">May 2, 2026</span></div>
        <div class="summary-row" id="section-billing-frequency"><span class="srow-k">Billing Frequency</span><span class="srow-v">Monthly</span></div>
        <div class="summary-row"><span class="srow-k">Payment Terms</span><span class="srow-v">Net 30</span></div>
      </div>
    </div>
  </div>

  <!-- ═══════════════════ LINE ITEMS ═══════════════════ -->
  <div id="section-line-items">
    <table class="main-table">
      <thead>
        <tr>
          <th class="th-l" id="label-offering">Offering</th>
          <th class="col-date" id="label-date">Date</th>
          <th class="col-quantity" id="label-quantity">Quantity</th>
          <th class="col-discount" id="label-discount">Discount</th>
          <th class="offering-price-col col-price-unit" id="label-price-per-unit">Price Per Unit</th>
          <th class="th-r col-amount" id="label-amount">Amount</th>
        </tr>
      </thead>
      <tbody>
        <!-- Group 1 -->
        <tr class="group-hdr"><td colspan="6">Test Imp — 1 year</td></tr>
        <tr class="item-row">
          <td class="td-l">
            <span class="offering-rate-name"><strong>Product D</strong></span>
            <span class="offering-prod-desc item-type"> (Subscription)</span>
          </td>
          <td class="col-date">Apr 2, 2026 – Apr 1, 2029<br>36 Months</td>
          <td class="col-quantity">1</td>
          <td class="col-discount">10%</td>
          <td class="offering-price-col col-price-unit"><span class="strike">$1,200.00/yr</span><br>$1,080.00/yr</td>
          <td class="td-r col-amount"><span class="strike">$3,600.00</span><br>$3,240.00</td>
        </tr>

        <!-- Group 2 -->
        <tr class="group-hdr"><td colspan="6">Usage Monthly — Monthly</td></tr>
        <tr class="item-row">
          <td class="td-l">
            <span class="offering-rate-name"><strong>AI Queries</strong></span>
            <span class="offering-prod-desc item-type"> (Usage)</span><br>
            <span class="offering-rate-desc item-sub">AI Queries</span>
          </td>
          <td class="col-date">Apr 2, 2026 – Apr 1, 2029<br>36 Months</td>
          <td class="col-quantity"></td>
          <td class="col-discount"></td>
          <td class="offering-price-col col-price-unit">$2.00/unit</td>
          <td class="td-r col-amount"></td>
        </tr>
        <tr class="item-row">
          <td class="td-l">
            <span class="offering-rate-name"><strong>SMS Messages</strong></span>
            <span class="offering-prod-desc item-type"> (Usage)</span>
          </td>
          <td class="col-date"></td>
          <td class="col-quantity"></td>
          <td class="col-discount"></td>
          <td class="offering-price-col col-price-unit">$1.00/unit</td>
          <td class="td-r col-amount"></td>
        </tr>
      </tbody>
      <tfoot>
        <tr id="subtotal-single" class="subtotal-row">
          <td colspan="5" class="text-r"><span id="label-subtotal">Subtotal</span></td>
          <td class="text-r">$3,600.00 *</td>
        </tr>
        <tr id="subtotal-recurring" class="subtotal-row" style="display:none">
          <td colspan="5" class="text-r">Subtotal Recurring</td>
          <td class="text-r">$3,600.00 *</td>
        </tr>
        <tr id="subtotal-nonrecurring" class="subtotal-row" style="display:none">
          <td colspan="5" class="text-r">Subtotal Non-Recurring</td>
          <td class="text-r">$0.00</td>
        </tr>
        <tr>
          <td colspan="5" class="text-r"><span id="label-discount-line">Discount</span></td>
          <td class="text-r">($360.00)</td>
        </tr>
        <tr class="total-row">
          <td colspan="5" class="text-r"><strong><span id="label-total">Total</span></strong></td>
          <td class="text-r"><strong>$3,240.00 *</strong></td>
        </tr>
        <tr><td colspan="6" class="footnote">*Amount can increase due to usage products.</td></tr>
      </tfoot>
    </table>
  </div>

  <!-- ═══════════════════ BILLING SCHEDULE ═══════════════════ -->
  <div id="section-billing-schedule">
    <div class="section-banner">BILLING</div>
    <div class="section-subhdr">BILLING SCHEDULE</div>
    <table class="sched-table">
      <tbody>
        <tr><td>Apr 2, 2026</td><td class="text-r">$1,080.00 *</td></tr>
        <tr><td>May 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jun 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jul 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Aug 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Sep 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Oct 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Nov 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Dec 2, 2026</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jan 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Feb 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Mar 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Apr 2, 2027</td><td class="text-r">$1,080.00 *</td></tr>
        <tr><td>May 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jun 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jul 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Aug 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Sep 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Oct 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Nov 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Dec 2, 2027</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jan 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Feb 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Mar 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Apr 2, 2028</td><td class="text-r">$1,080.00 *</td></tr>
        <tr><td>May 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jun 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jul 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Aug 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Sep 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Oct 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Nov 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Dec 2, 2028</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Jan 2, 2029</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Feb 2, 2029</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Mar 2, 2029</td><td class="text-r">$0.00 *</td></tr>
        <tr><td>Apr 2, 2029</td><td class="text-r">$0.00 *</td></tr>
      </tbody>
      <tfoot>
        <tr class="sched-total"><td><strong>Total</strong></td><td class="text-r"><strong>$3,240.00 *</strong></td></tr>
        <tr><td colspan="2" class="sched-note">The billing schedule reflects standard charges only. Any applicable credits will be applied at the time of invoicing.</td></tr>
      </tfoot>
    </table>
  </div>

  <!-- ═══════════════════ PRICES ═══════════════════ -->
  <div id="section-prices">
    <div class="section-banner">PRICES</div>
    <div class="section-pad">
      <div class="price-group-hdr">
        <strong>Usage Monthly - Monthly</strong>
        <span class="price-period">Apr 2, 2026 - Apr 1, 2029</span>
      </div>
      <div class="price-item-name"><em>AI Queries (Usage)</em></div>
      <table class="tier-table"><tr><td>0 - ∞</td><td class="text-r">$2.00/unit</td></tr></table>
      <div class="price-item-name"><em>SMS Messages (Usage)</em></div>
      <table class="tier-table"><tr><td>0 - ∞</td><td class="text-r">$1.00/unit</td></tr></table>
    </div>
  </div>

  <!-- ═══════════════════ DISCOUNTS ═══════════════════ -->
  <div id="section-discounts">
    <div class="section-banner">DISCOUNTS</div>
    <table class="disc-table">
      <tbody>
        <tr>
          <td><strong>Product D discount</strong> - Discount for Test54</td>
          <td class="text-r">10.00% ($360.00)</td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="disc-total">
          <td><strong>Total Discount</strong></td>
          <td class="text-r"><strong>($360.00) *</strong></td>
        </tr>
      </tfoot>
    </table>
  </div>

  <!-- ═══════════════════ TERMS ═══════════════════ -->
  <div id="section-terms">
    <div class="section-banner">TERMS AND CONDITIONS</div>
    <div class="section-pad"><p>Default terms and conditions</p></div>
  </div>

  <!-- ═══════════════════ SIGNATURE ═══════════════════ -->
  <div id="section-signature" class="sig-section">
    <h2 class="sig-title">Signature Page</h2>
    <div class="sig-row">
      <div class="sig-party">
        <div class="sig-party-name">Test54</div>
        <div class="sig-field"><span class="sig-lbl">Signature:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Date:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Name:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Job Title:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Email:</span><span class="sig-line"></span></div>
      </div>
      <div class="sig-party">
        <div class="sig-party-name">Stark Industries</div>
        <div class="sig-field"><span class="sig-lbl">Signature:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Date:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Name:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Job Title:</span><span class="sig-line"></span></div>
        <div class="sig-field"><span class="sig-lbl">Email:</span><span class="sig-line"></span></div>
      </div>
    </div>
  </div>

</div>
`

// ─── Canvas CSS (injected into the GrapeJS iframe) ───────────────────────────
export const quoteCSS = `
*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  padding: 32px 24px;
  background: #f1f5f9;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 13px;
  color: #111827;
}

.quote-document {
  max-width: 860px;
  margin: 0 auto;
  background: #fff;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 20px rgba(0,0,0,.14);
}

/* HEADER */
.quote-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 32px 40px 20px;
}

.quote-doc-title {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 6px;
  color: #111827;
}

.quote-meta { font-size: 11px; color: #6b7280; margin-bottom: 2px; }

.logo-box {
  font-size: 17px;
  font-weight: 900;
  color: #1e3a8a;
  letter-spacing: 2.5px;
  border: 3px solid #1e3a8a;
  padding: 8px 22px 8px 16px;
}

/* ADDRESSES + SUMMARY */
.addr-summary-row {
  display: flex;
  gap: 20px;
  padding: 0 40px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.addr-col { flex: 1; font-size: 12px; line-height: 1.7; color: #374151; }

.addr-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .6px;
  color: #9ca3af;
  margin-bottom: 4px;
}

.summary-col { flex: 1.5; }

.grand-total {
  font-size: 34px;
  font-weight: 700;
  color: #111827;
  line-height: 1;
  margin-bottom: 10px;
}

.summary-rows { font-size: 12px; }

.summary-row { display: flex; gap: 8px; margin-bottom: 2px; }

.srow-k { font-weight: 600; color: #374151; white-space: nowrap; min-width: 120px; }
.srow-v { color: #374151; }

/* MAIN TABLE */
.main-table { width: 100%; border-collapse: collapse; font-size: 12px; }

.main-table thead th {
  padding: 10px 12px;
  font-size: 11.5px;
  font-weight: 600;
  color: #374151;
  border-top: 1px solid #e5e7eb;
  border-bottom: 2px solid #e5e7eb;
  text-align: left;
}

.main-table th.th-l { padding-left: 40px; }
.main-table th.th-r { text-align: right; padding-right: 40px; }

.group-hdr td {
  padding: 12px 12px 4px 40px;
  font-weight: 700;
  font-size: 12.5px;
  border-top: 1px solid #e5e7eb;
  color: #111827;
}

.item-row td { padding: 6px 12px; vertical-align: top; color: #374151; }
.item-row td.td-l { padding-left: 40px; }
.item-row td.td-r { text-align: right; padding-right: 40px; }

.item-type { color: #6b7280; }
.item-sub { font-size: 11px; color: #6b7280; }
.strike { text-decoration: line-through; color: #9ca3af; }

/* TFOOT */
.main-table tfoot td { padding: 5px 12px; font-size: 12px; }
.main-table tfoot .text-r { text-align: right; padding-right: 40px; }

.subtotal-row td { padding-top: 12px; border-top: 1px solid #e5e7eb; }

.total-row td {
  font-size: 13.5px;
  border-top: 2px solid #111827;
  border-bottom: 2px solid #111827;
  padding-top: 8px;
  padding-bottom: 8px;
}

.footnote {
  font-size: 11px;
  color: #6b7280;
  padding-left: 40px !important;
  padding-bottom: 16px !important;
}

/* SECTION BANNERS */
.section-banner {
  background: #f3f4f6;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #374151;
  padding: 10px;
}

.section-subhdr {
  padding: 8px 40px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #374151;
}

.section-pad { padding: 16px 40px; }

/* BILLING SCHEDULE */
.sched-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.sched-table tbody td { padding: 4px 40px; border-bottom: 1px solid #f3f4f6; color: #374151; }
.sched-total td { padding: 8px 40px; border-top: 2px solid #111827; font-size: 13px; }
.sched-note { font-size: 11px; color: #6b7280; padding: 8px 40px !important; line-height: 1.5; }

/* PRICES */
.price-group-hdr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 12px;
}

.price-period { color: #6b7280; font-size: 11px; }
.price-item-name { font-size: 12px; color: #2563eb; margin: 8px 0 4px; }

.tier-table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 8px; }
.tier-table td { padding: 3px 0; border-top: 1px solid #f3f4f6; color: #374151; }

/* DISCOUNTS */
.disc-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.disc-table td { padding: 8px 40px; border-bottom: 1px solid #f3f4f6; color: #374151; }
.disc-total td { padding: 8px 40px; border-top: 2px solid #111827; font-size: 13px; }

/* SIGNATURE */
.sig-section { padding: 32px 40px 48px; }
.sig-title { font-size: 16px; font-weight: 700; margin-bottom: 32px; }
.sig-row { display: flex; gap: 80px; }
.sig-party { flex: 1; }
.sig-party-name { font-size: 13px; font-weight: 700; color: #1e3a8a; margin-bottom: 24px; }
.sig-field { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; }
.sig-lbl { font-size: 12px; color: #374151; min-width: 68px; flex-shrink: 0; }
.sig-line { flex: 1; border-bottom: 1px solid #374151; }

/* UTILITY */
.text-r { text-align: right; }

/* CUSTOM FIELDS */
.custom-field-label { font-weight: 600; color: #6b7280; }
`
