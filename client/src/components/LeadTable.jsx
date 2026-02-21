import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LeadTable = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    // For the modal
    const [selectedLead, setSelectedLead] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newNote, setNewNote] = useState('');
    const [statusUpdate, setStatusUpdate] = useState('');

    const API_URL = 'http://localhost:5000/api/leads';

    // In a real application with auth implemented fully, we would get this token from context/localStorage
    // For this boilerplate, we'll bypass the JWT strictly for demonstration, 
    // or you can set a dummy token if auth middleware is strictly enforced.
    // For now we will assume the backend allows it or testing purposes.
    // Replace with standard auth config later.
    const axiosConfig = {
        // headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    };

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL, axiosConfig);
            setLeads(response.data.data);
        } catch (error) {
            console.error('Failed to fetch leads', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateLead = async () => {
        if (!selectedLead) return;

        try {
            const response = await axios.patch(`${API_URL}/${selectedLead._id}`, {
                status: statusUpdate,
                noteText: newNote
            }, axiosConfig);

            // Update leads list with the updated lead from the server
            const updatedLeads = leads.map(l => {
                if (l._id === selectedLead._id) {
                    return response.data.data;
                }
                return l;
            });

            setLeads(updatedLeads);
            setIsModalOpen(false);
            setNewNote('');
        } catch (error) {
            console.error('Failed to update lead', error);
        }
    };

    const openLeadDetails = (lead) => {
        setSelectedLead(lead);
        setStatusUpdate(lead.status);
        setNewNote('');
        setIsModalOpen(true);
    };

    const filteredLeads = filter === 'All' ? leads : leads.filter(l => l.status === filter);

    const getStatusColor = (status) => {
        switch (status) {
            case 'New': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'Contacted': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Converted': return 'bg-green-100 text-green-800 border-green-200';
            case 'Lost': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* Header and Controls */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Lead Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage and track your incoming leads</p>
                    </div>

                    <div className="mt-4 md:mt-0 flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-700">Filter Status:</span>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        >
                            <option value="All">All Leads</option>
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Converted">Converted</option>
                            <option value="Lost">Lost</option>
                        </select>
                    </div>
                </div>

                {/* Leads Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-600">
                            <thead className="bg-gray-50/50 text-gray-700 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 font-semibold uppercase tracking-wider text-xs">Name</th>
                                    <th className="px-6 py-4 font-semibold uppercase tracking-wider text-xs">Contact</th>
                                    <th className="px-6 py-4 font-semibold uppercase tracking-wider text-xs">Source</th>
                                    <th className="px-6 py-4 font-semibold uppercase tracking-wider text-xs">Status</th>
                                    <th className="px-6 py-4 font-semibold uppercase tracking-wider text-xs text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">Loading leads...</td></tr>
                                ) : filteredLeads.length === 0 ? (
                                    <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No leads found.</td></tr>
                                ) : (
                                    filteredLeads.map((lead) => (
                                        <tr key={lead._id} className="hover:bg-gray-50 transition-colors group">
                                            <td className="px-6 py-4 font-medium text-gray-900">{lead.name}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col space-y-1">
                                                    <span className="text-gray-900">{lead.email}</span>
                                                    <span className="text-gray-500 text-xs">{lead.phone}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium border border-gray-200">
                                                    {lead.source}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${getStatusColor(lead.status)}`}>
                                                    {lead.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => openLeadDetails(lead)}
                                                    className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Lead Detail Modal */}
            {isModalOpen && selectedLead && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden transform transition-all border border-gray-100">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <h2 className="text-xl font-bold text-gray-900">Lead Details</h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Lead Info */}
                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                <h3 className="text-lg font-semibold text-gray-900">{selectedLead.name}</h3>
                                <div className="mt-2 grid grid-cols-2 gap-4 text-sm text-gray-600">
                                    <div><span className="font-medium text-gray-700">Email:</span> {selectedLead.email}</div>
                                    <div><span className="font-medium text-gray-700">Phone:</span> {selectedLead.phone}</div>
                                    <div><span className="font-medium text-gray-700">Source:</span> {selectedLead.source}</div>
                                </div>
                            </div>

                            {/* Status Update */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Update Status</label>
                                <select
                                    value={statusUpdate}
                                    onChange={(e) => setStatusUpdate(e.target.value)}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                >
                                    <option value="New">New</option>
                                    <option value="Contacted">Contacted</option>
                                    <option value="Converted">Converted</option>
                                    <option value="Lost">Lost</option>
                                </select>
                            </div>

                            {/* Notes Section */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                                <div className="max-h-32 overflow-y-auto space-y-3 mb-3 p-1">
                                    {selectedLead.notes.length === 0 ? (
                                        <p className="text-xs text-gray-500 italic">No notes available.</p>
                                    ) : (
                                        selectedLead.notes.map((note, idx) => (
                                            <div key={idx} className="bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                                                <p className="text-sm text-gray-800">{note.text}</p>
                                                <div className="mt-1 text-[10px] text-gray-500 flex justify-between">
                                                    <span>{note.addedBy}</span>
                                                    <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <textarea
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                    placeholder="Add a new note..."
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none h-24 text-sm"
                                />
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end space-x-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleUpdateLead}
                                className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-sm shadow-blue-200 transition-all font-semibold"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LeadTable;
