const Loading = () => {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>

        <p className="text-sm font-medium text-blue-500">
          Loading users...
        </p>
      </div>
    </div>
  );
};

export default Loading;