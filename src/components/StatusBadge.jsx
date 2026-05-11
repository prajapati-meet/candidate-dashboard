import React from 'react';
import { STATUS_STYLES } from '../data/candidates';

export default function StatusBadge({ status, size = 'sm' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES['Applied'];
  return (
    <span className={`badge ${style.bg} ${style.text} ${size === 'lg' ? 'px-4 py-1.5 text-sm' : ''}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
