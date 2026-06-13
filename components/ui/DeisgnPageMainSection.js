"use client";

import DesignControlSection from "../design_page/DesignControlSection";
import DesignPreviewArea from "../design_page/DesignPreviewArea";

function DeisgnPageMainSection({ designId }) {
  // set to the context

  return (
    <div className="flex flex-1 overflow-hidden">
      <DesignPreviewArea />
      <DesignControlSection designId={designId} />
    </div>
  );
}

export default DeisgnPageMainSection;
