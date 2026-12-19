import { useCallback, useEffect, useState } from "react";
import GroupForm from "../components/groups/GroupForm";
import GroupList from "../components/groups/GroupList";
import { createGroup, getGroups } from "../services/groupService";

const DEFAULT_LIMIT = 10;

export default function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchGroups = useCallback(async (targetPage = 1, targetLimit = DEFAULT_LIMIT) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await getGroups({ page: targetPage, limit: targetLimit });
      const list = result.data;
      setGroups(list);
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
    fetchGroups(1, DEFAULT_LIMIT);
  }, [fetchGroups]);

  async function handleCreateGroup(payload) {
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const data = await createGroup(payload);
      setSuccessMessage(`Grup "${data.nama || payload.nama}" berhasil ditambahkan.`);
      await fetchGroups(1, pagination.limit);
      return data;
    } catch (err) {
      const message = err.message || "Terjadi kesalahan saat menyimpan grup.";
      setErrorMessage(message);
      throw new Error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handlePageChange(nextPage) {
    fetchGroups(nextPage, pagination.limit);
  }

  function handleRetry() {
    fetchGroups(pagination.page, pagination.limit);
  }

  return (
    <section>
      <header>
        <h1>Manajemen Grup CampusTalk</h1>
        <p>Buat grup baru dan lihat daftar grup yang tersimpan.</p>
      </header>

      {successMessage && (
        <p role="status">
          {successMessage}
        </p>
      )}

      {!isLoading && errorMessage && (
        <div role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={handleRetry}>
            Muat Ulang
          </button>
        </div>
      )}

      <div>
        <h2>Tambah Grup</h2>
        <GroupForm
          onCreate={handleCreateGroup}
          isSubmitting={isSubmitting}
        />
      </div>

      <hr />

      <div>
        <h2>Daftar Grup</h2>

        {isLoading && <p>Memuat daftar grup...</p>}

        {!isLoading && !errorMessage && groups.length === 0 && (
          <p>Belum ada grup. Silakan buat grup baru melalui form di atas.</p>
        )}

        {!isLoading && !errorMessage && groups.length > 0 && (
          <GroupList
            items={groups}
            pagination={pagination}
            loading={isLoading}
            error={errorMessage}
            limit={pagination.limit}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
}