const ErrorMessage = ({ message }) => {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
      <p className="font-semibold text-red-600">
        Something went wrong
      </p>

      <p className="mt-1 text-sm text-red-500">
        {message}
      </p>
    </div>
  );
};

export default ErrorMessage;