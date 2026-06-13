"use client";
import {
  ROOM_AESTHETIC_STYLES,
  ROOM_COLOR_TONES,
  ROOM_TYPES,
} from "@/utils/constants";
import { useState } from "react";
import { PiSparkleBold } from "react-icons/pi";
import DropImageFile from "./DropImageFile";
import toast from "react-hot-toast";
import { generateNewDesignAction } from "@/actions/generateNewDesignAction";
import ButtonLoader from "../buttons/ButtonLoader";
import { uploadImageToBucketAction } from "@/actions/uploadImageToBucketAction";
import { useDesignRoom } from "@/lib/context/DesignsRoomContext";
import saveGenerationAction from "@/actions/saveGenerationAction";
import { generateDesignSet } from "@/utils/helper";
import { generateNewDesignActionTesting } from "@/actions/generateNewDesignActionForTesting";

function DesignControlSection({ designId }) {
  const [baseImage, setBaseImage] = useState(null);
  const [selectedRoomType, setSelectedRoomType] = useState(ROOM_TYPES[0]);
  const [selectedRoomAesthetic, setSelectedRoomAesthetic] = useState(
    ROOM_AESTHETIC_STYLES[0],
  );
  const [selectedColorTone, setSelectedColorTone] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { state, dispatch } = useDesignRoom();

  async function handleGenerateDesign() {
    const generation = generateDesignSet({
      baseImage: state.baseImageUrl,
      customPrompt: "",
    });
    dispatch({
      type: "designRoom/addGeneration",
      payload: generation,
    });

    if (!baseImage) return toast.error("Upload Your Room Image !");
    try {
      setIsGenerating(true);
      const formData = new FormData();

      formData.set("baseImage", baseImage);
      formData.set("roomType", selectedRoomType);
      formData.set("roomAsethetic", selectedRoomAesthetic);
      formData.set("roomColorTone", selectedColorTone);

      //NOTEME: FOR TESTING USE THIS SO THE AI CREDIS DOES NOT LOOSE
      // const res = await generateNewDesignActionTesting(formData);

      //NOTEME: FOR LIVE DEMO USE THIS SO THE AI CREDIS DOES NOT LOOSE
      const res = await generateNewDesignAction(formData);

      if (!res.success) return toast.error(res.message);

      const { image: generatedBase64 } = res;

      const uploadRes = await uploadImageToBucketAction({
        base64Image: generatedBase64,
      });

      if (!uploadRes.success) return toast.error(uploadRes.message);

      dispatch({
        type: "designRoom/updateGeneration",
        payload: {
          id: generation.setId,
          data: {
            generatedImage: uploadRes.photoUrl,
            status: "completed",
          },
        },
      });

      // save to db
      await saveGenerationAction({
        designId,
        baseImage: state.baseImageUrl,
        generatedImage: uploadRes.photoUrl,
        tokenCost: 15,
        style: selectedRoomAesthetic,
        prompt: "",
      });
    } catch (err) {
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section className="w-80 bg-white border-l border-slate-100 flex flex-col relative">
      <div className="flex-1 overflow-y-auto p-8 space-y-10 pb-32">
        <div className="space-y-4">
          <p className="font-medium text-sm text-slate-600 mb-2">
            Your Base Image
          </p>
          <DropImageFile baseImage={baseImage} setBaseImage={setBaseImage} />
        </div>

        <div className="space-y-3">
          <p className="font-medium text-sm text-slate-600 mb-2">Room Type</p>

          <select
            className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl text-xs font-bold text-[#064E3B] outline-none cursor-pointer"
            value={selectedRoomType}
            onChange={(e) => setSelectedRoomType(e.target.value)}
          >
            {ROOM_TYPES.map((roomType) => (
              <option value={roomType} key={`room-type-${roomType}`}>
                {roomType}
              </option>
            ))}
            <option>Bedroom</option>
            <option>Kitchen</option>
          </select>
        </div>

        <div className="space-y-4">
          <p className="font-medium text-sm text-slate-600 mb-2">Aesthetic</p>
          <div className="grid grid-cols-2 gap-2">
            {ROOM_AESTHETIC_STYLES.map((style) => (
              <button
                key={`room-asthetic-${style}`}
                className={`py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest cursor-pointer transition-all ${style === selectedRoomAesthetic ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-slate-400 border-slate-100 hover:border-emerald-200"}`}
                onClick={() => setSelectedRoomAesthetic(style)}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-medium text-sm text-slate-600 mb-2">
            Room colour Tone
          </p>
          <div className="flex gap-2 flex-wrap">
            {ROOM_COLOR_TONES.map((c, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border border-slate-200 cursor-pointer"
                style={{ backgroundColor: c }}
                onClick={() => setSelectedColorTone(c)}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t border-slate-50">
        <button
          className="w-full bg-[#064E3B] text-white py-4 rounded-xl font-black tracking-wider shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-800 transition-all active:scale-95 disabled:bg-emerald-700 disabled:text-emerald-600 disabled:cursor-not-allowed"
          onClick={handleGenerateDesign}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <ButtonLoader />
              Generating
            </>
          ) : (
            <>
              <PiSparkleBold size={16} className="text-lime-400" />
              Generate Design
            </>
          )}
        </button>
      </div>
    </section>
  );
}

export default DesignControlSection;
