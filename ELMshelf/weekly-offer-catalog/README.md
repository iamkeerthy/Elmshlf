# ELM SHELF weekly offer catalog

The finished catalog is generated as a single self-contained HTML file, so its logo and product photos travel with the file.

## Hosting

Serve the contents of `dist`. Its `index.html` opens at the site's homepage.
For a Git deployment on Vercel, leave Root Directory at the repository root. The repository's `vercel.json` points to the published folder and skips the build step.

For a manual upload, upload the `dist` folder with `index.html` at its top level.

## Rebuild

```powershell
node .\build.mjs "C:\path\to\uploaded-catalog.html" ".\dist\ELM_SHELF_Weekly_Offers_Catalog.html"
Copy-Item -LiteralPath ".\dist\ELM_SHELF_Weekly_Offers_Catalog.html" -Destination ".\dist\index.html"
```

Open the file in a browser to preview it. It is responsive for mobile screens and includes print styles for saving as PDF.
