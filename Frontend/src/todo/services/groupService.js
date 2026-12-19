// TODO: Integrasikan GET /groups, GET /groups/:id, POST /groups, filter, dan pagination.
const BASE_URL = (import.meta.env?.VITE_API_URL || "http://localhost:3000").replace(/\/+$/, "");
const GROUPS_ENDPOINT = `${BASE_URL}/groups`;

function buildErrorMessage(payload, fallbackMessage) {
  if (payload && typeof payload === "object" && typeof payload.message === "string" && payload.message.trim()) {
    return payload.message;
  }
  return fallbackMessage;
}

async function parseJsonSafe(response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function buildGroupsQuery(params = {}) {
  const {
    nama,
    pembuatId,
    page,
    limit,
    sort,
    order,
    fields,
  } = params;

  const query = new URLSearchParams();

  if (typeof nama === "string" && nama.trim() !== "") {
    query.set("nama", nama.trim());
  }

  if (pembuatId !== undefined && pembuatId !== null && String(pembuatId).trim() !== "") {
    query.set("pembuatId", String(pembuatId).trim());
  }

  if (page !== undefined && page !== null && page !== "") {
    query.set("page", String(page));
  }

  if (limit !== undefined && limit !== null && limit !== "") {
    query.set("limit", String(limit));
  }

  if (typeof sort === "string" && sort.trim() !== "") {
    query.set("sort", sort.trim());
  }

  if (typeof order === "string" && order.trim() !== "") {
    query.set("order", order.trim());
  }

  if (Array.isArray(fields) && fields.length > 0) {
    query.set("fields", fields.join(","));
  } else if (typeof fields === "string" && fields.trim() !== "") {
    query.set("fields", fields.trim());
  }

  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
}

/**
 * Mengambil daftar grup dari GET /groups dengan dukungan filter, pagination, sorting, dan projection.
 */
export async function getGroups(params = {}) {
  const queryString = buildGroupsQuery(params);
  const response = await fetch(`${GROUPS_ENDPOINT}${queryString}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  const payload = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(buildErrorMessage(payload, "Gagal mengambil daftar grup."));
  }

  const data = Array.isArray(payload?.data) ? payload.data : [];
  const page = typeof payload?.page === "number" ? payload.page : Number(params.page) || 1;
  const limit = typeof payload?.limit === "number" ? payload.limit : Number(params.limit) || 10;
  const total = typeof payload?.total === "number" ? payload.total : data.length;

  return {
    data,
    page,
    limit,
    total,
  };
}

/**
 * Mengambil detail satu grup berdasarkan ID dari GET /groups/:id.
 */
export async function getGroupById(id) {
  if (!id || String(id).trim() === "") {
    throw new Error("ID grup wajib diisi.");
  }

  const encodedId = encodeURIComponent(String(id).trim());
  const response = await fetch(`${GROUPS_ENDPOINT}/${encodedId}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  const payload = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(buildErrorMessage(payload, "Gagal mengambil detail grup."));
  }

  return payload;
}

/**
 * Menambahkan grup baru ke POST /groups dengan field wajib nama dan pembuatId.
 */
export async function createGroup({ nama, pembuatId }) {
  const trimmedNama = typeof nama === "string" ? nama.trim() : "";
  const parsedPembuatId = Number(pembuatId);

  if (!trimmedNama) {
    throw new Error("Nama grup wajib diisi.");
  }

  if (pembuatId === undefined || pembuatId === null || String(pembuatId).trim() === "" || Number.isNaN(parsedPembuatId)) {
    throw new Error("Pembuat ID wajib diisi berupa angka valid.");
  }

  const response = await fetch(GROUPS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      nama: trimmedNama,
      pembuatId: parsedPembuatId,
    }),
  });

  const payload = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(buildErrorMessage(payload, "Gagal menambahkan grup baru."));
  }

  return payload;
}

const groupService = {
  getGroups,
  getGroupById,
  createGroup,
};

export default groupService;