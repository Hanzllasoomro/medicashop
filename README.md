# Medicashop

[Open the project on GitHub Pages](https://hanzllasoomro.github.io/medicashop/)

A responsive portfolio implementation of the Medicashop Elementor kit by MoxCreative, built with Next.js App Router, React and TypeScript. The static export includes 14 products, six articles and the store, company, support, account and checkout screens.

## Development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Local development uses the domain root by default.

To test the deployed subpath locally in PowerShell, run the following commands.

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/medicashop'
npm run build
npm test
```

The tests start a temporary loopback server and use Playwright with installed Google Chrome. They check internal links, responsive layouts, asset loading, navigation, the product gallery, cart calculations, the demo checkout, account order history and FAQ interactions. The external map is skipped during local tests.

## Publishing

The Pages workflow builds on pushes to main. It uses the repository name for the base path, leaving the account root and other projects independent. Keep Pages set to GitHub Actions. The original template JSON and screenshots remain local and are excluded from the published repository.

Edit contact links in `app/data.ts`, products in `app/products.json` and article metadata in `app/posts.json`. Shared elements live in `app/shared.tsx` and `app/sections.tsx`.

## Demo scope

Use fictional information in checkout. The sample account, basket and simulated orders use session storage. Try coupon `WELCOME35`. No payments, fulfillment or authentication services are connected. Contact and newsletter forms prepare drafts in the visitor’s mail app. Article replies are local previews. The contact map shows Pakistan at country level.

The design, photography, logo, illustrations, sample catalog and article titles come from the supplied Medicashop kit and its [matching demo](https://fullkit.moxcreative.com/medicashop/). Rights to those materials remain with their respective owners. Verify usage rights before reusing them. See [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before considering any commercial use.
