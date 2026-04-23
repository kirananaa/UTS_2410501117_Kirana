export default function Filter({ setKategori }) {
  return (
    <select onChange={(e) => setKategori(e.target.value)}>
      <option value="">Semua</option>
      <option value="makanan">Makanan</option>
      <option value="minuman">Minuman</option>
    </select>
  );
}