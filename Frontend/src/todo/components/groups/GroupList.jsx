export default function GroupList({
  items,
  pagination,
  loading = false,
  onPageChange,
  onEdit,
  onDelete,
  deletingId,
}) {
  const currentPage = pagination?.page || 1;
  const pageLimit = pagination?.limit || 10;
  const totalItems = pagination?.total || 0;
  const totalPages = Math.max(Math.ceil(totalItems / pageLimit), 1);

  function handleSelectPage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage || loading) {
      return;
    }
    onPageChange(nextPage);
  }

  if (loading) {
    return <p className="text-secondary" role="status">Memuat daftar grup...</p>;
  }

  if (items.length === 0) {
    return <p className="alert alert-light border mb-0">Belum ada grup yang cocok dengan pencarian.</p>;
  }

  return (
    <>
      <div className="row row-cols-1 row-cols-lg-2 g-3">
        {items.map((group) => {
          const id = group._id || group.id;
          const isDeleting = deletingId === id;

          return (
            <div className="col" key={id}>
              <article className="card group-card shadow-sm">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <h3 className="card-title h5 mb-2">{group.nama}</h3>
                    <span className="badge text-bg-light border">ID pembuat: {group.pembuatId}</span>
                  </div>
                  <p className="card-text group-description text-secondary flex-grow-1">
                    {group.deskripsi || "Belum ada deskripsi."}
                  </p>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      type="button"
                      onClick={() => onEdit(group)}
                      disabled={Boolean(deletingId)}
                      aria-label={`Edit grup ${group.nama}`}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      type="button"
                      onClick={() => onDelete(group)}
                      disabled={Boolean(deletingId)}
                      aria-label={`Hapus grup ${group.nama}`}
                    >
                      {isDeleting ? "Menghapus..." : "Hapus"}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <nav className="group-pagination d-flex flex-wrap align-items-center justify-content-between gap-2 mt-4" aria-label="Pagination grup">
        <span className="small text-secondary">
          Halaman {currentPage} dari {totalPages} · Total {totalItems} grup
        </span>
        <div className="btn-group" role="group" aria-label="Navigasi halaman grup">
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => handleSelectPage(currentPage - 1)}
            disabled={currentPage <= 1 || loading}
          >
            Sebelumnya
          </button>
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => handleSelectPage(currentPage + 1)}
            disabled={currentPage >= totalPages || loading}
          >
            Berikutnya
          </button>
        </div>
      </nav>
    </>
  );
}
