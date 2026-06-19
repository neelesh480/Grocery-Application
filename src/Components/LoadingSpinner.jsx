import React from 'react';

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-gray-600">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-3"></div>
      <p className="text-lg font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
