
import React, { useEffect } from 'react';
import { ContextMenuState } from '../types';

interface ContextMenuProps {
  state: ContextMenuState;
  onClose: () => void;
  actions: { label: string; onClick: () => void; icon?: string; danger?: boolean }[];
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ state, onClose, actions }) => {
  useEffect(() => {
    const handleClick = () => onClose();
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [onClose]);

  return (
    <div 
      className="fixed z-[9999] bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-lg shadow-xl py-1 min-w-[160px] animate-in fade-in zoom-in duration-100"
      style={{ top: state.y, left: state.x }}
      onClick={(e) => e.stopPropagation()}
    >
      {actions.map((action, i) => (
        <button
          key={i}
          className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
            action.danger 
              ? 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20' 
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700'
          }`}
          onClick={() => {
            action.onClick();
            onClose();
          }}
        >
          {action.icon && <span className="opacity-70">{action.icon}</span>}
          {action.label}
        </button>
      ))}
    </div>
  );
};
