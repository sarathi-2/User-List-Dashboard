const EmptyState = () => {
  return (
    <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-gray-200 bg-white">
      <div className="text-center">
        <div className="text-5xl">👤</div>

        <h3 className="mt-3 text-lg font-semibold text-green-500">
          No Users Found
        </h3>

        <p className="mt-1 text-sm text-red-500">
          There are no users available at the moment.
        </p>
      </div>
    </div>
  );
};

export default EmptyState;