function ButtonLoader() {
  return (
    <div className="relative w-5 h-5">
      <div className="absolute inset-0 border-3 border-emerald-200/20 rounded-full"></div>
      <div className="absolute inset-0 border-3 border-transparent border-t-white rounded-full animate-spin"></div>
    </div>
  );
}

export default ButtonLoader;
