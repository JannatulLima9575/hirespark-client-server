import React, { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import { AuthContext } from "../Provider/AuthProvider";

const AddTask = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleAddTask = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const title = form.title.value;
    const category = form.category.value;
    const description = form.description.value;
    const deadline = form.deadline.value;
    const budget = form.budget.value;

    const newTask = {
      title,
      category,
      description,
      deadline,
      budget,
      userEmail: user.email,
      userName: user.displayName,
    };

    try {
      const res = await fetch("https://hirespark-server-side.vercel.app/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });

      const data = await res.json();

      if (data.insertedId) {
        toast.success("✅ Task added successfully!");
        form.reset();
      } else {
        toast.error("Something went wrong!");
      }
    } catch (error) {
      toast.error("❌ Failed to add task.")
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen px-4 md:px-10 py-10 bg-base-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">➕ Add New Task</h2>

      <form onSubmit={handleAddTask} className="max-w-2xl mx-auto bg-white dark:bg-neutral rounded-xl p-6 shadow-md space-y-4">
        <div>
          <label className="font-medium">Task Title</label>
          <input type="text" name="title" required className="input input-bordered w-full dark:bg-gray-600 mt-1" />
        </div>

        <div>
          <label className="font-medium ">Category</label>
          <select name="category" required className="select select-bordered w-full dark:bg-gray-600 mt-1">
            <option value="Web Development">Web Development</option>
            <option value="Design">Design</option>
            <option value="Writing">Writing</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Description</label>
          <textarea name="description" required className="textarea textarea-bordered w-full mt-1 dark:bg-gray-600"></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-medium">Deadline</label>
            <input type="date" name="deadline" required className="input input-bordered w-full mt-1 dark:bg-gray-600" />
          </div>
          <div>
            <label className="font-medium">Budget ($)</label>
            <input type="number" name="budget" required className="input input-bordered w-full mt-1 dark:bg-gray-600" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-medium">User Email</label>
            <input type="email" value={user?.email} readOnly className="input input-bordered w-full mt-1 bg-gray-100 dark:bg-gray-600" />
          </div>
          <div>
            <label className="font-medium">User Name</label>
            <input type="text" value={user?.displayName} readOnly className="input input-bordered w-full mt-1 bg-gray-100 dark:bg-gray-600" />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-success w-full mt-4"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>
    </section>
  );
};

export default AddTask;
