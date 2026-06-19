"use client";

import Image from "next/image";
import { galleries } from "@/data/content";
import { useGallery } from "./GalleryProvider";

export default function Galeria() {
  const { openGallery } = useGallery();
  const photos = galleries.salon ?? [];

  return (
    <section className="pad dining" id="galeria">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow reveal">Nuestro espacio</p>
            <h2 className="reveal d1">Galería</h2>
          </div>
          <p className="reveal d2">
            Recorre el salón, los jardines y la terraza. Imagina aquí tu próximo
            evento. Da clic en cualquier foto para verla en grande.
          </p>
        </div>
        <div className="grid-dining">
          {photos.map((p, i) => (
            <article key={p.src} className={"dish reveal" + (i ? " d" + (i % 4) : "")}>
              <div
                className="ph"
                style={{ cursor: "pointer" }}
                onClick={() => openGallery("salon")}
              >
                <Image
                  className="cover"
                  src={p.src}
                  alt={p.cap}
                  fill
                  sizes="(max-width:920px) 100vw, 33vw"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
