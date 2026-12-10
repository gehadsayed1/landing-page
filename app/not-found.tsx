import './globals.css';

// Rendered for paths outside the localized routes, so it can't rely on translations.
export default function NotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-svh place-items-center bg-navy p-8 text-center text-ivory">
        <main>
          <p className="text-label mb-4 text-gold">404</p>
          <h1 className="text-display-section">Page not found</h1>
          <a href="/" className="text-label mt-8 inline-block border-b border-ivory/40 pb-1">
            Aurelia Escapes
          </a>
        </main>
      </body>
    </html>
  );
}
