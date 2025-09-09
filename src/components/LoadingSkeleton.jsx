import React from "react";

export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-2 p-4">
      <div className="h-6 bg-gray-300 rounded"></div>
      <div className="h-6 bg-gray-300 rounded"></div>
      <div className="h-6 bg-gray-300 rounded"></div>
    </div>
  );
}
