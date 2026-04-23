import { useState } from "react";

export default function ModalForm({ closeModal, refreshData }) {
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("makanan");
  const [bahan, setBahan] = useState([""]);
  const [langkah, setLangkah] = useState([""]);

  const handleSubmit = () => {
    if (!nama) return alert("Isi nama");

    fetch("http://localhost/api/resep.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nama,
        kategori,
        bahan,
        langkah
      })
    })
      .then(res => res.json())
      .then(() => {
        alert("Berhasil!");
        refreshData();
        closeModal();
      });
  };

  return (
    <div className="modal" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <h2 className="modal-title">Tambah Resep</h2>

        {/* NAMA */}
        <label>Nama Resep</label>
        <input
          placeholder="Contoh: Nasi Goreng"
          onChange={e => setNama(e.target.value)}
        />

        {/* KATEGORI */}
        <label>Kategori</label>
        <select onChange={e => setKategori(e.target.value)}>
          <option value="makanan">Makanan</option>
          <option value="minuman">Minuman</option>
        </select>

        {/* BAHAN */}
        <label>Bahan</label>
        {bahan.map((b, i) => (
          <div key={i} className="input-group">
            <input
              placeholder={`Bahan ${i + 1}`}
              onChange={e => {
                const arr = [...bahan];
                arr[i] = e.target.value;
                setBahan(arr);
              }}
            />
          </div>
        ))}
        <button
          className="btn-secondary"
          onClick={() => setBahan([...bahan, ""])}
        >
          + Tambah Bahan
        </button>

        {/* LANGKAH */}
        <label>Langkah</label>
        {langkah.map((l, i) => (
          <div key={i} className="input-group">
            <input
              placeholder={`Langkah ${i + 1}`}
              onChange={e => {
                const arr = [...langkah];
                arr[i] = e.target.value;
                setLangkah(arr);
              }}
            />
          </div>
        ))}
        <button
          className="btn-secondary"
          onClick={() => setLangkah([...langkah, ""])}
        >
          + Tambah Langkah
        </button>

        {/* ACTION */}
        <div className="modal-actions">
          <button className="btn-primary" onClick={handleSubmit}>
            Simpan
          </button>
          <button className="btn-cancel" onClick={closeModal}>
            Batal
          </button>
        </div>

      </div>
    </div>
  );
}