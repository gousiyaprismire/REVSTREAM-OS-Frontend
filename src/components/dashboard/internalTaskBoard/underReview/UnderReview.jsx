import React, { useState } from "react";
import "./UnderReview.css";
import Task from "../../../tasks/Task";
import NoDataFound from "../../../nodataFound/NoDataFound";

export default function UnderReview() {
  const tasks = [
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "View Review Progress",
    },
    {
      id: "0002692347",
      title: "Dashboard Redesign",
      price: "$1,200",
      skills: ["Figma", "UI/UX", "Prototyping", "A/B Testing"],
      urgency: "High",
      daysLeft: "13 days left",
      match: "94%",
      time: "5h",
      action: "Submit Task",
    },
  ];

  return (
    <div>
      {tasks.length > 0 ? (
        <Task tasks={tasks} action="Under Progress" />
      ) : (
        <NoDataFound />
      )}
    </div>
  );
}
