
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next");

  // Only allow known internal destinations.
  const next =
    requestedNext === "/reset-password" ||
    requestedNext === "/"
      ? requestedNext
      : "/";

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=confirmation", origin)
    );
  }

  try {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(
        new URL("/forgot-password?error=recovery", origin)
      );
    }

    return NextResponse.redirect(
      new URL(next, origin)
    );
  } catch {
    return NextResponse.redirect(
      new URL("/forgot-password?error=recovery", origin)
    );
  }
}
