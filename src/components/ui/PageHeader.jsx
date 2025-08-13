import React from 'react';
import Button from './Button'; // UI klasöründeki özel buton bileşeni

const PageHeader = ({ title, actionLabel, onAction, actions = [] }) => {
  const hasMultipleActions = Array.isArray(actions) && actions.length > 0;
  const hasSingleAction = !hasMultipleActions && actionLabel && onAction;

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
      <h1 className="text-2xl font-semibold text-white">{title}</h1>

      {/* ✅ Çoklu buton desteği */}
      {hasMultipleActions && (
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {actions.map(({ label, onClick, variant = 'primary' }, i) => (
            <Button key={i} variant={variant} onClick={onClick}>
              {label}
            </Button>
          ))}
        </div>
      )}

      {/* ✅ Tek buton desteği */}
      {hasSingleAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default PageHeader;
