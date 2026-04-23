import AccordionLangkah from "./AccordionLangkah";

export default function ResepCard({ resep }) {
  return (
    <div className="card">
      <h3>{resep.nama}</h3>

      {/* tampilkan bahan */}
      <p><b>Bahan:</b></p>
      <ul>
        {resep.bahan?.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      {/* accordion langkah */}
      <AccordionLangkah langkah={resep.langkah || []} />
    </div>
  );
}