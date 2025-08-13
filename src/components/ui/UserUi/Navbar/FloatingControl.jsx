import React from 'react';

const FloatingControl = ({
  position = 'top-center', // 'top-center', 'top-left', 'top-right', 'bottom-center', 'bottom-left', 'bottom-right'
  behavior = 'fixed', // 'fixed', 'sticky', 'absolute'
  className = '',
  style = {},
  children,
  zIndex = 50
}) => {
  const getPositionClasses = () => {
    const positions = {
      'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
      'top-left': 'top-4 left-4',
      'top-right': 'top-4 right-4',
      'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2',
      'bottom-left': 'bottom-4 left-4',
      'bottom-right': 'bottom-4 right-4'
    };
    return positions[position] || positions['top-center'];
  };

  const getBehaviorClass = () => {
    const behaviors = {
      'fixed': 'fixed',
      'sticky': 'sticky',
      'absolute': 'absolute'
    };
    return behaviors[behavior] || 'fixed';
  };

  const baseClasses = `
    ${getBehaviorClass()}
    ${getPositionClasses()}
    z-${zIndex}
  `;

  const combinedStyle = {
    zIndex: zIndex,
    ...style
  };

  return (
    <div 
      className={`${baseClasses} ${className}`}
      style={combinedStyle}
    >
      {children}
    </div>
  );
};

export default FloatingControl;