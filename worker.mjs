const production = 'khb-traders.tinkercad083.workers.dev'

export default {
  fetch(request, env) {
    const url = new URL(request.url)
    const index = ['/index.html', '/index'].includes(url.pathname)
    if (url.hostname === production && (url.protocol === 'http:' || index)) {
      url.protocol = 'https:'
      if (index) url.pathname = '/'
      return Response.redirect(url.href, 301)
    }
    return env.ASSETS.fetch(request)
  },
}
