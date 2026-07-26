import React from 'react';
import { Users, Briefcase, MessageSquare, CalendarCheck, TrendingUp } from 'lucide-react';

export default function Overview() {
  const stats = [
    { label: 'Total Customers', value: '12,450', change: '+12%', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Total Leads', value: '3,842', change: '+24%', icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Registrations', value: '1,290', change: '+18%', icon: CalendarCheck, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'Active Chats', value: '84', change: '-4%', icon: MessageSquare, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl border border-white/5">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400 flex items-center'}`}>
                {stat.change.startsWith('+') && <TrendingUp size={14} className="mr-1 inline" />}
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-white/5 h-[400px] flex flex-col pb-8">
          <h3 className="text-lg font-semibold mb-6">Engagement Overview</h3>
          {/* Mock Chart Area */}
          <div className="flex-1 bg-gradient-to-t from-primary/5 to-transparent rounded-xl border border-white/5 flex items-end px-4 gap-2 pb-4">
             {[40, 60, 45, 80, 55, 90, 75, 40, 65, 85, 50, 70].map((h, idx) => (
               <div key={idx} className="flex-1 bg-primary/20 hover:bg-primary/40 transition-colors rounded-t-sm" style={{ height: `${h}%` }}></div>
             ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2 px-2">
             <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>
        
        <div className="glass p-6 rounded-2xl border border-white/5 h-[400px] overflow-hidden flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0"></div>
                <div>
                  <p className="text-sm font-medium">New lead generated from WhatsApp</p>
                  <p className="text-xs text-gray-400 mt-1">{i * 10} minutes ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
