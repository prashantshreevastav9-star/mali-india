import { checkRateLimit, cleanupExpiredD1State } from './db';
import { syncGmbAndNotify } from './gmb';
import {
  applySecurityHeaders,
  createFormChallengeToken,
  verifyWriteOrigin,
} from './guard';
import { errorResponse, jsonResponse } from './http';
import {
  handleAdminDeleteBooking,
  handleAdminDeleteEnquiry,
  handleAdminDeleteOrder,
  handleAdminLogin,
  handleAdminOverview,
  handleAdminReviewAction,
  handleAdminUpdateBooking,
  handleAdminUpdateEnquiry,
  handleAdminUpdateGmbSettings,
  handleAdminUpdateOrder,
  handleAdminUpdatePaymentSettings,
  handleAdminUpdateSocialStats,
} from './routes/admin';
import {
  handleAdminCreateExpense,
  handleAdminCreateGrowthLog,
  handleAdminCreateTask,
  handleAdminDeleteExpense,
  handleAdminDeleteGrowthLog,
  handleAdminDeleteTask,
  handleAdminUpdateTask,
  handleAdminUpsertCatalogNote,
} from './routes/dashboard';
import {
  handleBookedSlots,
  handleCreateBooking,
  handleCreateIndoreEnquiry,
  handleCreateOrder,
  handleCreateReview,
  handleGetPaymentConfig,
  handleGetReviews,
  handleGetSocialStats,
  handleHealth,
  handlePaymentStatusCheck,
  handlePaymentSubmitUtr,
  handleTrackOrder,
} from './routes/public';
import {
  applyEdgeSeoToHtml,
  buildLlmsTxt,
  buildMerchantCenterXmlFeed,
  normalizeAppRoute,
  VALID_APP_ROUTES,
} from '../src/data/seo';
import type { Env } from './types';

function matchPrefixId(pathname: string, prefix: string): string | null {
  if (!pathname.startsWith(prefix)) return null;
  const id = decodeURIComponent(pathname.slice(prefix.length)).trim();
  if (!id || id.includes('/')) return null;
  return id;
}

async function routeApiRequest(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const url = new URL(request.url);
  const { pathname } = url;
  const { method } = request;

  // Public APIs
  if (pathname === '/api/health' && method === 'GET') {
    return handleHealth(env);
  }
  if (pathname === '/api/form-token' && method === 'GET') {
    const rl = await checkRateLimit(env.DB, 'form-token', request, 60, 10 * 60 * 1000);
    if (!rl.allowed) {
      return errorResponse(`Too many requests. Please wait ${rl.retryAfterSec}s.`, 429);
    }
    return jsonResponse({ ok: true, ...(await createFormChallengeToken(env)) });
  }
  if ((method === 'POST' || method === 'PATCH' || method === 'DELETE') && !verifyWriteOrigin(request)) {
    return errorResponse('Cross-origin write request blocked for security.', 403);
  }
  if (pathname === '/api/orders' && method === 'POST') {
    return handleCreateOrder(request, env, ctx);
  }
  if (pathname === '/api/orders/track' && method === 'GET') {
    return handleTrackOrder(request, url, env);
  }
  if (pathname === '/api/bookings/slots' && method === 'GET') {
    return handleBookedSlots(url, env);
  }
  if (pathname === '/api/bookings' && method === 'POST') {
    return handleCreateBooking(request, env, ctx);
  }
  if (pathname === '/api/indore-enquiries' && method === 'POST') {
    return handleCreateIndoreEnquiry(request, env, ctx);
  }
  if (pathname === '/api/reviews' && method === 'GET') {
    return handleGetReviews(env);
  }
  if (pathname === '/api/reviews' && method === 'POST') {
    return handleCreateReview(request, env, ctx);
  }
  if (pathname === '/api/social-stats' && method === 'GET') {
    return handleGetSocialStats(env);
  }
  if (pathname === '/api/payment-config' && method === 'GET') {
    return handleGetPaymentConfig(env);
  }
  if (pathname === '/api/payments/status' && method === 'GET') {
    return handlePaymentStatusCheck(request, url, env, ctx);
  }
  if (pathname === '/api/payments/submit-utr' && method === 'POST') {
    return handlePaymentSubmitUtr(request, env, ctx);
  }

  // Admin APIs (Protected by ADMIN_PASSWORD HMAC session)
  if (pathname === '/api/admin/login' && method === 'POST') {
    return handleAdminLogin(request, env);
  }
  if (pathname === '/api/admin/overview' && method === 'GET') {
    return handleAdminOverview(request, env);
  }
  if (pathname === '/api/admin/social-stats' && method === 'POST') {
    return handleAdminUpdateSocialStats(request, env);
  }
  if (pathname === '/api/admin/gmb-settings' && method === 'POST') {
    return handleAdminUpdateGmbSettings(request, env);
  }
  if (pathname === '/api/admin/payment-settings' && method === 'POST') {
    return handleAdminUpdatePaymentSettings(request, env);
  }

  const orderId = matchPrefixId(pathname, '/api/admin/orders/');
  if (orderId) {
    if (method === 'PATCH') return handleAdminUpdateOrder(orderId, request, env);
    if (method === 'DELETE') return handleAdminDeleteOrder(orderId, request, env);
  }

  const bookingId = matchPrefixId(pathname, '/api/admin/bookings/');
  if (bookingId) {
    if (method === 'PATCH') return handleAdminUpdateBooking(bookingId, request, env);
    if (method === 'DELETE') return handleAdminDeleteBooking(bookingId, request, env);
  }

  const enquiryId = matchPrefixId(pathname, '/api/admin/indore-enquiries/');
  if (enquiryId) {
    if (method === 'PATCH') return handleAdminUpdateEnquiry(enquiryId, request, env);
    if (method === 'DELETE') return handleAdminDeleteEnquiry(enquiryId, request, env);
  }

  const reviewId = matchPrefixId(pathname, '/api/admin/reviews/');
  if (reviewId && (method === 'PATCH' || method === 'DELETE')) {
    return handleAdminReviewAction(reviewId, request, env);
  }

  // Personal Founder Command Center APIs (all ADMIN_PASSWORD protected)
  if (pathname === '/api/admin/expenses' && method === 'POST') {
    return handleAdminCreateExpense(request, env);
  }
  const expenseId = matchPrefixId(pathname, '/api/admin/expenses/');
  if (expenseId && method === 'DELETE') {
    return handleAdminDeleteExpense(expenseId, request, env);
  }

  if (pathname === '/api/admin/tasks' && method === 'POST') {
    return handleAdminCreateTask(request, env);
  }
  const taskId = matchPrefixId(pathname, '/api/admin/tasks/');
  if (taskId) {
    if (method === 'PATCH') return handleAdminUpdateTask(taskId, request, env);
    if (method === 'DELETE') return handleAdminDeleteTask(taskId, request, env);
  }

  if (pathname === '/api/admin/growth-logs' && method === 'POST') {
    return handleAdminCreateGrowthLog(request, env);
  }
  const growthLogId = matchPrefixId(pathname, '/api/admin/growth-logs/');
  if (growthLogId && method === 'DELETE') {
    return handleAdminDeleteGrowthLog(growthLogId, request, env);
  }

  if (pathname === '/api/admin/catalog-notes' && method === 'POST') {
    return handleAdminUpsertCatalogNote(request, env);
  }

  return errorResponse('API endpoint not found.', 404);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await routeApiRequest(request, env, ctx);
      } catch (err) {
        console.error('Unhandled worker API error:', url.pathname, err);
        return errorResponse('Unexpected server error. Please try again shortly.', 500);
      }
    }

    // Canonical single-hop 301 redirect: enforce https, apex maliindia.com, and strip trailing slashes.
    // Check cf-visitor so we never loop behind Cloudflare edge regardless of SSL mode.
    const isApexOrWww = url.hostname === 'maliindia.com' || url.hostname === 'www.maliindia.com';
    const cfVisitor = request.headers.get('cf-visitor') || '';
    const isVisitorHttp = cfVisitor ? cfVisitor.includes('"scheme":"http"') : url.protocol === 'http:';
    const hasTrailingSlash = url.pathname.length > 1 && url.pathname.endsWith('/');
    if (
      (isApexOrWww && (url.hostname === 'www.maliindia.com' || isVisitorHttp)) ||
      hasTrailingSlash
    ) {
      const targetOrigin = isApexOrWww ? 'https://maliindia.com' : url.origin;
      const trimmedPath = hasTrailingSlash ? url.pathname.replace(/\/+$/, '') || '/' : url.pathname;
      const targetUrl = `${targetOrigin}${trimmedPath}${url.search}`;
      if (targetUrl !== request.url) {
        return Response.redirect(targetUrl, 301);
      }
    }

    const method = request.method;
    if ((method === 'GET' || method === 'HEAD') && url.pathname === '/merchant-feed.xml') {
      const feedOrigin = isApexOrWww ? 'https://maliindia.com' : url.origin;
      const feedXml = buildMerchantCenterXmlFeed(feedOrigin);
      const feedRes = new Response(method === 'HEAD' ? null : feedXml, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
        },
      });
      return applySecurityHeaders(feedRes, false);
    }

    if ((method === 'GET' || method === 'HEAD') && url.pathname === '/llms.txt') {
      const llmsOrigin = isApexOrWww ? 'https://maliindia.com' : url.origin;
      const llmsTxt = buildLlmsTxt(llmsOrigin);
      const llmsRes = new Response(method === 'HEAD' ? null : llmsTxt, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
        },
      });
      return applySecurityHeaders(llmsRes, false);
    }

    const candidateRoute = normalizeAppRoute(url.pathname);
    const isExactAppRoute =
      url.pathname === '/' ||
      (VALID_APP_ROUTES.has(candidateRoute) && candidateRoute === url.pathname);

    if ((method === 'GET' || method === 'HEAD') && isExactAppRoute) {
      const assetReq = new Request(new URL('/index.html', url).toString(), {
        method: 'GET',
        headers: request.headers,
      });
      const baseRes = await env.ASSETS.fetch(assetReq);
      if (baseRes.ok) {
        const rawHtml = await baseRes.text();
        const seoHtml = applyEdgeSeoToHtml(rawHtml, request.url);
        const headers = new Headers(baseRes.headers);
        headers.set('Content-Type', 'text/html; charset=utf-8');
        headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
        const baseResHtml = new Response(method === 'HEAD' ? null : seoHtml, {
          status: 200,
          headers,
        });
        return applySecurityHeaders(baseResHtml, true);
      }
    }

    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404 && (method === 'GET' || method === 'HEAD')) {
      const notFoundHtmlRes = await env.ASSETS.fetch(new Request(new URL('/404.html', url).toString(), { method: 'GET' }));
      if (notFoundHtmlRes.ok) {
        const nfBody = method === 'HEAD' ? null : await notFoundHtmlRes.text();
        const nfRes = new Response(nfBody, {
          status: 404,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
          },
        });
        return applySecurityHeaders(nfRes, true);
      }
    }
    const isHtmlAsset = (assetRes.headers.get('content-type') ?? '').includes('text/html');
    return applySecurityHeaders(assetRes, isHtmlAsset);
  },

  async scheduled(
    _controller: ScheduledController,
    env: Env,
    ctx: ExecutionContext
  ): Promise<void> {
    ctx.waitUntil(Promise.all([syncGmbAndNotify(env), cleanupExpiredD1State(env.DB)]));
  },
} satisfies ExportedHandler<Env>;
