const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_PRODUCTS = new Set(["bead", "figure", "keychain"]);

function getGeneratorEndpoint() {
  return typeof process !== "undefined" ? process.env.TOYIFY_GENERATOR_API_URL : undefined;
}

export async function POST(request: Request) {
  try {
    const incoming = await request.formData();
    const image = incoming.get("image");
    const product = String(incoming.get("product") ?? "bead");
    const language = String(incoming.get("language") ?? "zh");

    if (!(image instanceof File)) {
      return Response.json({ error: "image is required" }, { status: 400 });
    }
    if (!image.type.startsWith("image/")) {
      return Response.json({ error: "only image files are supported" }, { status: 400 });
    }
    if (image.size > MAX_IMAGE_BYTES) {
      return Response.json({ error: "image must be smaller than 10 MB" }, { status: 413 });
    }
    if (!ALLOWED_PRODUCTS.has(product)) {
      return Response.json({ error: "unsupported product type" }, { status: 400 });
    }

    const endpoint = getGeneratorEndpoint();
    if (!endpoint) {
      return Response.json({
        status: "preview",
        product,
        language,
        message: "API connector is ready. Add TOYIFY_GENERATOR_API_URL to forward this request to your generator.",
      });
    }

    const payload = new FormData();
    payload.set("image", image);
    payload.set("product", product);
    payload.set("language", language);
    const apiKey = typeof process !== "undefined" ? process.env.TOYIFY_GENERATOR_API_KEY : undefined;
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
      body: payload,
    });
    const body = await upstream.text();

    return new Response(body || JSON.stringify({ status: upstream.status }), {
      status: upstream.status,
      headers: { "content-type": upstream.headers.get("content-type") ?? "application/json" },
    });
  } catch (error) {
    return Response.json({
      error: error instanceof Error ? error.message : "Toyify API request failed",
    }, { status: 500 });
  }
}
