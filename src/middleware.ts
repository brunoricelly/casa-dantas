import { defineMiddleware } from 'astro:middleware';
import { getSession } from './utils/auth';

export const onRequest = defineMiddleware(async (context, nextRaw) => {
  const next = async () => {
    const res = await nextRaw();
    if (context.url.pathname.startsWith('/admin')) res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  };
  const { pathname } = context.url;

  if (!pathname.startsWith('/admin')) {
    const res = await nextRaw();
    if (pathname.startsWith('/api/')) res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  const session = await getSession(context.cookies);
  context.locals.session = session;

  if (pathname === '/admin/login' || pathname === '/admin/login/') {
    if (session && !context.url.searchParams.get('error')) {
      return context.redirect('/admin', 302);
    }
    return next();
  }

  if (!session) {
    return context.redirect('/admin/login', 302);
  }

  if (pathname.startsWith('/admin/usuarios') && session.role !== 'administrador') {
    return context.redirect('/admin', 302);
  }

  return next();
});
