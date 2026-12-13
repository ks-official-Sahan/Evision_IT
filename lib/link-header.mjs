// RFC 8288 Link header for the home page: where agents find the
// machine-readable descriptions. Plain .mjs so next.config.mjs can import it.
export const HOME_LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
].join(", ");
