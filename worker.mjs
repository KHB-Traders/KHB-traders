const legacyHost = 'khb-traders.tinkercad083.workers.dev'

export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname !== legacyHost) return env.ASSETS.fetch(request)

    // Keep old bookmarks, query parameters and crawler endpoints working.
    url.protocol = 'https:'
    url.host = 'khbtraders.pages.dev'
    if (url.pathname === '/index.html' || url.pathname === '/index') url.pathname = '/'
    return Response.redirect(url.href, 301)
  },
}
