"use client";

import DesignControlSection from "../design_page/DesignControlSection";
import { DesignRoomProvider } from "@/lib/context/DesignsRoomContext";

function DeisgnPageMainSection({ designId }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <DesignRoomProvider>
        {/* <DesignPreviewArea /> */}
        <DesignControlSection designId={designId} />
      </DesignRoomProvider>
    </div>
  );
}

export default DeisgnPageMainSection;
