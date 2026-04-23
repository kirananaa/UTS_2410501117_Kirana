import { useEffect, useState } from "react";
import ResepCard from "../components/ResepCard";
import Filter from "../components/Filter";
import Pagination from "../components/Pagination";
import ModalForm from "../components/ModalForm";
import "../App.css";

export default function Home() {
  const [resep, setResep] = useState([]);
  const [kategori, setKategori] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const limit = 6;

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost/api/resep.php");
      const data = await res.json();

      const parsed = Array.isArray(data)
        ? data.map(item => ({
            ...item,
            bahan: JSON.parse(item.bahan),
            langkah: JSON.parse(item.langkah)
          }))
        : [];

      setResep(parsed);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [kategori]);

  const filtered = resep.filter(r =>
    kategori ? r.kategori === kategori : true
  );

  const totalPage = Math.ceil(filtered.length / limit);
  const current = filtered.slice((page - 1) * limit, page * limit);

  return (
    <div className="wrapper-full">

      <div className="header">
        <h1>🍲 Resep Nusantara</h1>
        <p className="subtitle">Resep tradisional Indonesia</p>

        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Tambah Resep
        </button>
      </div>

      <div className="filter-bar">
        <Filter setKategori={setKategori} />
      </div>

      {loading ? (
        <p className="center">Loading...</p>
      ) : current.length === 0 ? (
        <p className="center">Tidak ada data</p>
      ) : (
        <div className="container">
          {current.map((item, i) => (
            <ResepCard key={i} resep={item} />
          ))}
        </div>
      )}

      {totalPage > 1 && (
        <div className="pagination">
          <Pagination page={page} setPage={setPage} totalPage={totalPage} />
        </div>
      )}

      {showModal && (
        <ModalForm
          closeModal={() => setShowModal(false)}
          refreshData={fetchData}
        />
      )}
    </div>
  );
}