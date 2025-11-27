import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Download, FileText, Calendar, Users, Target, Building2, TrendingUp } from 'lucide-react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

interface ReportData {
  summary: any;
  data: any[];
}

const Reports: React.FC = () => {
  const [reportType, setReportType] = useState('clients');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: reportData, isLoading, refetch } = useQuery({
    queryKey: ['reports', reportType, startDate, endDate],
    queryFn: async (): Promise<ReportData> => {
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);
      
      const response = await axios.get(`http://localhost:5000/api/reports/${reportType}?${params}`);
      return response.data;
    },
    enabled: !!reportType
  });

  const exportToPDF = () => {
    if (!reportData) return;

    const doc = new jsPDF();
    const title = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`;
    
    doc.setFontSize(20);
    doc.text(title, 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 35);
    
    if (startDate || endDate) {
      doc.text(`Date Range: ${startDate || 'All'} to ${endDate || 'All'}`, 20, 45);
    }

    // Summary
    let yPos = 60;
    doc.setFontSize(14);
    doc.text('Summary:', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    Object.entries(reportData.summary).forEach(([key, value]) => {
      if (key !== 'DateRange' && typeof value !== 'object') {
        doc.text(`${key}: ${value}`, 25, yPos);
        yPos += 8;
      }
    });

    // Table
    yPos += 10;
    const columns = Object.keys(reportData.data[0] || {});
    const rows = reportData.data.map(item => columns.map(col => item[col]));

    autoTable(doc, {
      head: [columns],
      body: rows,
      startY: yPos,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [59, 130, 246] }
    });

    doc.save(`${reportType}-report-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const exportToExcel = () => {
    if (!reportData) return;

    const wb = XLSX.utils.book_new();
    
    // Summary sheet
    const summaryData = Object.entries(reportData.summary)
      .filter(([key]) => key !== 'DateRange' && typeof reportData.summary[key] !== 'object')
      .map(([key, value]) => ({ Metric: key, Value: value }));
    
    const summaryWs = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');
    
    // Data sheet
    const dataWs = XLSX.utils.json_to_sheet(reportData.data);
    XLSX.utils.book_append_sheet(wb, dataWs, 'Data');
    
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, `${reportType}-report-${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const reportTypes = [
    { value: 'clients', label: 'Client Report', icon: Users },
    { value: 'meetings', label: 'Meeting Report', icon: Calendar },
    { value: 'action-plans', label: 'Action Plan Report', icon: Target },
    { value: 'employees', label: 'Employee Report', icon: Building2 },
    { value: 'performance', label: 'Performance Report', icon: TrendingUp }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Advanced Reports</h1>
        <div className="flex gap-2">
          <button
            onClick={exportToPDF}
            disabled={!reportData}
            className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            <FileText size={20} />
            Export PDF
          </button>
          <button
            onClick={exportToExcel}
            disabled={!reportData}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            <Download size={20} />
            Export Excel
          </button>
        </div>
      </div>

      {/* Report Configuration */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Report Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              {reportTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={() => refetch()}
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Report Summary */}
      {reportData && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Report Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(reportData.summary).map(([key, value]) => {
              if (key === 'DateRange' || typeof value === 'object') return null;
              return (
                <div key={key} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">{key.replace(/([A-Z])/g, ' $1')}</p>
                  <p className="text-2xl font-bold text-gray-900">{value}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Report Data Table */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      ) : reportData ? (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold">Report Data ({reportData.data.length} records)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  {Object.keys(reportData.data[0] || {}).map(key => (
                    <th key={key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reportData.data.slice(0, 50).map((row, index) => (
                  <tr key={index}>
                    {Object.values(row).map((value, i) => (
                      <td key={i} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {String(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {reportData.data.length > 50 && (
              <div className="px-6 py-4 bg-gray-50 text-sm text-gray-600">
                Showing first 50 records of {reportData.data.length} total records. Export to see all data.
              </div>
            )}
          </div>
        </div>
      ) : null}

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map(type => {
          const Icon = type.icon;
          return (
            <div
              key={type.value}
              className={`bg-white rounded-lg shadow p-6 cursor-pointer border-2 transition-colors ${
                reportType === type.value ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
              }`}
              onClick={() => setReportType(type.value)}
            >
              <div className="flex items-center space-x-3">
                <Icon className="h-8 w-8 text-blue-600" />
                <div>
                  <h4 className="font-semibold">{type.label}</h4>
                  <p className="text-sm text-gray-600">
                    {type.value === 'clients' && 'Client information and statistics'}
                    {type.value === 'meetings' && 'Meeting schedules and outcomes'}
                    {type.value === 'action-plans' && 'Task progress and completion'}
                    {type.value === 'employees' && 'Employee data and departments'}
                    {type.value === 'performance' && 'User activity and KPIs'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reports;
