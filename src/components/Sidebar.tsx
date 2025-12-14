import { LayoutDashboard, BookOpen, Users, Settings, LogOut } from 'lucide-react';
import type { Screen } from '../App';

interface SidebarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  userType?: 'student' | 'faculty';
}

export function Sidebar({ currentScreen, onNavigate, userType = 'student' }: SidebarProps) {
  const studentMenuItems = [
    { id: 'dashboard' as Screen, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses' as Screen, label: 'Course Structure', icon: BookOpen },
  ];

  const facultyMenuItems = [
    { id: 'dashboard' as Screen, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses' as Screen, label: 'Course Structure', icon: BookOpen },
    { id: 'faculty' as Screen, label: 'Faculty Portal', icon: Users },
  ];

  const menuItems = userType === 'faculty' ? facultyMenuItems : studentMenuItems;

  return (
    <aside className="w-64 bg-black text-white flex flex-col min-h-screen fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-white border-opacity-20">
        <h2 className="text-white">Chemistry@OCTET</h2>
        <p className="text-white opacity-60 mt-1">CBSE Chemistry</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-white hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white border-opacity-20">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 rounded transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white hover:bg-opacity-10 rounded transition-colors mt-2">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
