import { useState } from "react";

export default function AccordionLangkah({ langkah = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setOpen(!open)} 
        style={{
          marginTop: "10px",
          padding: "6px 10px",
          cursor: "pointer"
        }}
      >
        {open ? "Tutup Langkah" : "Lihat Langkah"}
      </button>

      <div className={`accordion ${open ? "open" : ""}`}>
        {langkah.map((item, index) => (
          <p key={index}>- {item}</p>
        ))}
      </div>
    </div>
  );
}