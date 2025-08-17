import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import { useForm} from "react-hook-form";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const TaskDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext); //
  const [task, setTask] = useState(null);
  const [bidsCount, setBidsCount] = useState(0);

  const { register, handleSubmit, reset } = useForm();

  // Fetch Task Info
  useEffect(() => {
    fetch(`https://hirespark-server-side.vercel.app/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => setTask(data));
  }, [id]);

  // Fetch Bid Count for this task
  useEffect(() => {
    fetch(`https://hirespark-server-side.vercel.app/bids/${id}`)
      .then((res) => res.json())
      .then((data) => setBidsCount(data.length));
  }, [id]);

  // Handle Form Submission (Bid)
  const handleBid = async (data) => {
    if (!user) {
      return toast.error("Please login to place a bid!");
    }

    const bidData = {
      taskId: task._id,
      bidderName: user.displayName,
      bidderEmail: user.email,
      price: data.price,
      message: data.message,
    };

    const res = await fetch("https://hirespark-server-side.vercel.app/bids", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bidData),
    });

    if (res.ok) {
      toast.success("✅ Bid submitted successfully!");
      setBidsCount((prev) => prev + 1);
      reset();
    } else {
      toast.error("❌ Failed to submit bid");
    }
  };

  if (!task) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-6 md:p-10 bg-base-100 dark:bg-black text-gray-800 dark:text-white min-h-screen">
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800 shadow-md rounded-xl p-6">

        {/* Bid Count Message */}
        <h4 className="text-xl font-semibold text-green-600 mb-4">
          You bid for {bidsCount} {bidsCount === 1 ? "opportunity" : "opportunities"}.
        </h4>

        <h2 className="text-3xl font-bold mb-4">{task.title}</h2>

        <div className="space-y-2 mb-6">
          <p><strong>📂 Category:</strong> {task.category}</p>
          <p><strong>📝 Description:</strong> {task.description}</p>
          <p><strong>⏰ Deadline:</strong> {task.deadline}</p>
          <p><strong>💰 Budget:</strong> ${task.budget}</p>
          <p><strong>👤 Posted By:</strong> {task.userName}</p>
          <p><strong>📧 Email:</strong> {task.userEmail}</p>
        </div>

        {/* Bid Form */}
        <form onSubmit={handleSubmit(handleBid)} className="space-y-3 mt-6">
          <input
            {...register("price", { required: true })}
            type="number"
            placeholder="Your bid price"
            className="input input-bordered w-full dark:bg-black"
          />

          <textarea
            {...register("message")}
            placeholder="Why are you suitable?"
            className="textarea textarea-bordered w-full dark:bg-black"
          ></textarea>

          <button type="submit" className="btn btn-success">
            Submit Bid
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskDetails;