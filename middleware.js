// Vercel Routing Middleware: protects the whole site with HTTP Basic Auth.
// Set DEMO_USER and DEMO_PASSWORD in Vercel > Project > Settings > Environment Variables.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const user = process.env.DEMO_USER || 'demo';
  const pass = process.env.DEMO_PASSWORD;
  const auth = request.headers.get('authorization') || '';
  if (pass && auth.startsWith('Basic ')) {
    const [u, ...rest] = atob(auth.slice(6)).split(':');
    if (u === user && rest.join(':') === pass) return; // allow
  }
  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Pilot demo", charset="UTF-8"' },
  });
}
