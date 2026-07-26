import React from 'react';

export default function Leads() {
  const leads = [
    { id: 'LD-1029', name: 'James Wilson', source: 'WhatsApp AI', status: 'New', time: '10 mins ago' },
    { id: 'LD-1028', name: 'Sarah Connor', source: 'WhatsApp AI', status: 'Contacted', time: '1 hr ago' },
    { id: 'LD-1027', name: 'Michael Bay', source: 'Manual Entry', status: 'Qualified', time: '3 hrs ago' },
    { id: 'LD-1026', name: 'Jessica Alba', source: 'WhatsApp AI', status: 'Registered', time: '5 hrs ago' },
    { id: 'LD-1025', name: 'Tony Stark', source: 'Website', status: 'Closed', time: '1 day ago' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Contacted': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Qualified': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Registered': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Closed': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="glass p-6 rounded-2xl border border-white/5">
      <h2 className="text-xl font-semibold mb-8">Lead Pipeline</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="text-gray-400 border-b border-white/10">
            <tr>
              <th className="pb-4 font-medium px-4">Lead ID</th>
              <th className="pb-4 font-medium px-4">Name</th>
              <th className="pb-4 font-medium px-4">Source</th>
              <th className="pb-4 font-medium px-4">Generated At</th>
              <th className="pb-4 font-medium px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-gray-300">
            {leads.map((l) => (
              <tr key={l.id} className="hover:bg-white/5 transition-colors cursor-pointer">
                <td className="py-4 px-4 font-mono text-xs text-primary">{l.id}</td>
                <td className="py-4 px-4 font-medium text-white">{l.name}</td>
                <td className="py-4 px-4">{l.source}</td>
                <td className="py-4 px-4 text-gray-400">{l.time}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(l.status)}`}>
                    {l.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
