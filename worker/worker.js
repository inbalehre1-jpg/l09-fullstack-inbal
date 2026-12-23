const DISHES = {
  "1": {
    id: 1,
    name: "Pasta Pesto",
    containsNuts: true,
    message_he: "פסטה פסטו — שימו לב, המנה מכילה אגוזים.",
  },
  "2": {
    id: 2,
    name: "Margherita Pizza",
    containsNuts: false,
    message_he: "פיצה מרגריטה — המנה אינה מכילה אגוזים.",
  },
  "3": {
    id: 3,
    name: "Caesar Salad",
    containsNuts: false,
    message_he: "סלט קיסר — המנה אינה מכילה אגוזים.",
  },
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const dishParam = url.searchParams.get("dish");

    if (dishParam !== null && Object.hasOwn(DISHES, dishParam)) {
      return jsonResponse(DISHES[dishParam]);
    }

    return jsonResponse(Object.values(DISHES));
  },
};
