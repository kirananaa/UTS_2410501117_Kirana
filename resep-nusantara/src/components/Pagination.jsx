export default function Pagination({ page, setPage, totalPage }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <span> Halaman {page} </span>

      <button disabled={page === totalPage} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}