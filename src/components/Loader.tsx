function Loader() {
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center bg-background text-foreground">
      <div className="w-16 h-16 border-4 border-gray-200 border-t-primary rounded-full animate-spin"></div>
      <p className="mt-4 text-lg">Loading...</p>
    </div>
  );
}

export default Loader;
