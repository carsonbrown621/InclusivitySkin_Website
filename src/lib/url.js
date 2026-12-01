// Builds links that work both at <user>.github.io/InclusivitySkin_Website/ and,
// later, at the root of Kelsea's custom domain. Always use url('path') for
// internal links and images instead of hard-coding a leading slash.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;
