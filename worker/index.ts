import { errorResponse } from './http';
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
  handleBookedSlots,
  handleCreateBooking,
  handleCreateIndoreEnquiry,
  handleCreateOrder,
  handleCreateReview,
  handleGetPaymentConfig,
  handleGetReviews,
  handleGetSocialStats,
  handleHealth,
  handleTrackOrder,
} from './routes/public';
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

  return errorResponse('API endpoint not found.', 404);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await routeApiRequest(request, env, ctx);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unexpected server error occurred.';
        return errorResponse(message, 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
