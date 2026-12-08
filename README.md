# Glacial Enterprises

Promotional prepaid card and customer engagement app for Glacial Enterprises ice and water vending.

## Local development

You need Node.js 20.19+ (22 recommended).

```sh
npm install
npm run dev
```

The app runs at [http://localhost:8080/](http://localhost:8080/). Phone frame: [http://localhost:8080/preview.html](http://localhost:8080/preview.html).

## Deploy on Vercel

This project uses the official **TanStack Start + Nitro** Vercel setup.

1. Push the repo to GitHub, or upload the folder in the Vercel dashboard.
2. Import the project. Framework preset should be **TanStack Start**.
3. Leave Build Command and Output Directory on the Vercel defaults.
4. Deploy.

`vercel.json` pins the framework so Vercel does not guess wrong.

```sh
npm run build
```

Asset filenames are lowercase so Linux builds (Vercel) match Windows. When you add images, keep the file name and the `import` path in the same case.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
