import React from 'react';
import { useParams } from 'react-router-dom';

const ClientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Client Detail</h1>
      <p>Client ID: {id}</p>
      <p className="text-gray-500">Client detail page coming soon...</p>
    </div>
  );
};

export default ClientDetail;
