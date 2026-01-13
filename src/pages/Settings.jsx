import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Save, Lock } from 'lucide-react';

const Settings = () => {
    const { logout, user, settings, updateSettings, categories, addCategory, removeCategory } = useApp();
    const navigate = useNavigate();

    // Local state for form
    const [formData, setFormData] = useState({ ...settings });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        updateSettings(formData);
        alert('Settings Saved!');
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="max-w-3xl mx-auto pb-24">
            <h1 className="text-3xl font-bold mb-8">Settings</h1>

            <form onSubmit={handleSave} className="space-y-6">

                {/* Account */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">User Account</h2>
                            <p className="text-gray-500 text-sm">Signed in as {user.name}</p>
                        </div>
                    </div>
                </div>

                {/* Business Profile */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Business Profile</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                            <input name="businessName" value={formData.businessName} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ABN</label>
                            <input name="abn" value={formData.abn} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <input name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                    </div>
                </div>

                {/* Invoice & Bank Settings */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Invoice & Banking</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">GST Rate (%)</label>
                            <input type="number" name="gstRate" value={formData.gstRate} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                            <input name="currency" value={formData.currency} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label>
                            <input name="paymentTerms" value={formData.paymentTerms} onChange={handleChange} placeholder="e.g. 30 Days" className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Type</label>
                            <input name="paymentType" value={formData.paymentType} onChange={handleChange} placeholder="e.g. Bank Transfer" className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>

                        <div className="md:col-span-2 pt-4 border-t border-gray-100 mt-2">
                            <label className="block text-sm font-bold text-gray-900 mb-3">Bank Details for Invoice</label>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bank Name</label>
                            <input name="bankName" value={formData.bankName} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Account Name</label>
                            <input name="accountName" value={formData.accountName} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">BSB</label>
                            <input name="bsb" value={formData.bsb} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
                            <input name="accountNumber" value={formData.accountNumber} onChange={handleChange} className="w-full px-4 py-2 rounded-xl border border-gray-200" />
                        </div>
                    </div>
                </div>

                {/* Category Management */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Manage Categories</h2>
                    <div className="mb-4 flex gap-2">
                        <input
                            placeholder="New Category Name..."
                            id="newCatInput"
                            className="flex-1 px-4 py-2 rounded-xl border border-gray-200"
                        />
                        <button
                            type="button"
                            onClick={() => {
                                const input = document.getElementById('newCatInput');
                                if (input.value) {
                                    addCategory(input.value);
                                    input.value = '';
                                }
                            }}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                        >
                            Add
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <div key={cat} className="flex items-center bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                                <span className="text-sm text-gray-700 mr-2">{cat}</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.confirm(`Delete category "${cat}"? Products will be un-categorized.`)) {
                                            removeCategory(cat);
                                        }
                                    }}
                                    className="text-gray-400 hover:text-red-500"
                                >
                                    <Lock size={14} className="hidden" /> {/* Placeholder workaround if icon needed */}
                                    x
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        className="flex-1 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-colors flex items-center justify-center"
                    >
                        <Save size={20} className="mr-2" />
                        Save Settings
                    </button>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors flex items-center"
                    >
                        <LogOut size={20} className="mr-2" />
                        Sign Out
                    </button>
                </div>

            </form>
        </div>
    );
};

export default Settings;
