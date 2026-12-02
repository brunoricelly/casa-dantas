import { defineMiddleware } from 'astro:middleware';
import { getSession } from './utils/auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  if (!pathname.startsWith('/admin')) {
    return next();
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
