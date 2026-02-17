export const ASSETS = {
  logo: '/logo.jpg',
  vial10: '/vial-10mg.jpg',
  vial20: '/vial-20mg.jpg',
  packaging: '/assets/packaging.svg',
} as const;

export type AssetKey = keyof typeof ASSETS;

