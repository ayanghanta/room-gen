"use client";

import { useState } from "react";
import DesignControlSection from "../design_page/DesignControlSection";
import DesignPreviewArea from "../design_page/DesignPreviewArea";

function DeisgnPageMainSection() {
  const [genImage, setGenImage] = useState(null);

  return (
    <div className="flex flex-1 overflow-hidden">
      <DesignPreviewArea genImage={genImage} />
      <DesignControlSection setGenImage={setGenImage} />
    </div>
  );
}

export default DeisgnPageMainSection;
