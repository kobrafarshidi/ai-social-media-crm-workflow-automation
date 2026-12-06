
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase environment variables are missing.");
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const claimsResult = await supabase.auth.getClaims();

  const claims = claimsResult.data?.claims;
  const userId = claims?.sub;

  const pathname = request.nextUrl.pathname;

  // Public routes: authentication is not required.
  const publicRoutes = [
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
    "/auth/callback",
  ];

  const isPublicRoute = publicRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  function redirectWithCookies(url: URL) {
    const response = NextResponse.redirect(url);

    supabaseResponse.cookies.getAll().forEach(
      ({ name, value, ...options }) => {
        response.cookies.set(name, value, options);
      }
    );

    return response;
  }

  // Protect all pages except public routes.
  if (!isPublicRoute) {
    // A valid authenticated user is required.
    if (claimsResult.error || !userId) {
      return redirectWithCookies(
        new URL("/login", request.url)
      );
    }

    // Only admin users can access the dashboard.
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (error || profile?.role !== "admin") {
      return redirectWithCookies(
        new URL("/login?error=unauthorized", request.url)
      );
    }
  }

  return supabaseResponse;
}
