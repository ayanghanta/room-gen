"use client";

import DesignControlSection from "../design_page/DesignControlSection";
import { DesignRoomProvider } from "@/lib/context/DesignsRoomContext";
import DesignPreviewArea from "../design_page/DesignPreviewArea";

function DeisgnPageMainSection({ designId }) {
  // set to the context

  return (
    <div className="flex flex-1 overflow-hidden">
      <DesignRoomProvider>
        <DesignPreviewArea />
        <DesignControlSection designId={designId} />
      </DesignRoomProvider>
    </div>
  );
}

export default DeisgnPageMainSection;
