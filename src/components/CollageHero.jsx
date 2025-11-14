import { imagesData } from "../data/images";

export default function CollageHero() {
  // pick a few images for hero
  const hero = imagesData.slice(0, 6);

  return (
    <div className="hidden md:block w-[520px]">
      <div className="collage-grid">
        <div style={{ gridColumn: "1/7", gridRow: "1/3" }} className="rounded-xl overflow-hidden shadow-soft-lg">
          <img src={hero[0].url} alt="" className="w-full h-full object-cover" />
        </div>

        <div style={{ gridColumn: "7/10", gridRow: "1/2" }} className="rounded-xl overflow-hidden">
          <img src={hero[1].url} alt="" className="w-full h-full object-cover" />
        </div>

        <div style={{ gridColumn: "10/13", gridRow: "1/2" }} className="rounded-xl overflow-hidden">
          <img src={hero[2].url} alt="" className="w-full h-full object-cover" />
        </div>

        <div style={{ gridColumn: "7/10", gridRow: "2/3" }} className="rounded-xl overflow-hidden">
          <img src={hero[3].url} alt="" className="w-full h-full object-cover" />
        </div>

        <div style={{ gridColumn: "10/13", gridRow: "2/3" }} className="rounded-xl overflow-hidden">
          <img src={hero[4].url} alt="" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
