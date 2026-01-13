import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Store, MapPin, Mail, FileText, Pencil } from 'lucide-react';
import clsx from 'clsx';

const Clients = () => {
    const { clients, addClient, updateClient, removeClient } = useApp();
    const navigate = useNavigate();
    const [modalMode, setModalMode] = useState(null); // 'add' | 'edit' | null
    const [currentClient, setCurrentClient] = useState({ businessName: '', address: '', abn: '', email: '' });

    const handleCreateOrUpdate = (e) => {
        e.preventDefault();
        if (!currentClient.businessName) return;

        if (modalMode === 'add') {
            addClient(currentClient);
        } else if (modalMode === 'edit') {
            updateClient(currentClient.id, currentClient);
        }

        setModalMode(null);
        setCurrentClient({ businessName: '', address: '', abn: '', email: '' });
    };

    const openAddModal = () => {
        setCurrentClient({ businessName: '', address: '', abn: '', email: '' });
        setModalMode('add');
    };

    const openEditModal = (client) => {
        setCurrentClient(client);
        setModalMode('edit');
    };

    const handleClientClick = (clientId) => {
        navigate(`/order/${clientId}`);
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Clients</h1>
                    <p className="text-gray-500">Select a client to start an order</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center font-medium shadow-lg shadow-emerald-200 transition-all active:scale-95"
                >
                    <Plus size={20} className="mr-2" />
                    Add Client
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clients.map(client => (
                    <div
                        key={client.id}
                        onClick={() => handleClientClick(client.id)}
                        className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer group relative flex flex-col h-full"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                                <Store size={24} />
                            </div>
                            {/* Always visible Edit/Delete buttons for iPad */}
                            <div className="flex gap-2" onClick={e => e.stopPropagation()}>
                                <button
                                    onClick={() => openEditModal(client)}
                                    className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors"
                                >
                                    <Pencil size={18} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        if (window.confirm('Delete client?')) removeClient(client.id);
                                    }}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">{client.businessName}</h3>

                        <div className="space-y-2 text-sm text-gray-500 mt-auto">
                            <div className="flex items-center">
                                <MapPin size={16} className="mr-2 flex-shrink-0" />
                                <span className="truncate">{client.address}</span>
                            </div>
                            {client.abn && (
                                <div className="flex items-center">
                                    <FileText size={16} className="mr-2 flex-shrink-0" />
                                    <span className="truncate">ABN: {client.abn}</span>
                                </div>
                            )}
                            {client.email && (
                                <div className="flex items-center">
                                    <Mail size={16} className="mr-2 flex-shrink-0" />
                                    <span className="truncate">{client.email}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Client Modal */}
            {modalMode && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-xl font-bold mb-4">{modalMode === 'add' ? 'Add New Client' : 'Edit Client'}</h2>
                        <form onSubmit={handleCreateOrUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name *</label>
                                <input type="text" required
                                    value={currentClient.businessName} onChange={e => setCurrentClient({ ...currentClient, businessName: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                                <input type="text" required
                                    value={currentClient.address} onChange={e => setCurrentClient({ ...currentClient, address: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ABN (Optional)</label>
                                <input type="text"
                                    value={currentClient.abn} onChange={e => setCurrentClient({ ...currentClient, abn: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                                <input type="email"
                                    value={currentClient.email} onChange={e => setCurrentClient({ ...currentClient, email: e.target.value })}
                                    className="w-full px-4 py-2 rounded-xl border border-gray-200"
                                />
                            </div>
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setModalMode(null)} className="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50">Cancel</button>
                                <button type="submit" className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 shadow-lg shadow-emerald-200">{modalMode === 'add' ? 'Add' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clients;
