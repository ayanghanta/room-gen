"use client";

import { createContext, useContext, useReducer } from "react";

const DesignRoomContext = createContext();

const initialState = {
  baseImageUrl: "",

  customizations: {
    roomType: "",
    aesthetic: "",
    colorTone: "",
  },

  generations: [],
};

function designRoomReducer(state, action) {
  switch (action.type) {
    case "designRoom/setBaseImage":
      return {
        ...state,
        baseImageUrl: action.payload.url,
      };

    case "designRoom/updateCustomization":
      return {
        ...state,
        customizations: {
          ...state.customizations,
          ...action.payload,
        },
      };

    case "designRoom/addGeneration":
      return {
        ...state,
        generations: [...state.generations, action.payload],
      };

    case "designRoom/updateGeneration":
      console.log(action.payload);
      return {
        ...state,
        generations: state.generations.map((g) =>
          g.setId === action.payload.id
            ? {
                ...g,
                ...action.payload.data,
              }
            : g,
        ),
      };

    case "designRoom/removeGeneration":
      return {
        ...state,
        generations: state.generations.filter((g) => g.id !== action.payload),
      };

    case "designRoom/setupState":
      const lastGeneration = action.payload.generations.length
        ? action.payload.generations.at(-1)
        : null;

      return {
        ...state,
        baseImageUrl: lastGeneration ? lastGeneration.baseImage : "",
        //FIXME:
        customizations: lastGeneration
          ? state.customizations
          : state.customizations,
        generations: action.payload.generations,
      };

    default:
      return state;
  }
}

export function DesignRoomProvider({ children }) {
  const [state, dispatch] = useReducer(designRoomReducer, initialState);
  console.log(state);

  return (
    <DesignRoomContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </DesignRoomContext.Provider>
  );
}

export function useDesignRoom() {
  const context = useContext(DesignRoomContext);

  if (!context) {
    throw new Error("useDesignRoom must be used within UserProvider");
  }

  return context;
}
