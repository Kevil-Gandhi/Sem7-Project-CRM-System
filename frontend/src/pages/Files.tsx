import React, { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDropzone } from 'react-dropzone';
import { Upload, File, Image, User, Download, Trash2, Edit, Search, Filter } from 'lucide-react';
import axios from 'axios';

interface FileUpload {
  id: number;
  fileName: string;
  originalFileName: string;
  contentType: string;
  fileSize: number;
  fileCategory: string;
  clientId?: number;
  client?: { firstName: string; lastName: string };
  meetingId?: number;
  meeting?: { title: string };
  uploadedByUser: { firstName: string; lastName: string };
  description: string;
  uploadedAt: string;
}

const Files: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [clientFilter, setClientFilter] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [editingFile, setEditingFile] = useState<FileUpload | null>(null);
  const queryClient = useQueryClient();

  const { data: files = [], isLoading } = useQuery({
    queryKey: ['files', categoryFilter, clientFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (categoryFilter) params.append('category', categoryFilter);
      if (clientFilter) params.append('clientId', clientFilter);
      
      const response = await axios.get(`http://localhost:5000/api/files?${params}`);
      return response.data;
    }
  });

  const { data: clients = [] } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:5000/api/clients');
      return response.data;
    }
  });

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await axios.post('http://localhost:5000/api/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      setShowUploadModal(false);
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await axios.put(`http://localhost:5000/api/files/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
      setEditingFile(null);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`http://localhost:5000/api/files/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] });
    }
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setShowUploadModal(true);
      // Store files for upload
      (window as any).pendingFiles = acceptedFiles;
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    maxSize: 10 * 1024 * 1024 // 10MB
  });

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const files = (window as any).pendingFiles || [];
    
    files.forEach((file: File) => {
      const fileFormData = new FormData();
      fileFormData.append('file', file);
      fileFormData.append('category', formData.get('category') as string);
      fileFormData.append('description', formData.get('description') as string);
      if (formData.get('clientId')) {
        fileFormData.append('clientId', formData.get('clientId') as string);
      }
      
      uploadMutation.mutate(fileFormData);
    });
  };

  const handleDownload = async (fileId: number, fileName: string) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/files/download/${fileId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (contentType: string, category: string) => {
    if (category === 'Profile' || contentType.startsWith('image/')) {
      return <Image className="h-5 w-5 text-green-600" />;
    }
    return <File className="h-5 w-5 text-blue-600" />;
  };

  const filteredFiles = files.filter((file: FileUpload) =>
    file.originalFileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    file.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">File Management</h1>
        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Upload size={20} />
          Upload Files
        </button>
      </div>

      {/* Drag & Drop Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        {isDragActive ? (
          <p className="text-blue-600">Drop the files here...</p>
        ) : (
          <div>
            <p className="text-gray-600">Drag & drop files here, or click to select files</p>
            <p className="text-sm text-gray-500 mt-2">Maximum file size: 10MB</p>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg w-full"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Categories</option>
            <option value="Document">Documents</option>
            <option value="Image">Images</option>
            <option value="Profile">Profile Pictures</option>
          </select>
          <select
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Clients</option>
            {clients.map((client: any) => (
              <option key={client.clientId} value={client.clientId}>
                {client.firstName} {client.lastName}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('');
              setClientFilter('');
            }}
            className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFiles.map((file: FileUpload) => (
          <div key={file.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getFileIcon(file.contentType, file.fileCategory)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.originalFileName}
                  </p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.fileSize)}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                file.fileCategory === 'Document' ? 'bg-blue-100 text-blue-800' :
                file.fileCategory === 'Image' ? 'bg-green-100 text-green-800' :
                'bg-purple-100 text-purple-800'
              }`}>
                {file.fileCategory}
              </span>
            </div>

            {file.description && (
              <p className="text-sm text-gray-600 mb-3">{file.description}</p>
            )}

            <div className="space-y-2 text-xs text-gray-500 mb-4">
              {file.client && (
                <p>Client: {file.client.firstName} {file.client.lastName}</p>
              )}
              {file.meeting && (
                <p>Meeting: {file.meeting.title}</p>
              )}
              <p>Uploaded by: {file.uploadedByUser.firstName} {file.uploadedByUser.lastName}</p>
              <p>Date: {new Date(file.uploadedAt).toLocaleDateString()}</p>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => handleDownload(file.id, file.originalFileName)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                title="Download"
              >
                <Download size={16} />
              </button>
              <button
                onClick={() => setEditingFile(file)}
                className="p-2 text-yellow-600 hover:bg-yellow-50 rounded"
                title="Edit"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => deleteMutation.mutate(file.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFiles.length === 0 && (
        <div className="text-center py-12">
          <File className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600">No files found</p>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Upload Files</h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <select
                name="category"
                required
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Category</option>
                <option value="Document">Document</option>
                <option value="Image">Image</option>
                <option value="Profile">Profile Picture</option>
              </select>
              <select
                name="clientId"
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Client (Optional)</option>
                {clients.map((client: any) => (
                  <option key={client.clientId} value={client.clientId}>
                    {client.firstName} {client.lastName}
                  </option>
                ))}
              </select>
              <textarea
                name="description"
                placeholder="Description (Optional)"
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-gray-600 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit File</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              updateMutation.mutate({
                id: editingFile.id,
                data: {
                  description: formData.get('description'),
                  category: formData.get('category')
                }
              });
            }} className="space-y-4">
              <input
                type="text"
                value={editingFile.originalFileName}
                disabled
                className="w-full border rounded-lg px-3 py-2 bg-gray-100"
              />
              <select
                name="category"
                defaultValue={editingFile.fileCategory}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="Document">Document</option>
                <option value="Image">Image</option>
                <option value="Profile">Profile Picture</option>
              </select>
              <textarea
                name="description"
                placeholder="Description"
                defaultValue={editingFile.description}
                className="w-full border rounded-lg px-3 py-2"
                rows={3}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingFile(null)}
                  className="px-4 py-2 text-gray-600 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Files;
