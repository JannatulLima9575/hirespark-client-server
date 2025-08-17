import React from "react";
import { Briefcase, FileText, Send } from "lucide-react";
import { Link } from "react-router";

const HowItWorks = () => {
  return (
    <section className="bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
        How It Works
      </h2>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        {/* box 1 */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl hover:scale-105 hover:border-green-500 transition-all duration-300 ease-in-out cursor-pointer bg-white dark:bg-gray-900">
          <div className="flex justify-center mb-4 text-green-600">
            <FileText size={32} />
          </div>
          <Link to="/add-task">
            <p className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Post a Task
            </p>
          </Link>
          <p className="text-gray-600 dark:text-gray-300">
            Share your task details, budget, and deadline.
          </p>
        </div>

        {/* box 2 */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl hover:scale-105 hover:border-green-500 transition-all duration-300 ease-in-out cursor-pointer bg-white dark:bg-gray-900">
          <div className="flex justify-center mb-4 text-green-600">
            <Send size={32} />
          </div>
          <Link to="/browse-tasks">
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Receive Bids
            </h3>
          </Link>
          <p className="text-gray-600 dark:text-gray-300">
            Freelancers will submit bids for your task.
          </p>
        </div>

        {/* box 3 */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 hover:shadow-xl hover:scale-105 hover:border-green-500 transition-all duration-300 ease-in-out cursor-pointer bg-white dark:bg-gray-900">
          <div className="flex justify-center mb-4 text-green-600">
            <Briefcase size={32} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
            Hire & Collaborate
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Choose the right freelancer and get work done.
          </p>
        </div>
      </div>
      </div>
    </section>
  );
};

export default HowItWorks;