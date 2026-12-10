// Cloudflare Worker for the portfolio.
//
// The built site in dist/ is served as static assets by Cloudflare directly;
// this script only runs for requests that match no file. It answers
// /api/medium (the live blog feed) and returns the 404 for anything else.

import { mediumFeed } from './medium.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/medium' && request.method === 'GET') {
      return mediumFeed();
    }
    return env.ASSETS.fetch(request);
  },
};
