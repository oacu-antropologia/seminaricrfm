// Dates use Barcelona local time. Each new meeting needs an end date. Remove expired entries when convenient.
// Example record: {starts:'2027-01-15T12:00',ends:'2027-01-15T13:30',speaker:'…',title:'…',registration:'https://…'}
const meetings = [];
// Put published episodes first. Use a direct audio URL and the episode page in your podcast directory.
// Example record: {title:'…',guest:'…',audio:'https://…',page:'https://…',session:'arun-kundnani'}
const episodes = [];

// EDGE player goes live at midnight in Barcelona. Use the original Acast embed URL.
const edgeStart = "2026-12-28T00:00:00+01:00";
const acastSrc = "https://embed.acast.com/6b21bda19135df291aba9183/6b29c691844ab430ce28ef96?episode-order=desc";
