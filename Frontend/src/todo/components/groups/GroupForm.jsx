import { useState } from "react";
import { createGroup, updateGroup } from "../../services/groupService";

export default function GroupForm({
  group,
  onCreate,
  onUpdate,
  onCancel,
  isSubmitting = false,
}) {
  const [nama, setNama] = useState(group?.nama || "");
  const [deskripsi, setDeskripsi] = useState(group?.deskripsi || "");
  const [pembuatId, setPembuatId] = useState(group?.pembuatId ? String(group.pembuatId) : "");
  const [errorMessage, setErrorMessage] = useState("");
  const isEditing = Boolean(group);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");

    const trimmedNama = nama.trim();
    const trimmedDeskripsi = deskripsi.trim();
    const parsedPembuatId = Number(pembuatId);

    if (!trimmedNama) {
      setErrorMessage("Nama grup wajib diisi.");
      return;
    }

    if (!isEditing && (!pembuatId || !Number.isInteger(parsedPembuatId) || parsedPembuatId <= 0)) {
      setErrorMessage("Pembuat ID wajib diisi berupa angka bulat positif.");
      return;
    }

    const payload = {
      nama: trimmedNama,
      deskripsi: trimmedDeskripsi,
    };

    try {
      if (isEditing) {
        const groupId = group._id || group.id;
        if (typeof onUpdate === "function") {
          await onUpdate(groupId, payload);
        } else {
          await updateGroup(groupId, payload);
        }
      } else {
        const createPayload = { ...payload, pembuatId: parsedPembuatId };
        if (typeof onCreate === "function") {
          await onCreate(createPayload);
        } else {
          await createGroup(createPayload);
        }
        setNama("");
        setDeskripsi("");
        setPembuatId("");
      }
    } catch (err) {
      setErrorMessage(err.message || "Terjadi kesalahan saat menyimpan grup.");
    }
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>
      <div className="col-12">
        <label className="form-label" htmlFor="group-nama">Nama grup</label>
        <input
          className="form-control"
          id="group-nama"
          name="nama"
          type="text"
          maxLength={100}
          placeholder="Contoh: Kelompok Belajar Mandiri"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="col-12">
        <label className="form-label" htmlFor="group-deskripsi">Deskripsi</label>
        <textarea
          className="form-control"
          id="group-deskripsi"
          name="deskripsi"
          rows="3"
          maxLength={500}
          placeholder="Jelaskan tujuan atau topik grup (opsional)"
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          disabled={isSubmitting}
        />
        <div className="form-text">{deskripsi.length}/500 karakter</div>
      </div>

      {!isEditing && (
        <div className="col-12">
          <label className="form-label" htmlFor="group-pembuat-id">Pembuat ID</label>
          <input
            className="form-control"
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
      )}

      {errorMessage && (
        <div className="col-12">
          <p className="alert alert-danger mb-0" role="alert">{errorMessage}</p>
        </div>
      )}

      <div className="col-12 d-flex flex-wrap gap-2">
        <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Menyimpan..." : isEditing ? "Simpan perubahan" : "Tambah grup"}
        </button>
        {isEditing && (
          <button className="btn btn-outline-secondary" type="button" onClick={onCancel} disabled={isSubmitting}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
