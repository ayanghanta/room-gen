"use client";

import { useEffect, useRef } from "react";
import { useDesignRoom } from "@/lib/context/DesignsRoomContext"; // Ensure path matches your setup

export default function DesignRoomStateInitializer({ initialData }) {
  const { dispatch } = useDesignRoom();
  const isInitialized = useRef(false);

  useEffect(() => {
    if (!isInitialized.current && initialData) {
      dispatch({
        type: "designRoom/setupState",
        payload: initialData,
      });

      isInitialized.current = true;
    }
  }, [initialData, dispatch]);

  return null;
}
