import React from 'react';
import { Link } from 'react-router';

const Horizons = () => {
    return (
        <section className="bg-gradient-to-r from-green-100 via-green-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-success">
          Ready to Get Your Task Done?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
          Post your task or find work today with trusted freelancers on HireSpark.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/add-task">
            <button className="btn btn-success text-white px-6">
              Post a Task
            </button>
          </Link>
          <Link to="/browse-tasks">
            <button className="btn btn-outline btn-success px-6">
              Browse Tasks
            </button>
          </Link>
        </div>
      </div>
    </section>
    );
};

export default Horizons;