import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";
import Swal from "sweetalert";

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
    <section className="max-w-7xl mx-auto p-6 md:p-10 min-h-screen bg-base-100 text-gray-800 dark:text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">📌 My Posted Tasks</h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full text-sm">
          <thead>
            <tr className="bg-base-200">
              <th>Title</th>
              <th>Category</th>
              <th>Budget</th>
              <th>Deadline</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myTasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>{task.category}</td>
                <td>${task.budget}</td>
                <td>{task.deadline}</td>
                <td className="space-x-2">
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
    </section>
  );
};

export default MyPostedTasks;