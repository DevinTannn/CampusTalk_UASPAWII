import { useCallback, useEffect, useState } from "react";
import GroupForm from "../components/groups/GroupForm";
import GroupList from "../components/groups/GroupList";
import { createGroup, deleteGroup, getGroups, updateGroup } from "../services/groupService";

const DEFAULT_LIMIT = 10;

export default function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
  });
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingGroup, setEditingGroup] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchGroups = useCallback(async (
    targetPage = 1,
    targetLimit = DEFAULT_LIMIT,
    targetSearch = "",
    showLoading = true,
  ) => {
    if (showLoading) {
      setIsLoading(true);
      setErrorMessage("");
    }

    try {
      const result = await getGroups({
        page: targetPage,
        limit: targetLimit,
        nama: targetSearch,
      });
      setGroups(result.data);
      setPagination({
        page: result.page,
        limit: result.limit,
        total: result.total,
      });
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat mengambil daftar grup.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) {
        fetchGroups(1, DEFAULT_LIMIT, "", false);
      }
    });

    return () => {
      active = false;
    };
  }, [fetchGroups]);

  async function handleCreateGroup(payload) {
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const data = await createGroup(payload);
      setSuccessMessage(`Grup "${data.nama || payload.nama}" berhasil ditambahkan.`);
      await fetchGroups(1, pagination.limit, searchTerm);
      return data;
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat menyimpan grup.");
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleUpdateGroup(id, payload) {
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const data = await updateGroup(id, payload);
      setEditingGroup(null);
      setSuccessMessage(`Grup "${data.nama}" berhasil diperbarui.`);
      await fetchGroups(pagination.page, pagination.limit, searchTerm);
      return data;
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat memperbarui grup.");
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteGroup(group) {
    const confirmed = window.confirm(`Hapus grup "${group.nama}"? Tindakan ini tidak dapat dibatalkan.`);
    if (!confirmed) return;

    setDeletingId(group._id || group.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await deleteGroup(group._id || group.id);
      setSuccessMessage(`Grup "${group.nama}" berhasil dihapus.`);
      const targetPage = groups.length === 1 && pagination.page > 1
        ? pagination.page - 1
        : pagination.page;
      await fetchGroups(targetPage, pagination.limit, searchTerm);
      if (editingGroup?._id === group._id) {
        setEditingGroup(null);
      }
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat menghapus grup.");
    } finally {
      setDeletingId(null);
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    const nextSearch = searchInput.trim();
    setSearchTerm(nextSearch);
    setSuccessMessage("");
    fetchGroups(1, pagination.limit, nextSearch);
  }

  function handleClearSearch() {
    setSearchInput("");
    setSearchTerm("");
    fetchGroups(1, pagination.limit, "");
  }

  function handlePageChange(nextPage) {
    fetchGroups(nextPage, pagination.limit, searchTerm);
  }

  function handleRetry() {
    fetchGroups(pagination.page, pagination.limit, searchTerm);
  }

  return (
    <section>
      <header className="mb-4">
        <h1 className="h2 mb-1">Manajemen Grup CampusTalk</h1>
        <p className="text-secondary mb-0">Buat, cari, dan kelola grup belajar.</p>
      </header>

      {successMessage && <p className="alert alert-success" role="status">{successMessage}</p>}

      {errorMessage && (
        <div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2" role="alert">
          <span>{errorMessage}</span>
          <button className="btn btn-sm btn-outline-danger" type="button" onClick={handleRetry}>
            Muat ulang
          </button>
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h2 className="h5 mb-3">{editingGroup ? "Edit grup" : "Tambah grup"}</h2>
          <GroupForm
            key={editingGroup?._id || "create-group"}
            group={editingGroup}
            onCreate={handleCreateGroup}
            onUpdate={handleUpdateGroup}
            onCancel={() => setEditingGroup(null)}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>

      <section aria-labelledby="group-list-heading">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
          <div>
            <h2 id="group-list-heading" className="h4 mb-1">Daftar grup</h2>
            <p className="text-secondary mb-0">Kelola grup yang tersedia.</p>
          </div>

        </div>

        <div className="card border-0 shadow-sm mb-3">
          <div className="card-body">
            <form className="input-group group-search" onSubmit={handleSearch} role="search">
              <label className="visually-hidden" htmlFor="group-search">Cari nama grup</label>
              <span className="input-group-text" aria-hidden="true">Cari grup</span>
              <input
                className="form-control"
                id="group-search"
                type="search"
                placeholder="Ketik nama grup..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">Cari</button>
              {searchTerm && (
                <button className="btn btn-outline-secondary" type="button" onClick={handleClearSearch}>
                  Reset
                </button>
              )}
            </form>
          </div>
        </div>

        <GroupList
          items={groups}
          pagination={pagination}
          loading={isLoading}
          deletingId={deletingId}
          onPageChange={handlePageChange}
          onEdit={setEditingGroup}
          onDelete={handleDeleteGroup}
        />
      </section>
    </section>
  );
}
