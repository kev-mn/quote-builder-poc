// ─── Helpers ─────────────────────────────────────────────────────────────────

function esc(str) {
  if (str == null) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function fmt(amount) {
  if (amount == null) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 2,
  }).format(amount)
}

function fmtDate(str) {
  if (!str) return ''
  const [y, m, d] = str.split('-').map(Number)
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[m - 1]} ${d}, ${y}`
}

function netTermsLabel(t) {
  const m = (t || '').match(/NET_?(\d+)/)
  return m ? `Net ${m[1]}` : esc(t || '')
}

const FREQ_LABEL  = { MONTHLY: 'Monthly', ANNUALLY: 'Annually', QUARTERLY: 'Quarterly', SEMI_ANNUALLY: 'Semi-Annually' }
const FREQ_SUFFIX = { MONTHLY: '/mo', ANNUALLY: '/yr', QUARTERLY: '/qtr', SEMI_ANNUALLY: '/6mo' }
const TYPE_LABEL  = { ADVANCE: 'Subscription', USAGE: 'Usage', ARREARS: 'Arrears', MILESTONE: 'Milestone' }

// Generate dateKey strings for `count` consecutive months starting at startDate,
// anchored to the same day-of-month as startDate.
function monthKeys(startDate, count) {
  const [sy, sm, sd] = startDate.split('-').map(Number)
  return Array.from({ length: count }, (_, i) => {
    const totalM = (sm - 1) + i
    const y  = sy + Math.floor(totalM / 12)
    const mo = (totalM % 12) + 1
    return `${y}-${String(mo).padStart(2, '0')}-${String(sd).padStart(2, '0')}`
  })
}

// Billing anchor dateKeys: periods anchors spaced freqMonths apart from startDate.
function billingAnchors(startDate, periods, freqMonths) {
  return monthKeys(startDate, (periods - 1) * freqMonths + 1)
    .filter((_, i) => i % freqMonths === 0)
}

// Build a map of dateKey → billing amount across all advance offerings.
function buildScheduleMap(offerings, startDate) {
  const map = {}
  for (const off of offerings) {
    if (!off.amount || off.amount === 0) continue
    const periods    = off.duration?.periods || 1
    const freqMonths = off.billingFrequencyInMonths || 1
    const perPeriod  = off.amount / periods
    for (const key of billingAnchors(off.startDate || startDate, periods, freqMonths)) {
      map[key] = (map[key] || 0) + perPeriod
    }
  }
  return map
}

function hasUsageItems(offerings) {
  return (offerings || []).some(o => o.items?.some(i => i.productType === 'USAGE'))
}

// ─── Section generators ───────────────────────────────────────────────────────

function headerSection(d) {
  const logoText = esc((d.fromCompany?.name || '').toUpperCase())
  return `
  <div id="section-header" class="quote-header">
    <div class="header-left">
      <h1 class="quote-doc-title">${esc(d.description)}</h1>
      <div class="quote-meta"><strong>ID:</strong> ${esc(d.id)}</div>
      <div class="quote-meta"><strong>Prepared by:</strong> ${esc(d.ownerName)}</div>
    </div>
    <div class="header-right">
      <div class="logo-box">${logoText}&#9650;</div>
    </div>
  </div>`
}

function addrSummaryRow(d) {
  const fc   = d.fromCompany || {}
  const addr = fc.address    || {}

  const addrLines = [addr.line1, addr.line2].filter(Boolean).map(esc)
  const cityLine  = [addr.city, [addr.state, addr.postalCode].filter(Boolean).join(' '), addr.country]
    .filter(Boolean).map(esc).join(', ')

  const primary = d.contacts?.primary || {}
  const billing = d.contacts?.billing || {}

  const freqs = [...new Set((d.quoteOfferings || []).map(o => o.billingFrequency))]
    .map(f => FREQ_LABEL[f] || esc(f)).join(', ')

  return `
  <div class="addr-summary-row">
    <div class="addr-col">
      <div class="addr-label" id="label-from">From</div>
      ${fc.name     ? `<div>${esc(fc.name)}</div>` : ''}
      ${addrLines.map(l => `<div>${l}</div>`).join('')}
      ${cityLine    ? `<div>${cityLine}</div>` : ''}
      ${fc.email    ? `<div>${esc(fc.email)}</div>` : ''}
      <div id="field-vat-number-wrap"><span class="custom-field-label">VAT #</span> <span id="field-vat-number"></span></div>
    </div>
    <div class="addr-col">
      <div class="addr-label" id="label-ship-to">Ship To</div>
      ${primary.fullName ? `<div>${esc(primary.fullName)}</div>` : ''}
      ${d.accountName   ? `<div>${esc(d.accountName)}</div>`    : ''}
      ${primary.email   ? `<div>${esc(primary.email)}</div>`    : ''}
    </div>
    <div class="addr-col">
      <div class="addr-label" id="label-bill-to">Bill To</div>
      ${billing.fullName ? `<div>${esc(billing.fullName)}</div>` : ''}
      ${d.accountName    ? `<div>${esc(d.accountName)}</div>`    : ''}
      ${billing.email    ? `<div>${esc(billing.email)}</div>`    : ''}
    </div>
    <div class="summary-col">
      <div class="grand-total">${fmt(d.amount ?? d.contractAmount ?? 0)}</div>
      <div class="summary-rows">
        ${d.contractStartDate && d.contractEndDate ? `
        <div class="summary-row">
          <span class="srow-k">Contract Period</span>
          <span class="srow-v">${fmtDate(d.contractStartDate)} - ${fmtDate(d.contractEndDate)}</span>
        </div>` : ''}
        ${d.contractLength ? `
        <div class="summary-row">
          <span class="srow-k">Contract Length</span>
          <span class="srow-v">${d.contractLength} Months</span>
        </div>` : ''}
        ${d.expirationDate ? `
        <div class="summary-row">
          <span class="srow-k">Quote Expiration</span>
          <span class="srow-v">${fmtDate(d.expirationDate)}</span>
        </div>` : ''}
        <div class="summary-row" id="section-billing-frequency">
          <span class="srow-k">Billing Frequency</span>
          <span class="srow-v">${freqs}</span>
        </div>
        ${d.netTerms ? `
        <div class="summary-row">
          <span class="srow-k">Payment Terms</span>
          <span class="srow-v">${netTermsLabel(d.netTerms)}</span>
        </div>` : ''}
      </div>
    </div>
  </div>`
}

function lineItemsSection(d) {
  const offerings = d.quoteOfferings || []
  const hasUsage  = hasUsageItems(offerings)
  const asterisk  = hasUsage ? ' *' : ''

  // Split subtotal amounts: recurring = ADVANCE/ARREARS, non-recurring = MILESTONE or one-time
  const recurringTypes    = new Set(['ADVANCE', 'ARREARS'])
  const recurringAmount   = offerings
    .flatMap(o => o.items || [])
    .filter(i => recurringTypes.has(i.productType))
    .reduce((sum, i) => sum + (i.amountWithoutDiscount ?? 0), 0)
  const nonRecurringAmount = (d.amountWithoutDiscount ?? 0) - recurringAmount

  let bodyRows = ''
  for (const off of offerings) {
    const suffix = FREQ_SUFFIX[off.billingFrequency] || ''
    bodyRows += `<tr class="group-hdr"><td colspan="6">${esc(off.offeringName)} — ${esc(off.rateName)}</td></tr>`

    for (const item of (off.items || [])) {
      const isUsage    = item.productType === 'USAGE'
      const typeLabel  = TYPE_LABEL[item.productType] || esc(item.productType)
      const dateRange  = off.startDate && off.endDate
        ? `${fmtDate(off.startDate)} – ${fmtDate(off.endDate)}${off.duration?.periodsInMonths ? `<br>${off.duration.periodsInMonths} Months` : ''}`
        : ''
      const qty        = !isUsage && item.quantity ? item.quantity : ''
      const disc       = item.discountPercent ? `${item.discountPercent}%` : ''

      let priceCell = ''
      if (isUsage) {
        const up = item.unitPrice || item.displayUnitPrice || item.revenueMetrics?.effectiveMrr
        priceCell = up ? `${fmt(up)}/unit` : ''
      } else {
        const hasDis = item.discountPercent > 0
        priceCell = hasDis
          ? `<span class="strike">${fmt(item.unitPrice)}${suffix}</span><br>${fmt(item.unitPriceAfterDiscount)}${suffix}`
          : `${fmt(item.unitPrice)}${suffix}`
      }

      const amtCell = isUsage ? '' : (
        item.discountPercent > 0
          ? `<span class="strike">${fmt(item.amountWithoutDiscount)}</span><br>${fmt(item.amount)}`
          : fmt(item.amount)
      )

      bodyRows += `
        <tr class="item-row">
          <td class="td-l">
            <span class="offering-rate-name"><strong>${esc(item.productName)}</strong></span>
            <span class="offering-prod-desc item-type"> (${typeLabel})</span>
            ${item.description ? `<br><span class="offering-rate-desc item-sub">${esc(item.description)}</span>` : ''}
          </td>
          <td class="col-date">${dateRange}</td>
          <td class="col-quantity">${qty}</td>
          <td class="col-discount">${disc}</td>
          <td class="offering-price-col col-price-unit">${priceCell}</td>
          <td class="td-r col-amount">${amtCell}</td>
        </tr>`
    }
  }

  return `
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
      <tbody>${bodyRows}</tbody>
      <tfoot>
        <tr id="subtotal-single" class="subtotal-row">
          <td colspan="5" class="text-r"><span id="label-subtotal">Subtotal</span></td>
          <td class="text-r">${fmt(d.amountWithoutDiscount ?? 0)}${asterisk}</td>
        </tr>
        <tr id="subtotal-recurring" class="subtotal-row" style="display:none">
          <td colspan="5" class="text-r">Subtotal Recurring</td>
          <td class="text-r">${fmt(recurringAmount)}${asterisk}</td>
        </tr>
        <tr id="subtotal-nonrecurring" class="subtotal-row" style="display:none">
          <td colspan="5" class="text-r">Subtotal Non-Recurring</td>
          <td class="text-r">${fmt(nonRecurringAmount)}</td>
        </tr>
        ${d.discountAmount ? `
        <tr>
          <td colspan="5" class="text-r"><span id="label-discount-line">Discount</span></td>
          <td class="text-r">(${fmt(d.discountAmount)})</td>
        </tr>` : ''}
        <tr class="total-row">
          <td colspan="5" class="text-r"><strong><span id="label-total">Total</span></strong></td>
          <td class="text-r"><strong>${fmt(d.amount ?? 0)}${asterisk}</strong></td>
        </tr>
        ${hasUsage ? '<tr><td colspan="6" class="footnote">*Amount can increase due to usage products.</td></tr>' : ''}
      </tfoot>
    </table>
  </div>`
}

function billingScheduleSection(d) {
  if (!d.contractStartDate || !d.contractLength) return ''

  const offerings = d.quoteOfferings || []
  const hasUsage  = hasUsageItems(offerings)
  const asterisk  = hasUsage ? ' *' : ''
  const schedMap  = buildScheduleMap(offerings, d.contractStartDate)

  const rows = monthKeys(d.contractStartDate, d.contractLength + 1)
    .map(key => `<tr><td>${fmtDate(key)}</td><td class="text-r">${fmt(schedMap[key] || 0)}${asterisk}</td></tr>`)
    .join('')

  return `
  <div id="section-billing-schedule">
    <div class="section-banner">BILLING</div>
    <div class="section-subhdr">BILLING SCHEDULE</div>
    <table class="sched-table">
      <tbody>${rows}</tbody>
      <tfoot>
        <tr class="sched-total">
          <td><strong>Total</strong></td>
          <td class="text-r"><strong>${fmt(d.amount ?? d.contractAmount ?? 0)}${asterisk}</strong></td>
        </tr>
        <tr>
          <td colspan="2" class="sched-note">The billing schedule reflects standard charges only. Any applicable credits will be applied at the time of invoicing.</td>
        </tr>
      </tfoot>
    </table>
  </div>`
}

function pricesSection(d) {
  const usageOfferings = (d.quoteOfferings || []).filter(off =>
    off.items?.some(i => i.productType === 'USAGE')
  )
  if (!usageOfferings.length) return ''

  let content = ''
  for (const off of usageOfferings) {
    const period = off.startDate && off.endDate
      ? `${fmtDate(off.startDate)} - ${fmtDate(off.endDate)}`
      : ''
    content += `
    <div class="price-group-hdr">
      <strong>${esc(off.offeringName)} - ${esc(off.rateName)}</strong>
      ${period ? `<span class="price-period">${period}</span>` : ''}
    </div>`

    for (const item of (off.items || []).filter(i => i.productType === 'USAGE')) {
      const up = item.unitPrice || item.displayUnitPrice || 0
      content += `
      <div class="price-item-name"><em>${esc(item.productName)} (Usage)</em></div>
      <table class="tier-table">
        <tr><td>0 - ∞</td><td class="text-r">${fmt(up)}/unit</td></tr>
      </table>`
    }
  }

  return `
  <div id="section-prices">
    <div class="section-banner">PRICES</div>
    <div class="section-pad">${content}</div>
  </div>`
}

function discountsSection(d) {
  const items = (d.quoteOfferings || [])
    .flatMap(off => off.items || [])
    .filter(item => item.discountAmount > 0)
  if (!items.length) return ''

  const hasUsage = hasUsageItems(d.quoteOfferings)
  const asterisk = hasUsage ? ' *' : ''

  const rows = items.map(item => `
    <tr>
      <td>
        <strong>${esc(item.customDiscountName || 'Discount')}</strong>
        ${item.customDiscountDescription ? ` - ${esc(item.customDiscountDescription)}` : ''}
      </td>
      <td class="text-r">${Number(item.discountPercent).toFixed(2)}% (${fmt(item.discountAmount)})</td>
    </tr>`).join('')

  return `
  <div id="section-discounts">
    <div class="section-banner">DISCOUNTS</div>
    <table class="disc-table">
      <tbody>${rows}</tbody>
      <tfoot>
        <tr class="disc-total">
          <td><strong>Total Discount</strong></td>
          <td class="text-r"><strong>(${fmt(d.discountAmount ?? 0)})${asterisk}</strong></td>
        </tr>
      </tfoot>
    </table>
  </div>`
}

function termsSection(d) {
  const terms = [...(d.conditionalTerms || [])]
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map(t => t.terms || '')
    .filter(Boolean)
    .join('\n')

  return `
  <div id="section-terms">
    <div class="section-banner">TERMS AND CONDITIONS</div>
    <div class="section-pad">${terms || '<p>Default terms and conditions</p>'}</div>
  </div>`
}

function signatureSection(d) {
  function party(name) {
    return `
    <div class="sig-party">
      <div class="sig-party-name">${esc(name)}</div>
      <div class="sig-field"><span class="sig-lbl">Signature:</span><span class="sig-line"></span></div>
      <div class="sig-field"><span class="sig-lbl">Date:</span><span class="sig-line"></span></div>
      <div class="sig-field"><span class="sig-lbl">Name:</span><span class="sig-line"></span></div>
      <div class="sig-field"><span class="sig-lbl">Job Title:</span><span class="sig-line"></span></div>
      <div class="sig-field"><span class="sig-lbl">Email:</span><span class="sig-line"></span></div>
    </div>`
  }

  return `
  <div id="section-signature" class="sig-section">
    <h2 class="sig-title">Signature Page</h2>
    <div class="sig-row">
      ${party(d.accountName || '')}
      ${party(d.fromCompany?.name || '')}
    </div>
  </div>`
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function generateQuoteHTML(data) {
  return `
<div class="quote-document">
  ${headerSection(data)}
  ${addrSummaryRow(data)}
  ${lineItemsSection(data)}
  ${billingScheduleSection(data)}
  ${pricesSection(data)}
  ${discountsSection(data)}
  ${termsSection(data)}
  ${signatureSection(data)}
</div>`
}
