import { PiUploadSimpleBold, PiXCircleDuotone } from "react-icons/pi";
import { useDropzone } from "react-dropzone";

function DropImageFile({ baseImage, setBaseImage }) {
  function onDrop(accepetedFile) {
    setBaseImage(accepetedFile[0]);
  }
  function deleteBaseImage() {
    setBaseImage(null);
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop,
  });

  const previewUrl = baseImage ? URL.createObjectURL(baseImage) : null;

  if (previewUrl)
    return (
      <div className="relative">
        <img
          alt="base image"
          src={previewUrl}
          className="rounded-sm overflow-hidden max-h-44 max-w-full"
        />
        <PiXCircleDuotone
          size={28}
          className="absolute top-0 right-0 translate-x-2/6 -translate-y-2/6 fill-gray-600 cursor-pointer"
          onClick={deleteBaseImage}
        />
      </div>
    );

  return (
    <div
      className={`w-full h-32 border border-dashed rounded-2xl bg-slate-50 flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:border-emerald-300 ${isDragActive ? "border-emerald-300" : "border-slate-200"} transition-colors group`}
      {...getRootProps()}
    >
      <PiUploadSimpleBold
        size={24}
        className="text-slate-300 group-hover:text-emerald-500"
      />
      <p className="text-[10px] font-bold text-slate-400 uppercase mt-2">
        Upload Photo
      </p>
      <input className="hidden" {...getInputProps()} />
    </div>
  );
}

export default DropImageFile;
