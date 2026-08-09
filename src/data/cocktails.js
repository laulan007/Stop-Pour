/**
 * Cocktail catalog — add your recipes here.
 *
 * Each cocktail:
 * - id: unique slug (used in URLs if needed later)
 * - category: must match a category id below
 * - name / description / baseSpirit: { fr, en }
 * - tags: optional string array for filtering
 * - image: optional path under /public (e.g. '/images/cocktails/old-fashioned.jpg')
 */

export const categories = [
  { id: 'classics', label: { fr: 'Classiques', en: 'Classics' } },
  { id: 'refreshing', label: { fr: 'Rafraîchissants', en: 'Refreshing' } },
  { id: 'spirit-forward', label: { fr: 'Spiritueux', en: 'Spirit-forward' } },
];

export const cocktails = [
  {
    id: 'old-fashioned',
    category: 'classics',
    name: { fr: 'Old Fashioned', en: 'Old Fashioned' },
    description: {
      fr: 'Bourbon, sucre, bitters — un classique intemporel.',
      en: 'Bourbon, sugar, bitters — a timeless classic.',
    },
    baseSpirit: { fr: 'Bourbon', en: 'Bourbon' },
    tags: ['classic'],
    // image: '/images/cocktails/old-fashioned.jpg',
  },
  {
    id: 'mojito',
    category: 'refreshing',
    name: { fr: 'Mojito', en: 'Mojito' },
    description: {
      fr: 'Rhum, menthe, lime, soda — frais et festif.',
      en: 'Rum, mint, lime, soda — fresh and festive.',
    },
    baseSpirit: { fr: 'Rhum blanc', en: 'White rum' },
    tags: ['refreshing'],
  },
  {
    id: 'espresso-martini',
    category: 'spirit-forward',
    name: { fr: 'Espresso Martini', en: 'Espresso Martini' },
    description: {
      fr: 'Vodka, liqueur de café, espresso — énergisant et élégant.',
      en: 'Vodka, coffee liqueur, espresso — energizing and sleek.',
    },
    baseSpirit: { fr: 'Vodka', en: 'Vodka' },
    tags: ['spirit-forward'],
  },
  // ── Add your cocktails below ──
];

export const packages = {
  essential: {
    id: 'essential',
    cocktailPickCount: { min: 2, max: 3 },
    signatureCount: 1,
  },
  premium: {
    id: 'premium',
    customMenu: true,
  },
};
