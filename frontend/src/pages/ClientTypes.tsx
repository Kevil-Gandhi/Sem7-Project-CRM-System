import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface ClientType {
  clientTypeId: number;
  typeName: string;
  description?: string;
}

function ClientTypes() {
  const [clientTypes, setClientTypes] = useState<ClientType[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingType, setEditingType] = useState<ClientType | null>(null);
  const [formData, setFormData] = useState({ typeName: '', description: '' });

  useEffect(() => {
    fetchClientTypes();
  }, []);

  const fetchClientTypes = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/clienttypes');
      const data = await response.json();
      setClientTypes(data);
    } catch (error) {
      console.error('Error fetching client types:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingType 
        ? `http://localhost:5000/api/clienttypes/${editingType.clientTypeId}`
        : 'http://localhost:5000/api/clienttypes';
      
      const method = editingType ? 'PUT' : 'POST';
      
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      fetchClientTypes();
      setShowForm(false);
      setEditingType(null);
      setFormData({ typeName: '', description: '' });
    } catch (error) {
      console.error('Error saving client type:', error);
    }
  };

  const handleEdit = (type: ClientType) => {
    setEditingType(type);
    setFormData({ typeName: type.typeName, description: type.description || '' });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this client type?')) {
      try {
        await fetch(`http://localhost:5000/api/clienttypes/${id}`, { method: 'DELETE' });
        fetchClientTypes();
      } catch (error) {
        console.error('Error deleting client type:', error);
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Client Types</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Add Client Type
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {editingType ? 'Edit Client Type' : 'Add Client Type'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Type Name</label>
                <input
                  type="text"
                  value={formData.typeName}
                  onChange={(e) => setFormData({ ...formData, typeName: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  {editingType ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingType(null);
                    setFormData({ typeName: '', description: '' });
                  }}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {clientTypes.map((type) => (
              <tr key={type.clientTypeId}>
                <td className="px-6 py-4 whitespace-nowrap font-medium">{type.typeName}</td>
                <td className="px-6 py-4">{type.description || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(type)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(type.clientTypeId)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ClientTypes;
