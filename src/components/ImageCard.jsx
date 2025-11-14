import { useState } from "react";

export default function ImageCard({ img }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full overflow-hidden rounded-xl">

      {!loaded && (
        <div className="w-full h-[300px] bg-gray-200 animate-pulse rounded-xl" />
      )}

      <img
        src={img.url}
        alt=""
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`
          w-full h-auto object-cover transition-transform duration-700 
          ${loaded ? "scale-100" : "scale-105"} 
          group-hover:scale-110
        `}
      />
    </div>
  );
}
