"use client";

import { useState } from "react";
import DesignControlSection from "../design_page/DesignControlSection";
import DesignPreviewArea from "../design_page/DesignPreviewArea";
import { generateDesignSet } from "@/utils/helper";

function DeisgnPageMainSection() {
  const [genImage, setGenImage] = useState([]);

  function hadleSetImage(image) {
    const designSet = generateDesignSet({ image });
    setGenImage((prev) => [...prev, designSet]);

    return designSet.setId;
  }

  function updateGenImageSet({ setId, imageUrl }) {
    setGenImage((prev) =>
      prev.map((s) => {
        if (s.setId === setId) {
          s.image = imageUrl;
        }
        return s;
      }),
    );
  }

  console.log(genImage);

  return (
    <div className="flex flex-1 overflow-hidden">
      <DesignPreviewArea genImages={genImage} />
      <DesignControlSection
        setGenImage={hadleSetImage}
        updateGenImageSet={updateGenImageSet}
      />
    </div>
  );
}

export default DeisgnPageMainSection;
