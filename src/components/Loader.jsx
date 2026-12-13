
const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent mx-auto"></div>
        <p className="mt-4 text-indigo-700 font-semibold">
          Loading page...
        </p>
      </div>
    </div>
  );
};

export default Loader;
