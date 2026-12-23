// Dates use Barcelona local time. Each new meeting needs an end date. Remove expired entries when convenient.
// Example record: {starts:'2027-01-15T12:00',ends:'2027-01-15T13:30',speaker:'…',title:'…',registration:'https://…'}
const meetings = [];
// Put published episodes first. Use a direct audio URL and the episode page in your podcast directory.
// Example record: {title:'…',guest:'…',audio:'https://…',page:'https://…',session:'arun-kundnani'}
const episodes = [];

// EDGE is now published. The show-level embed follows the latest episode automatically.
const edgePublished = true;
const acastSrc = "https://embed.acast.com/6b21bda19135df291aba9183?episode-order=desc";
