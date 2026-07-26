import React from 'react';
import { Search, Filter, MoreVertical } from 'lucide-react';

export default function Customers() {
  const customers = [
    { id: 1, name: 'Alice Freeman', phone: '+1 234 567 8900', email: 'alice@example.com', joined: 'Oct 24, 2026', status: 'Active' },
    { id: 2, name: 'Bob Smith', phone: '+1 987 654 3210', email: 'bob.s@example.com', joined: 'Oct 23, 2026', status: 'Inactive' },
    { id: 3, name: 'Charlie Davis', phone: '+44 7700 900077', email: 'charlie.d@example.com', joined: 'Oct 22, 2026', status: 'Active' },
    { id: 4, name: 'Diana Ross', phone: '+61 400 123 456', email: 'diana@example.com', joined: 'Oct 20, 2026', status: 'Active' },
    { id: 5, name: 'Evan Wright', phone: '+1 555 019 9283', email: 'evan@example.com', joined: 'Oct 19, 2026', status: 'Inactive' },
  ];

  return (
    <div className="glass p-6 rounded-2xl border border-white/5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h2 className="text-xl font-semibold">Customers List</h2>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search customers..." 
              className="w-full bg-surface border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <button className="p-2 border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
            <Filter size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="text-gray-400 border-b border-white/10">
            <tr>
              <th className="pb-4 font-medium px-4">Name</th>
              <th className="pb-4 font-medium px-4">Phone Number</th>
              <th className="pb-4 font-medium px-4">Email</th>
              <th className="pb-4 font-medium px-4">Joined Date</th>
              <th className="pb-4 font-medium px-4">Status</th>
              <th className="pb-4 font-medium px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-gray-300 relative">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-4 font-medium text-white">{c.name}</td>
                <td className="py-4 px-4 font-mono text-xs">{c.phone}</td>
                <td className="py-4 px-4">{c.email}</td>
                <td className="py-4 px-4 text-gray-400">{c.joined}</td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${c.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <button className="p-1 text-gray-400 hover:text-white transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
