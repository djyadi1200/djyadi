import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, DollarSign, Calendar, Clock } from 'lucide-react';
import { Booking, BookingStatus, EventType } from '../types';

// Mock Data
const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BK-001',
    client: { name: 'Alice Smith', email: 'alice@test.com', phone: '555-0101' },
    event: { date: '2025-06-15', eventType: EventType.WEDDING, guestCount: 150, venue: 'Grand Hotel', vibeDescription: 'Classy', budget: 5000 },
    status: BookingStatus.CONFIRMED,
    selectedPackage: null,
    createdAt: '2025-01-10'
  },
  {
    id: 'BK-002',
    client: { name: 'Tech Corp', email: 'events@techcorp.com', phone: '555-0102' },
    event: { date: '2025-07-20', eventType: EventType.CORPORATE, guestCount: 300, venue: 'Convention Center', vibeDescription: 'Upbeat', budget: 8000 },
    status: BookingStatus.PENDING,
    selectedPackage: null,
    createdAt: '2025-02-05'
  },
  {
    id: 'BK-003',
    client: { name: 'John Doe', email: 'john@test.com', phone: '555-0103' },
    event: { date: '2025-05-10', eventType: EventType.PARTY, guestCount: 50, venue: 'Backyard', vibeDescription: 'Chill', budget: 1500 },
    status: BookingStatus.COMPLETED,
    selectedPackage: null,
    createdAt: '2025-01-01'
  }
];

const REVENUE_DATA = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
];

export const CrmDashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in text-slate-200">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white tracking-tight">CRM Dashboard</h2>
        <div className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium text-slate-400">
          Staff Availability: <span className="text-green-400">Active (Google Cal Sync)</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$24,500" icon={<DollarSign className="text-green-400" />} />
        <StatCard title="Active Bookings" value="12" icon={<Calendar className="text-purple-400" />} />
        <StatCard title="Pending Inquiries" value="5" icon={<Clock className="text-orange-400" />} />
        <StatCard title="Total Clients" value="148" icon={<Users className="text-blue-400" />} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-6 text-white">Revenue Trend (6 Months)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={3} dot={{r: 4, fill: '#a855f7', strokeWidth: 0}} activeDot={{r: 6, fill: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-6 text-white">Booking Status Distribution</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Confirmed', count: 12 },
                { name: 'Pending', count: 5 },
                { name: 'Completed', count: 8 },
                { name: 'Cancelled', count: 2 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.2}} 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="count" fill="#fff" radius={[4, 4, 0, 0]} barSize={40}>
                  {/* Custom coloring logic would go here ideally */}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white">Recent Bookings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Client</th>
                <th className="px-6 py-3 font-medium">Event Date</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {MOCK_BOOKINGS.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-slate-500">{booking.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{booking.client.name}</div>
                    <div className="text-slate-500 text-xs">{booking.client.email}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-300">{booking.event.date}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-xs font-medium border border-slate-700">{booking.event.eventType}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-purple-400 hover:text-purple-300 font-medium text-xs">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{title: string, value: string, icon: React.ReactNode}> = ({ title, value, icon }) => (
  <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h4 className="text-2xl font-bold text-white">{value}</h4>
    </div>
    <div className="p-3 bg-slate-800 rounded-full border border-slate-700">{icon}</div>
  </div>
);

const StatusBadge: React.FC<{status: BookingStatus}> = ({ status }) => {
  const colors = {
    [BookingStatus.CONFIRMED]: 'bg-green-900/30 text-green-400 border border-green-900',
    [BookingStatus.PENDING]: 'bg-yellow-900/30 text-yellow-400 border border-yellow-900',
    [BookingStatus.COMPLETED]: 'bg-blue-900/30 text-blue-400 border border-blue-900',
    [BookingStatus.CANCELLED]: 'bg-red-900/30 text-red-400 border border-red-900',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status]}`}>
      {status}
    </span>
  );
};