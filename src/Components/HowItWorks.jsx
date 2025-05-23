import React from "react";
import { Briefcase, FileText, Send } from "lucide-react";

const steps = [
  {
    title: "Post a Task",
    icon: <FileText size={32} />,
    desc: "Share your task details, budget, and deadline.",
  },
  {
    title: "Receive Bids",
    icon: <Send size={32} />,
    desc: "Freelancers will submit bids for your task.",
  },
  {
    title: "Hire & Collaborate",
    icon: <Briefcase size={32} />,
    desc: "Choose the right freelancer and get work done.",
  },
];

const HowItWorks = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-10 py-16 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        How It Works
      </h2>
      <div className="grid md:grid-cols-3 gap-8 text-center">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="border rounded-xl p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-center mb-4 text-green-600">
              {step.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;