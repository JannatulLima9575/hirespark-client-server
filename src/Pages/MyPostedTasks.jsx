import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";
import Swal from 'sweetalert2';

const MyPostedTasks = () => {
  const { user } = useContext(AuthContext);
  const [myTasks, setMyTasks] = useState([]);

  useEffect(() => {
    fetch(`https://hirespark-server-side.vercel.app/my-tasks?email=${user?.email}`)
      .then((res) => res.json())
      .then((data) => setMyTasks(data));
  }, [user?.email]);

  // DELETE handler
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this task!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://hirespark-server-side.vercel.app/tasks/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your task has been deleted.", "success");
              const remaining = myTasks.filter((task) => task._id !== id);
              setMyTasks(remaining);
            }
          });
      }
    });
  };

  return (
    <section className="px-4 py-6 md:px-10 min-h-screen bg-base-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        📌 My Posted Tasks
      </h2>

      <div className="overflow-x-auto dark:bg-black">
        <table className="table table-zebra w-full text-xs md:text-sm ">
          <thead>
            <tr className="bg-base-200 text-left">
              <th className="p-2">Title</th>
              <th className="p-2">Category</th>
              <th className="p-2">Budget</th>
              <th className="p-2">Deadline</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {myTasks.map((task) => (
              <tr key={task._id}>
                <td className="p-2">{task.title}</td>
                <td className="p-2">{task.category}</td>
                <td className="p-2">${task.budget}</td>
                <td className="p-2">{task.deadline}</td>
                <td className="p-2 flex flex-wrap gap-2">
                  <Link to={`/update-task/${task._id}`}>
                    <button className="btn btn-sm btn-info">Update</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                  <Link to={`/task/${task._id}/bids`}>
                    <button className="btn btn-sm btn-success">Bids</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </section>
  );
};

export default MyPostedTasks;