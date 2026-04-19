import React from 'react';

interface EmptyStateProps {
  icon?: string;
  title?: string;
  text?: string;
  colSpan?: number;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📄',
  title = 'Aucune demande',
  text = '',
  colSpan = 10,
}) => {
  return (
    <tr>
      <td colSpan={colSpan}>
        <div className="empty">
          <div className="empty-icon">{icon}</div>
          <div className="empty-title">{title}</div>
          {text && <div className="empty-text">{text}</div>}
        </div>
      </td>
    </tr>
  );
};
