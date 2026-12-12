// The school as one entity, for every piece of structured data on the site.
//
// The brand is "EastWest Transpersonal Training". Before Dec 2026 the JSON-LD
// called it plain "Transpersonal Training", which is also the name of the
// discipline: Google could not tell the school from the subject it teaches.
// Every page now emits the full entity once (base.njk) under a stable @id, and
// every other mention (publisher, provider, organizer, affiliation…) points at
// that @id instead of restating a name.
//
// To add a profile (Google Business Profile, EUROTAS listing, Instagram…), add
// its public URL to sameAs.
const SITE = 'https://transpersonal-training.com';

module.exports = {
  id: `${SITE}/#organization`,
  name: 'EastWest Transpersonal Training',
  alternateName: ['Eastwest Transpersonal Training School', 'EWTT'],
  url: SITE,
  logo: `${SITE}/assets/images/Graphics/logo-badge-email.png`,
  sameAs: [
    'https://www.facebook.com/EastwestTranspersonalTrainingSchool/',
    // Google Business Profile (Maps CID, stable; decoded from the profile's
    // search link — share.google short links are redirects, not identifiers).
    'https://maps.google.com/?cid=9871202957424623306',
  ],
  // Short reference for use inside other entities.
  ref: { '@type': 'EducationalOrganization', '@id': `${SITE}/#organization`, name: 'EastWest Transpersonal Training', url: SITE },
};
