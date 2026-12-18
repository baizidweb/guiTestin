export async function GET() {
  return Response.json({
    success: true,
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
}
