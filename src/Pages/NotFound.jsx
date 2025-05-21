import { Link } from "react-router";
import { FaArrowLeft } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-base-100 px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-red-500 mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-800">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-6">
          Oops! The page you’re looking for doesn’t exist.
        </p>
        <Link
          to="/"
          className="btn btn-success gap-2"
        >
          <FaArrowLeft />
          Go back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;