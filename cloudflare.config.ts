// Static export (`next build` writes `out/`), deployed by .github/workflows/deploy.yml.
const config = {
  worker: {
    name: "tools-melvynx-dev",
    compatibilityDate: "2026-12-01",
    assets: { notFoundHandling: "404-page" },
    domains: ["tools.melvynx.dev"],
    workersDev: false,
    previewUrls: false,
  },
};

export default config;
