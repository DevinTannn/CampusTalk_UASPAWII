import { useState } from "react";
import { createGroup } from "../../services/groupService";

export default function GroupForm({ onCreate, onSuccess, isSubmitting = false }) {
  const [nama, setNama] = useState("");
  const [pembuatId, setPembuatId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    const trimmedNama = nama.trim();
    const parsedPembuatId = Number(pembuatId);

    // Validasi awal di sisi klien sebelum kirim ke POST /groups
    if (!trimmedNama) {
      setErrorMessage("Nama grup wajib diisi.");
      return;
    }

    if (!pembuatId || Number.isNaN(parsedPembuatId) || parsedPembuatId <= 0) {
      setErrorMessage("Pembuat ID wajib diisi berupa angka valid.");
      return;
    }

    const payload = {
      nama: trimmedNama,
      pembuatId: parsedPembuatId,
    };

    try {
      let createdGroup = null;

      // Jika parent (GroupsPage / groupService) menyediakan fungsi submit (misal POST /groups)
      if (typeof onCreate === "function") {
        createdGroup = await onCreate(payload);
      } else {
        createdGroup = await createGroup(payload);
      }

      // Reset form setelah berhasil ditambahkan (status 201)
      setNama("");
      setPembuatId("");

      if (typeof onSuccess === "function") {
        onSuccess(createdGroup);
      }
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat menyimpan grup.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="group-nama">Nama Grup</label>
        <input
          id="group-nama"
          name="nama"
          type="text"
          placeholder="Contoh: Kelompok Belajar Mandiri"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      <div>
        <label htmlFor="group-pembuat-id">Pembuat ID</label>
        <input
          id="group-pembuat-id"
          name="pembuatId"
          type="number"
          min="1"
          step="1"
          placeholder="Contoh: 1"
          value={pembuatId}
          onChange={(e) => setPembuatId(e.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      {errorMessage && (
        <p role="alert">
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Menyimpan..." : "Tambah Grup"}
      </button>
    </form>
  );
}