import React from 'react';

const Loading = ({ message = "Đang tải...", size = "medium" }) => {
  const sizeClasses = {
    small: "loading-small",
    medium: "loading-medium", 
    large: "loading-large"
  };

  return (
    <div className={`loading-container ${sizeClasses[size]}`}>
      <div className="loading-spinner">
        <div className="spinner-ring">
          <div className="spinner-ring-inner"></div>
        </div>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default Loading;
