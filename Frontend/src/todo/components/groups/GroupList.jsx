// TODO: Tampilkan hasil GET /groups dan pagination; tangani loading, kosong, dan error.
import { useEffect, useState } from "react";

export default function GroupList({
  items,
  pagination,
  loading: externalLoading,
  error: externalError,
  refreshTrigger = 0,
  limit = 10,
  onFetchGroups,
  onPageChange,
}) {
  const [groups, setGroups] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    limit,
    total: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isControlled = Array.isArray(items);
  const displayedGroups = isControlled ? items : groups;
  const currentPage = isControlled ? pagination?.page || 1 : pageInfo.page;
  const pageLimit = isControlled ? pagination?.limit || limit : pageInfo.limit;
  const totalItems = isControlled ? pagination?.total || 0 : pageInfo.total;
  const totalPages = Math.max(Math.ceil(totalItems / pageLimit), 1);

  const activeLoading = typeof externalLoading === "boolean" ? externalLoading : isLoading;
  const activeError = typeof externalError === "string" ? externalError : errorMessage;

  async function loadGroups(targetPage = 1) {
    if (isControlled) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      let result = null;

      if (typeof onFetchGroups === "function") {
        result = await onFetchGroups({ page: targetPage, limit: pageLimit });
      } else {
        const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
        const params = new URLSearchParams({
          page: String(targetPage),
          limit: String(pageLimit),
        });

        const response = await fetch(`${baseUrl}/groups?${params.toString()}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Gagal memuat daftar grup.");
        }

        result = data;
      }

      const list = Array.isArray(result) ? result : result?.data || [];
      setGroups(list);
      setPageInfo({
        page: result?.page || targetPage,
        limit: result?.limit || pageLimit,
        total: typeof result?.total === "number" ? result.total : list.length,
      });
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat mengambil data grup.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!isControlled) {
      loadGroups(pageInfo.page);
    }
  }, [refreshTrigger, pageInfo.page, isControlled]);

  function handleSelectPage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage || activeLoading) {
      return;
    }

    if (isControlled) {
      if (typeof onPageChange === "function") {
        onPageChange(nextPage);
      }
    } else {
      setPageInfo((prev) => ({ ...prev, page: nextPage }));
    }
  }

  return (
    <div>
      {activeLoading && <p>Memuat daftar grup...</p>}

      {!activeLoading && activeError && (
        <div role="alert">
          <p>{activeError}</p>
          {!isControlled && (
            <button type="button" onClick={() => loadGroups(currentPage)}>
              Coba Lagi
            </button>
          )}
        </div>
      )}

      {!activeLoading && !activeError && displayedGroups.length === 0 && (
        <p>Belum ada data grup yang tersedia.</p>
      )}

      {!activeLoading && !activeError && displayedGroups.length > 0 && (
        <>
          <ul>
            {displayedGroups.map((group) => (
              <li key={group._id || group.id}>
                <strong>{group.nama}</strong> — Pembuat ID: {group.pembuatId}
              </li>
            ))}
          </ul>

          <div>
            <button
              type="button"
              onClick={() => handleSelectPage(currentPage - 1)}
              disabled={currentPage <= 1 || activeLoading}
            >
              Sebelumnya
            </button>

            <span>
              Halaman {currentPage} dari {totalPages} (Total: {totalItems})
            </span>

            <button
              type="button"
              onClick={() => handleSelectPage(currentPage + 1)}
              disabled={currentPage >= totalPages || activeLoading}
            >
              Berikutnya
            </button>
          </div>
        </>
      )}
    </div>
  );
}