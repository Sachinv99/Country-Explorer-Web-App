import { useRouteError, useNavigate } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Error Code */}
        <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500 mb-4">
          {error?.status || "404"}
        </h1>

        {/* Error Title */}
        <h2 className="text-3xl font-bold text-white mb-3">
          {error?.statusText || "Page Not Found"}
        </h2>

        {/* Error Description */}
        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
          {error?.data ||
            "Sorry, the page you're looking for doesn't exist. It might have been moved or deleted."}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Go Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 border-2 border-purple-500 text-purple-300 font-semibold py-3 px-6 rounded-lg hover:border-purple-400 hover:bg-purple-900/30 transition duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};
