# Quote Builder

An interactive quote template builder for creating, customizing, and exporting sales quotes as PDFs.

## Requirements

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. Open your browser to the local URL shown in the terminal (typically `http://localhost:5173`).

## Features

### Toolbar
- **Undo / Redo** — step through canvas edits
- **Export HTML** — logs the current HTML + CSS to the browser console (F12 → Console)
- **Download PDF** — exports the current quote canvas as an A4 PDF

### Template Management
- Type a name in the **Template name** field and click **Save** to create a new template
- Click **Update** to overwrite the currently loaded template
- Use the **dropdown** to switch between saved templates
- Click **Delete** to remove the active template
- Templates are stored in the browser's `localStorage` and persist across page refreshes

### Sidebar Panels (collapsible accordions)

| Panel | Description |
|---|---|
| **Sections** | Toggle visibility of quote sections (billing schedule, pricing, discounts, terms, signature page, etc.) and line item columns. Also includes the option to split subtotals into Recurring and Non-Recurring rows. |
| **Labels** | Rename column headers and address labels that appear on the quote |
| **Styles** | Change background color, text color, table border style/color/width, and font (Google Fonts) |
| **Custom Fields** | Toggle and edit custom fields (e.g. VAT Number) that appear in the From address section |
| **Quote JSON Data** | Paste in a quote API JSON payload and click **Apply** to auto-populate the entire template |

### Populating from JSON

Paste your quote JSON into the **Quote JSON Data** panel and click **Apply JSON**. The template will populate with:
- Company and contact details (From, Ship To, Bill To)
- Line items grouped by offering
- Billing schedule
- Pricing, discounts, and terms
- Signature page
- Custom fields (e.g. `customFields.vat_number`)

## Project Structure

```
quote-builder/
├── src/
│   ├── App.jsx            # Main application, sidebar controls, state management
│   ├── App.css            # Application styles
│   ├── generateQuote.js   # Builds quote HTML from a JSON payload
│   ├── quoteTemplate.js   # Static default HTML + CSS template loaded into the editor
│   └── main.jsx           # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [GrapeJS](https://grapesjs.com/) — canvas editor
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) — PDF export
- [react-colorful](https://github.com/omgovich/react-colorful) — color picker
