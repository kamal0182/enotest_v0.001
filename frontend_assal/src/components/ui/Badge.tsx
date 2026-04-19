import React from 'react';

interface BadgeProps {
  statut?: 'en_attente' | 'valide' | 'rejete' | 'pending' | 'approved' | 'rejected';
  children?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  statut = 'en_attente',
  children,
  className = '',
}) => {
  // Map status to French labels
  const statusMap: Record<string, { label: string; className: string }> = {
    'en_attente': { label: 'En attente', className: 'badge-warning' },
    'pending': { label: 'En attente', className: 'badge-warning' },
    'valide': { label: 'Validée', className: 'badge-success' },
    'approved': { label: 'Validée', className: 'badge-success' },
    'rejete': { label: 'Rejetée', className: 'badge-danger' },
    'rejected': { label: 'Rejetée', className: 'badge-danger' },
  };

  const status = statusMap[statut] || statusMap['en_attente'];

  return (
    <span className={`badge ${status.className} ${className}`}>
      {children || status.label}
    </span>
  );
};