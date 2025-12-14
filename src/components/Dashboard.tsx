import { BookOpen, Video, Atom, Clock, TrendingUp, ChevronRight } from 'lucide-react';

interface DashboardProps {
  onNavigateToCourses: () => void;
  onNavigateToFaculty: () => void;
}

export function Dashboard({ onNavigateToCourses }: DashboardProps) {
  const recentTopics = [
    { name: 'Nernst Equation', chapter: 'Electrochemistry', progress: 60, status: 'in-progress' },
    { name: "Kohlrausch's Law", chapter: 'Electrochemistry', progress: 100, status: 'completed' },
    { name: 'Conductance of Electrolytic Solutions', chapter: 'Electrochemistry', progress: 100, status: 'completed' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <h1 className="text-black mb-1">Welcome back, Aarav Sharma</h1>
          <p className="text-black opacity-60">Class 12 – CBSE</p>
        </div>
      </header>

      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-black opacity-60 mb-1">Topics Completed</p>
            <p className="text-black">14 / 52</p>
            <div className="mt-3 bg-gray-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full" style={{ width: '27%' }}></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Lectures Watched</p>
            <p className="text-black">28</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Atom className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Active Chapter</p>
            <p className="text-black">Electrochemistry</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-black opacity-60 mb-1">Learning Time</p>
            <p className="text-black">22 hrs</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Continue Learning */}
          <div className="lg:col-span-2">
            <h3 className="text-black mb-4">Continue Learning</h3>
            <div 
              className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 text-white cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02]"
              onClick={onNavigateToCourses}
            >
              <p className="text-white opacity-80 mb-2">Electrochemistry • Topic 4 of 7</p>
              <h2 className="text-white mb-4">Nernst Equation</h2>
              <div className="bg-white bg-opacity-20 h-2 rounded-full mb-3 overflow-hidden">
                <div className="bg-white h-full rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white opacity-90">60% Complete • 14 min remaining</p>
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Recent Topics */}
            <div className="mt-8">
              <h3 className="text-black mb-4">Recent Topics</h3>
              <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-200">
                {recentTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="p-4 hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <p className="text-black mb-1">{topic.name}</p>
                      <p className="text-black opacity-60">{topic.chapter}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {topic.status === 'completed' ? (
                        <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full">
                          Completed
                        </span>
                      ) : (
                        <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                          {topic.progress}%
                        </span>
                      )}
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            {/* Weekly Goal */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="text-black mb-4">Weekly Goal</h4>
              <div className="text-center mb-4">
                <p className="text-black mb-2">5 / 8 topics</p>
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#E5E7EB"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#2563EB"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(5/8) * 352} 352`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-black">62.5%</p>
                  </div>
                </div>
              </div>
              <p className="text-center text-black opacity-60">
                3 more topics to reach your goal!
              </p>
            </div>

            {/* Upcoming */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="text-black mb-4">Up Next</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-black">Applications of Electrochemistry</p>
                    <p className="text-black opacity-60">28 min</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                  <div>
                    <p className="text-black opacity-60">Rate of Reaction</p>
                    <p className="text-black opacity-40">32 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
