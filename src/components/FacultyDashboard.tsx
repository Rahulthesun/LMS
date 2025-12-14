import { Users, BookOpen, TrendingUp, Upload, Search, Filter } from 'lucide-react';

interface FacultyDashboardProps {
  onBack: () => void;
}

export function FacultyDashboard({ onBack }: FacultyDashboardProps) {
  const students = [
    { name: 'Aarav Sharma', class: '12', topicsCompleted: 14, progress: 27, lastActive: '2 hours ago', status: 'active' },
    { name: 'Ananya Gupta', class: '11', topicsCompleted: 22, progress: 42, lastActive: '1 hour ago', status: 'active' },
    { name: 'Rohan Verma', class: '12', topicsCompleted: 18, progress: 35, lastActive: '5 hours ago', status: 'active' },
    { name: 'Priya Patel', class: '11', topicsCompleted: 25, progress: 48, lastActive: '30 min ago', status: 'active' },
    { name: 'Arjun Singh', class: '12', topicsCompleted: 12, progress: 23, lastActive: '1 day ago', status: 'inactive' },
    { name: 'Diya Malhotra', class: '11', topicsCompleted: 20, progress: 38, lastActive: '3 hours ago', status: 'active' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <h1 className="text-black mb-1">Faculty Dashboard</h1>
          <p className="text-black opacity-60">Monitor student progress and manage content</p>
        </div>
      </header>

      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Total Students</p>
            <p className="text-black">46</p>
            <p className="text-green-600 mt-2">+3 this week</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Topics Uploaded</p>
            <p className="text-black">58</p>
            <p className="text-blue-600 mt-2">Class 11 & 12</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Avg. Completion Rate</p>
            <p className="text-black">72%</p>
            <p className="text-green-600 mt-2">+5% from last month</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mb-8">
          <button className="bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 flex items-center gap-3">
            <Upload className="w-5 h-5" />
            Upload New Topic Video
          </button>
        </div>

        {/* Student List */}
        <div className="bg-white rounded-xl border border-gray-200">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-black">Student Activity</h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-black opacity-60">Student Name</th>
                  <th className="px-6 py-3 text-left text-black opacity-60">Class</th>
                  <th className="px-6 py-3 text-left text-black opacity-60">Topics Completed</th>
                  <th className="px-6 py-3 text-left text-black opacity-60">Progress</th>
                  <th className="px-6 py-3 text-left text-black opacity-60">Last Active</th>
                  <th className="px-6 py-3 text-left text-black opacity-60">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600">{student.name.charAt(0)}</span>
                        </div>
                        <p className="text-black">{student.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-black">Class {student.class}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-black">{student.topicsCompleted}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden max-w-[100px]">
                          <div 
                            className="bg-blue-600 h-full rounded-full"
                            style={{ width: `${student.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-black opacity-60 text-sm">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-black opacity-60">{student.lastActive}</p>
                    </td>
                    <td className="px-6 py-4">
                      {student.status === 'active' ? (
                        <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full">
                          Active
                        </span>
                      ) : (
                        <span className="text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                          Inactive
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
