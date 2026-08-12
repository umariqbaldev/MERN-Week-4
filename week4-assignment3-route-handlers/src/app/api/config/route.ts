/**
 * GET /api/config
 *
 * Route handler that reads configuration from environment variables
 * (never hard-coded) and returns JSON.
 *
 * - Reads API_BASE_URL from process.env (server-only)
 * - Returns 200 with the config on success
 * - Returns 500 with a JSON error body if the variable is missing
 */
export async function GET() {
  try {
    const apiBaseUrl = process.env.API_BASE_URL;

    if (!apiBaseUrl) {
      return Response.json(
        { error: "API_BASE_URL is not configured" },
        { status: 500 }
      );
    }

    return Response.json({
      apiBaseUrl,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
