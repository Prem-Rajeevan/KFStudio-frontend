import { useState } from "react";
import { imagesData } from "../data/images";
import ImageCard from "../components/ImageCard";
import ImageModal from "../components/ImageModal";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="p-4 sm:p-6">
      <h2 className="text-2xl font-bold mb-6">Gallery</h2>

      {/* Masonry layout */}
      <div className="columns-2 sm:columns-3 md:columns-4 gap-4">
        {imagesData.map((img) => (
          <div
            key={img.id}
            className="mb-4 break-inside-avoid group cursor-pointer"
            onClick={() => setSelected(img)}
          >
            <ImageCard img={img} />
          </div>
        ))}
      </div>

      {selected && <ImageModal img={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
