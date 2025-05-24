import { useParams } from "react-router";
import { useEffect, useState } from "react";

const ViewBids = () => {
  const { taskId } = useParams();
  const [bids, setBids] = useState([]);

  useEffect(() => {
    fetch(`https://hirespark-server-side.vercel.app/bids/${taskId}`)
      .then((res) => res.json())
      .then((data) => setBids(data));
  }, [taskId]);

  return (
    <div className="max-w-3xl mx-auto mt-8 space-y-4">
      <h2 className="text-2xl font-bold mb-4">All Bids for this Task</h2>
      {bids.length === 0 ? (
        <p>No bids found.</p>
      ) : (
        bids.map((bid) => (
          <div key={bid._id} className="border p-4 rounded shadow">
            <h3 className="font-semibold">{bid.bidderName}</h3>
            <p>Email: {bid.bidderEmail}</p>
            <p>Price: ${bid.price}</p>
            <p>Message: {bid.message}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default ViewBids;