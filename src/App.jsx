import { useEffect, useRef, useState } from 'react'
import grapesjs from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
import { quoteHTML, quoteCSS } from './quoteTemplate'
import { generateQuoteHTML } from './generateQuote'
import { HexColorPicker } from 'react-colorful'
import './App.css'

// ─── ColorPicker popover ──────────────────────────────────────────────────────
function ColorPicker({ value, onChange }) {
  const [open,    setOpen]    = useState(false)
  const [hexDraft, setHexDraft] = useState(value)
  const ref = useRef(null)

  // Keep draft in sync when value changes from the visual picker
  useEffect(() => { setHexDraft(value) }, [value])

  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const commitHex = (raw) => {
    const cleaned = raw.startsWith('#') ? raw : '#' + raw
    if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) onChange(cleaned)
    else setHexDraft(value) // revert invalid input
  }

  return (
    <div className="color-picker-wrap" ref={ref}>
      <button
        className="color-swatch-btn"
        style={{ background: value }}
        onClick={() => setOpen(o => !o)}
      />
      <input
        className="color-hex-input"
        value={hexDraft}
        onChange={e => setHexDraft(e.target.value)}
        onBlur={e => commitHex(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && commitHex(e.target.value)}
        spellCheck={false}
        maxLength={7}
      />
      {open && (
        <div className="color-popover">
          <HexColorPicker color={value} onChange={onChange} />
        </div>
      )}
    </div>
  )
}

// ─── Sections config ─────────────────────────────────────────────────────────
const SECTION_GROUPS = [
  {
    heading: 'Included Sections in Quote',
    items: [
      { key: 'line-items',       id: 'section-line-items',         label: 'Full Latest Contract' },
      { key: 'billing-schedule', id: 'section-billing-schedule',   label: 'Billing Schedule' },
      { key: 'billing-freq',     id: 'section-billing-frequency',  label: 'Billing Frequency' },
      { key: 'prices',           id: 'section-prices',             label: 'Pricing Details' },
      { key: 'discounts',        id: 'section-discounts',          label: 'Discounting Details' },
      { key: 'terms',            id: 'section-terms',              label: 'Terms & Conditions' },
      { key: 'signature',        id: 'section-signature',          label: 'Signing Page' },
    ],
  },
  {
    heading: 'Line Item Columns',
    items: [
      { key: 'col-date',       selector: '.col-date',       label: 'Date' },
      { key: 'col-quantity',   selector: '.col-quantity',   label: 'Quantity' },
      { key: 'col-discount',   selector: '.col-discount',   label: 'Discount' },
      { key: 'col-price-unit', selector: '.col-price-unit', label: 'Price per Unit' },
      { key: 'col-amount',     selector: '.col-amount',     label: 'Amount' },
    ],
  },
  {
    heading: 'Included Details for Offerings',
    items: [
      { key: 'rate-name',  selector: '.offering-rate-name',  label: 'Rate Name' },
      { key: 'rate-desc',  selector: '.offering-rate-desc',  label: 'Rate Description', defaultOn: false },
      { key: 'prod-desc',  selector: '.offering-prod-desc',  label: 'Product Description' },
    ],
  },
]

// ─── Labels config ───────────────────────────────────────────────────────────
const LABELS = [
  { id: 'label-from',           label: 'From' },
  { id: 'label-ship-to',        label: 'Ship To' },
  { id: 'label-bill-to',        label: 'Bill To' },
  { id: 'label-offering',       label: 'Offering' },
  { id: 'label-date',           label: 'Date' },
  { id: 'label-quantity',       label: 'Quantity' },
  { id: 'label-discount',       label: 'Discount' },
  { id: 'label-price-per-unit', label: 'Price Per Unit' },
  { id: 'label-amount',         label: 'Amount' },
  { id: 'label-subtotal',       label: 'Subtotal' },
  { id: 'label-discount-line',  label: 'Discount (line)' },
  { id: 'label-total',          label: 'Total' },
]

// ─── Custom fields config ─────────────────────────────────────────────────────
// Each entry maps a sidebar label to a canvas element ID and how to extract
// the value from the JSON payload (jsonPath is dot-separated, arrays with [n]).
const CUSTOM_FIELDS = [
  {
    key:        'vatNumber',
    label:      'VAT Number',      // sidebar label
    quoteLabel: 'VAT #',           // label shown on the quote
    id:         'field-vat-number',
    wrapId:     'field-vat-number-wrap',
    section:    'From Address',
    jsonPath:   'customFields.vat_number',
    default:    'VAT-123456',
  },
]

function getJsonPath(obj, path) {
  return path.split('.').reduce((acc, k) => acc?.[k], obj) ?? null
}

// ─── Google Fonts list ────────────────────────────────────────────────────────
const GOOGLE_FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Source Sans Pro',
  'Nunito', 'Poppins', 'Raleway', 'Merriweather', 'Playfair Display', 'PT Serif',
]

function buildInitialVisible() {
  const state = {}
  SECTION_GROUPS.forEach(({ items }) =>
    items.forEach(item => {
      state[item.key] = item.defaultOn !== false
    })
  )
  return state
}

// ─── GridIcon ─────────────────────────────────────────────────────────────────
function GridIcon({ type }) {
  const s = { stroke: 'currentColor', strokeWidth: 1.5, fill: 'none' }
  if (type === 'none') {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" {...s}>
        <line x1="2" y1="2" x2="14" y2="14" />
        <line x1="14" y1="2" x2="2" y2="14" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" {...s}>
      {/* outer box */}
      <rect x="0.75" y="0.75" width="14.5" height="14.5" />
      {/* inner verticals — all only */}
      {type === 'all' && <>
        <line x1="5.5" y1="0.75" x2="5.5" y2="15.25" />
        <line x1="10.5" y1="0.75" x2="10.5" y2="15.25" />
      </>}
      {/* inner horizontals — all and rows */}
      {(type === 'all' || type === 'rows') && <>
        <line x1="0.75" y1="5.5" x2="15.25" y2="5.5" />
        <line x1="0.75" y1="10.5" x2="15.25" y2="10.5" />
      </>}
      {/* rows: show vertical divider gaps to imply no vertical borders */}
      {type === 'rows' && <>
        <line x1="5.5" y1="0.75" x2="5.5" y2="15.25" strokeDasharray="0 99" />
        <line x1="10.5" y1="0.75" x2="10.5" y2="15.25" strokeDasharray="0 99" />
      </>}
    </svg>
  )
}

// ─── Accordion ───────────────────────────────────────────────────────────────
function Accordion({ open, onToggle, title, children, grow }) {
  return (
    <div className={`accordion-item${grow ? ' accordion-grow' : ''}`}>
      <button className="accordion-header" onClick={onToggle}>
        <span>{title}</span>
        <span className={`accordion-chevron${open ? ' open' : ''}`}>▼</span>
      </button>
      {open && (
        <div className={`accordion-body${grow ? ' accordion-body-grow' : ''}`}>
          {children}
        </div>
      )}
    </div>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const containerRef = useRef(null)
  const editorRef    = useRef(null)

  const [visible,    setVisible]    = useState(buildInitialVisible)
  const [labels,     setLabels]     = useState(
    Object.fromEntries(LABELS.map(l => [l.id, l.label]))
  )
  const [openPanels, setOpenPanels] = useState({
    sections:     true,
    labels:       false,
    styles:       false,
    customFields: false,
    json:         true,
  })
  const [customFields,        setCustomFields]        = useState(
    Object.fromEntries(CUSTOM_FIELDS.map(f => [f.key, f.default]))
  )
  const [customFieldsVisible, setCustomFieldsVisible] = useState(
    Object.fromEntries(CUSTOM_FIELDS.map(f => [f.key, true]))
  )
  const [splitSubtotals,   setSplitSubtotals]   = useState(false)
  const [pdfLoading,       setPdfLoading]       = useState(false)
  const [jsonInput,        setJsonInput]        = useState('')
  const [jsonError,        setJsonError]        = useState('')
  const [styles,           setStyles]           = useState({
    bgColor:      '#ffffff',
    textColor:    '#111827',
    font:         '',
    tableStyle:   'rows',
    borderColor:  '#e5e7eb',
    borderWidth:  1,
  })
  const [templates,        setTemplates]        = useState(() => {
    try { return JSON.parse(localStorage.getItem('quote-builder-templates') || '[]') }
    catch { return [] }
  })
  const [activeTemplateId, setActiveTemplateId] = useState(null)
  const [templateName,     setTemplateName]     = useState('')

  // ── GrapeJS init ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return

    const editor = grapesjs.init({
      container:      containerRef.current,
      fromElement:    false,
      components:     quoteHTML,
      style:          quoteCSS,
      storageManager: false,
      blockManager:   { blocks: [] },
      layerManager:   false,
      deviceManager:  false,
      panels:         { defaults: [] },
    })

    editorRef.current = editor

    editor.on('load', () => {
      const doc = editor.Canvas.getDocument()
      SECTION_GROUPS.forEach(({ items }) =>
        items.forEach(item => {
          if (item.defaultOn === false) applyVisibility(doc, item, false)
        })
      )
    })

    return () => {
      editor.destroy()
      editorRef.current = null
    }
  }, [])

  // ── Helpers ───────────────────────────────────────────────────────────────
  const getDoc = () => editorRef.current?.Canvas.getDocument()

  function applyVisibility(doc, item, on) {
    if (!doc) return
    if (item.id) {
      const el = doc.getElementById(item.id)
      if (el) el.style.display = on ? '' : 'none'
    } else if (item.selector) {
      doc.querySelectorAll(item.selector).forEach(el => {
        el.style.display = on ? '' : 'none'
      })
    }
  }

  const toggleSection = (item, on) => {
    setVisible(prev => ({ ...prev, [item.key]: on }))
    applyVisibility(getDoc(), item, on)
  }

  const updateLabel = (id, value) => {
    setLabels(prev => ({ ...prev, [id]: value }))
    const el = getDoc()?.getElementById(id)
    if (el) el.textContent = value
  }

  const togglePanel = (key) =>
    setOpenPanels(prev => ({ ...prev, [key]: !prev[key] }))

  // ── Split subtotals ───────────────────────────────────────────────────────
  const applySplitSubtotals = (doc, split) => {
    const single = doc.getElementById('subtotal-single')
    const recur  = doc.getElementById('subtotal-recurring')
    const nonRec = doc.getElementById('subtotal-nonrecurring')
    if (single)  single.style.display  = split ? 'none'       : 'table-row'
    if (recur)   recur.style.display   = split ? 'table-row'  : 'none'
    if (nonRec)  nonRec.style.display  = split ? 'table-row'  : 'none'
  }

  const toggleSplitSubtotals = (on) => {
    setSplitSubtotals(on)
    const doc = getDoc()
    if (doc) applySplitSubtotals(doc, on)
  }

  // ── Custom fields ─────────────────────────────────────────────────────────
  const applyCustomFields = (doc, fields, visible) => {
    CUSTOM_FIELDS.forEach(cfg => {
      const valueEl = doc.getElementById(cfg.id)
      const wrapEl  = doc.getElementById(cfg.wrapId)
      if (valueEl) valueEl.textContent = fields[cfg.key] ?? ''
      if (wrapEl)  wrapEl.style.display = visible[cfg.key] !== false ? '' : 'none'
    })
  }

  const updateCustomField = (key, value) => {
    const next = { ...customFields, [key]: value }
    setCustomFields(next)
    const el = getDoc()?.getElementById(CUSTOM_FIELDS.find(f => f.key === key)?.id)
    if (el) el.textContent = value
  }

  const toggleCustomField = (key, on) => {
    const next = { ...customFieldsVisible, [key]: on }
    setCustomFieldsVisible(next)
    const cfg   = CUSTOM_FIELDS.find(f => f.key === key)
    const wrapEl = getDoc()?.getElementById(cfg?.wrapId)
    if (wrapEl) wrapEl.style.display = on ? '' : 'none'
  }

  // ── Style application ─────────────────────────────────────────────────────
  function buildThemeCss(s) {
    const fontFamily = s.font ? `'${s.font}', sans-serif` : ''
    const TABLES = `.quote-document .main-table td, .quote-document .main-table th,
      .quote-document .sched-table td, .quote-document .disc-table td`
    const bw = s.borderWidth ?? 1
    const bc = s.borderColor ?? '#e5e7eb'
    const b  = `${bw}px solid ${bc}`
    const bE = `${Math.max(bw, 2)}px solid #111827`
    const EMPHASIS = `
      .quote-document .total-row td    { border-top: ${bE} !important; border-bottom: ${bE} !important; }
      .quote-document .subtotal-row td { border-top: ${b} !important; }
      .quote-document .sched-total td  { border-top: ${bE} !important; }
      .quote-document .disc-total td   { border-top: ${bE} !important; }`
    const tableCss = {
      all:   `${TABLES} { border: ${b} !important; } ${EMPHASIS}`,
      rows:  `${TABLES} { border-top: ${b} !important; border-bottom: ${b} !important; border-left: none !important; border-right: none !important; } ${EMPHASIS}`,
      outer: `${TABLES} { border: none !important; }
              .quote-document .main-table, .quote-document .sched-table, .quote-document .disc-table
                { border: ${b} !important; } ${EMPHASIS}`,
      none:  `${TABLES} { border: none !important; }
              .quote-document .total-row td    { border: none !important; }
              .quote-document .subtotal-row td { border: none !important; }
              .quote-document .sched-total td  { border: none !important; }
              .quote-document .disc-total td   { border: none !important; }`,
    }[s.tableStyle] ?? ''
    return `
      .quote-document {
        background: ${s.bgColor} !important;
        color: ${s.textColor} !important;
        ${fontFamily ? `font-family: ${fontFamily} !important;` : ''}
      }
      ${tableCss}
    `
  }

  function applyStyleToCanvas(newStyles) {
    const doc = getDoc()
    if (!doc) return

    if (newStyles.font) {
      const fontUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(newStyles.font)}:wght@400;600;700;900&display=swap`
      let link = doc.getElementById('gf-custom')
      if (!link) {
        link = doc.createElement('link')
        link.id  = 'gf-custom'
        link.rel = 'stylesheet'
        doc.head.appendChild(link)
      }
      link.href = fontUrl
    }

    let styleEl = doc.getElementById('custom-overrides')
    if (!styleEl) {
      styleEl    = doc.createElement('style')
      styleEl.id = 'custom-overrides'
      doc.head.appendChild(styleEl)
    }
    styleEl.textContent = buildThemeCss(newStyles)
  }

  const updateStyle = (key, value) => {
    const newStyles = { ...styles, [key]: value }
    setStyles(newStyles)
    applyStyleToCanvas(newStyles)
  }

  // ── Toolbar actions ───────────────────────────────────────────────────────
  const undo   = () => editorRef.current?.Commands.run('core:undo')
  const redo   = () => editorRef.current?.Commands.run('core:redo')
  const exportHTML = () => {
    const html = editorRef.current?.getHtml()
    const css  = editorRef.current?.getCss()
    console.log('── HTML ──\n', html)
    console.log('── CSS ──\n', css)
    alert('Template exported to browser console (F12 → Console)')
  }

  const applyJSON = () => {
    let data
    try {
      data = JSON.parse(jsonInput)
    } catch (err) {
      setJsonError('Invalid JSON: ' + err.message)
      return
    }

    const editor = editorRef.current
    if (!editor) return

    // Pull custom field values from the JSON payload
    const populated = { ...customFields }
    CUSTOM_FIELDS.forEach(cfg => {
      const val = getJsonPath(data, cfg.jsonPath)
      if (val != null) populated[cfg.key] = String(val)
    })
    setCustomFields(populated)

    editor.setComponents(generateQuoteHTML(data))
    setJsonError('')

    setTimeout(() => {
      const doc = editor.Canvas.getDocument()
      if (!doc) return
      SECTION_GROUPS.forEach(({ items }) =>
        items.forEach(item => {
          if (!visible[item.key]) applyVisibility(doc, item, false)
        })
      )
      Object.entries(labels).forEach(([id, value]) => {
        const el = doc.getElementById(id)
        if (el) el.textContent = value
      })
      applyStyleToCanvas(styles)
      applyCustomFields(doc, populated, customFieldsVisible)
      applySplitSubtotals(doc, splitSubtotals)
    }, 100)
  }

  // ── Template persistence ──────────────────────────────────────────────────
  const captureState = () => ({
    html:    editorRef.current?.getHtml() ?? '',
    css:     editorRef.current?.getCss()  ?? '',
    visible,
    labels,
    styles,
    jsonInput,
    customFields,
    customFieldsVisible,
    splitSubtotals,
  })

  const persistTemplates = (list) => {
    setTemplates(list)
    localStorage.setItem('quote-builder-templates', JSON.stringify(list))
  }

  const saveTemplate = () => {
    const name = templateName.trim()
    if (!name) return

    const state = captureState()
    const existing = templates.find(t => t.id === activeTemplateId)

    let updated
    if (existing && existing.name === name) {
      // Update in place
      updated = templates.map(t => t.id === activeTemplateId ? { ...t, ...state, modifiedAt: Date.now() } : t)
    } else {
      // Save as new
      const newTemplate = { id: crypto.randomUUID(), name, ...state, createdAt: Date.now(), modifiedAt: Date.now() }
      updated = [...templates, newTemplate]
      setActiveTemplateId(newTemplate.id)
    }

    persistTemplates(updated)
  }

  const loadTemplate = (id) => {
    const tpl = templates.find(t => t.id === id)
    if (!tpl) return

    setActiveTemplateId(tpl.id)
    setTemplateName(tpl.name)
    setVisible(tpl.visible)
    setLabels(tpl.labels)
    setStyles(tpl.styles)
    // Keep whatever JSON is currently in the text field
    const tplCustomFieldsVisible = tpl.customFieldsVisible ?? Object.fromEntries(CUSTOM_FIELDS.map(f => [f.key, true]))
    setCustomFieldsVisible(tplCustomFieldsVisible)
    const tplSplit = tpl.splitSubtotals ?? false
    setSplitSubtotals(tplSplit)

    // If there's JSON in the box, re-populate from it; otherwise use the saved HTML
    let populated = tpl.customFields ?? Object.fromEntries(CUSTOM_FIELDS.map(f => [f.key, f.default]))
    let useGeneratedHtml = false
    if (jsonInput.trim()) {
      try {
        const data = JSON.parse(jsonInput)
        populated = { ...populated }
        CUSTOM_FIELDS.forEach(cfg => {
          const val = getJsonPath(data, cfg.jsonPath)
          if (val != null) populated[cfg.key] = String(val)
        })
        useGeneratedHtml = true
        const editor = editorRef.current
        if (editor) editor.setComponents(generateQuoteHTML(data))
      } catch {
        // Invalid JSON in box — fall back to saved HTML
      }
    }
    setCustomFields(populated)

    const editor = editorRef.current
    if (!editor) return
    if (!useGeneratedHtml) editor.setComponents(tpl.html)

    setTimeout(() => {
      const doc = editor.Canvas.getDocument()
      if (!doc) return
      SECTION_GROUPS.forEach(({ items }) =>
        items.forEach(item => {
          applyVisibility(doc, item, tpl.visible[item.key] !== false)
        })
      )
      Object.entries(tpl.labels).forEach(([id, value]) => {
        const el = doc.getElementById(id)
        if (el) el.textContent = value
      })
      applyStyleToCanvas(tpl.styles)
      applyCustomFields(doc, populated, tplCustomFieldsVisible)
      applySplitSubtotals(doc, tplSplit)
    }, 100)
  }

  const deleteTemplate = (id) => {
    const updated = templates.filter(t => t.id !== id)
    persistTemplates(updated)
    if (activeTemplateId === id) {
      setActiveTemplateId(null)
      setTemplateName('')
    }
  }

  const downloadPDF = async () => {
    const editor = editorRef.current
    if (!editor || pdfLoading) return

    setPdfLoading(true)

    try {
      const iframeDoc  = editor.Canvas.getDocument()
      const gjsCss     = editor.getCss()
      const themeCss   = buildThemeCss(styles)
      const fontLink   = styles.font
        ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(styles.font)}:wght@400;600;700;900&display=swap">`
        : ''

      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  ${fontLink}
  <style>
    ${gjsCss}
    ${themeCss}
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; padding: 24px; background: #f1f5f9; }
    .quote-document { max-width: 860px; box-shadow: none !important; border-radius: 0 !important; }
    @media print {
      body { padding: 0; background: #fff; }
      @page { margin: 10mm; }
    }
  </style>
</head>
<body>
  ${iframeDoc.body.innerHTML}
  <script>
    window.onload = function() {
      window.print()
      window.onafterprint = function() { window.close() }
    }
  </script>
</body>
</html>`

      const blob = new Blob([html], { type: 'text/html' })
      const url  = URL.createObjectURL(blob)
      const printWindow = window.open(url, '_blank')
      printWindow.addEventListener('pagehide', () => URL.revokeObjectURL(url))
    } finally {
      setPdfLoading(false)
    }
  }


  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="app-layout">

      {/* ── Toolbar ──────────────────────────────────────────────────── */}
      <div className="toolbar">
        <span className="toolbar-title">Quote Template Builder</span>

        {/* Template controls */}
        <div className="template-controls">
          <select
            className="template-select"
            value={activeTemplateId ?? ''}
            onChange={e => e.target.value ? loadTemplate(e.target.value) : null}
          >
            <option value="">— Select template —</option>
            {templates.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
          <input
            className="template-name-input"
            placeholder="Template name…"
            value={templateName}
            onChange={e => setTemplateName(e.target.value)}
          />
          <button
            className="toolbar-btn-primary"
            onClick={saveTemplate}
            disabled={!templateName.trim()}
          >
            {activeTemplateId && templates.find(t => t.id === activeTemplateId)?.name === templateName.trim()
              ? 'Update' : 'Save'}
          </button>
          {activeTemplateId && (
            <button
              className="toolbar-btn-danger"
              onClick={() => deleteTemplate(activeTemplateId)}
            >
              Delete
            </button>
          )}
        </div>

        <div className="toolbar-actions">
          <button onClick={undo}>↩ Undo</button>
          <button onClick={redo}>↪ Redo</button>
          <button onClick={exportHTML}>⬇ Export HTML</button>
          <button onClick={downloadPDF} disabled={pdfLoading}>
            {pdfLoading ? 'Generating…' : '⬇ Download PDF'}
          </button>
        </div>
      </div>

      {/* ── Main area ─────────────────────────────────────────────────── */}
      <div className="main-content">

        {/* GrapeJS canvas */}
        <div className="canvas-area">
          <div ref={containerRef} className="gjs-host" />
        </div>

        {/* Settings sidebar */}
        <aside className="settings-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-title">Customize Settings →|</div>
            <p className="sidebar-desc">
              These settings apply to the review page and PDF. Download the PDF
              to preview your settings.
            </p>
          </div>

          {/* Sections accordion */}
          <Accordion open={openPanels.sections} onToggle={() => togglePanel('sections')} title="Sections">
            {SECTION_GROUPS.map(({ heading, items }) => (
              <div key={heading}>
                <div className="group-heading">{heading}</div>
                {items.map(item => (
                  <div key={item.key} className="control-row">
                    <span>{item.label}</span>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={!!visible[item.key]}
                        onChange={e => toggleSection(item, e.target.checked)}
                      />
                      <span className="thumb" />
                    </label>
                  </div>
                ))}
              </div>
            ))}
            <div className="group-heading">Subtotals</div>
            <div className="control-row">
              <span>Split recurring / non-recurring</span>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={splitSubtotals}
                  onChange={e => toggleSplitSubtotals(e.target.checked)}
                />
                <span className="thumb" />
              </label>
            </div>
          </Accordion>

          {/* Labels accordion */}
          <Accordion open={openPanels.labels} onToggle={() => togglePanel('labels')} title="Labels">
            <div className="group-heading">Rename Labels</div>
            {LABELS.map(({ id, label }) => (
              <div key={id} className="control-row label-row">
                <span className="label-hint">{label}</span>
                <input
                  type="text"
                  className="label-input"
                  value={labels[id]}
                  onChange={e => updateLabel(id, e.target.value)}
                />
              </div>
            ))}
          </Accordion>

          {/* Styles accordion */}
          <Accordion open={openPanels.styles} onToggle={() => togglePanel('styles')} title="Styles">
            <div className="group-heading">Colors</div>
            <div className="control-row">
              <span>Background</span>
              <ColorPicker value={styles.bgColor} onChange={v => updateStyle('bgColor', v)} />
            </div>
            <div className="control-row">
              <span>Text Color</span>
              <ColorPicker value={styles.textColor} onChange={v => updateStyle('textColor', v)} />
            </div>

            <div className="group-heading">Table Borders</div>
            <div className="control-row">
              <span>Gridlines</span>
              <div className="table-style-picker">
                {[
                  { value: 'all',   title: 'All borders',   icon: 'all'   },
                  { value: 'rows',  title: 'Rows only',     icon: 'rows'  },
                  { value: 'outer', title: 'Outer border',  icon: 'outer' },
                  { value: 'none',  title: 'No borders',    icon: 'none'  },
                ].map(opt => (
                  <button
                    key={opt.value}
                    title={opt.title}
                    className={`table-style-btn${styles.tableStyle === opt.value ? ' active' : ''}`}
                    onClick={() => updateStyle('tableStyle', opt.value)}
                  >
                    <GridIcon type={opt.icon} />
                  </button>
                ))}
              </div>
            </div>

            <div className="control-row">
              <span>Border Color</span>
              <ColorPicker value={styles.borderColor} onChange={v => updateStyle('borderColor', v)} />
            </div>
            <div className="control-row">
              <span>Border Width</span>
              <div className="border-width-control">
                <input
                  type="range"
                  min="1" max="4" step="1"
                  value={styles.borderWidth}
                  onChange={e => updateStyle('borderWidth', Number(e.target.value))}
                  className="border-width-slider"
                />
                <span className="border-width-label">{styles.borderWidth}px</span>
              </div>
            </div>

            <div className="group-heading">Typography</div>
            <div className="control-row">
              <span>Font</span>
              <select
                className="font-select"
                value={styles.font}
                onChange={e => updateStyle('font', e.target.value)}
              >
                <option value="">Default</option>
                {GOOGLE_FONTS.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </Accordion>

          {/* Custom Fields accordion */}
          <Accordion open={openPanels.customFields} onToggle={() => togglePanel('customFields')} title="Custom Fields">
            {CUSTOM_FIELDS.map(cfg => (
              <div key={cfg.key}>
                <div className="group-heading">{cfg.section}</div>
                <div className="control-row">
                  <span>{cfg.label}</span>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={!!customFieldsVisible[cfg.key]}
                      onChange={e => toggleCustomField(cfg.key, e.target.checked)}
                    />
                    <span className="thumb" />
                  </label>
                </div>
                {customFieldsVisible[cfg.key] && (
                  <div className="control-row label-row">
                    <span className="label-hint">Value</span>
                    <input
                      type="text"
                      className="label-input"
                      value={customFields[cfg.key] ?? ''}
                      onChange={e => updateCustomField(cfg.key, e.target.value)}
                    />
                  </div>
                )}
              </div>
            ))}
          </Accordion>

          {/* JSON accordion — grows to fill remaining space */}
          <Accordion open={openPanels.json} onToggle={() => togglePanel('json')} title="Quote JSON Data" grow>
            {jsonError && <div className="json-error">{jsonError}</div>}
            <div className="json-apply-row">
              <button
                className="json-apply-btn"
                onClick={applyJSON}
                disabled={!jsonInput.trim()}
              >
                Apply JSON
              </button>
            </div>
            <textarea
              className="json-textarea"
              value={jsonInput}
              onChange={e => { setJsonInput(e.target.value); setJsonError('') }}
              placeholder="Paste quote JSON here to populate the template…"
              spellCheck={false}
            />
          </Accordion>
        </aside>
      </div>
    </div>
  )
}
