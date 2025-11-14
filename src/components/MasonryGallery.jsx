import { useState, useEffect } from "react";
import ImageCard from "./ImageCard";
import ImageModal from "./ImageModal";

export default function MasonryGallery({ images }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Masonry columns */}
      <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-4 p-2">
        {images.map((img) => (
          <div key={img.id} className="mb-4 break-inside-avoid rounded-xl overflow-hidden" onClick={() => setSelected(img)}>
            <ImageCard img={img} />
          </div>
        ))}
      </div>

      {selected && <ImageModal img={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
