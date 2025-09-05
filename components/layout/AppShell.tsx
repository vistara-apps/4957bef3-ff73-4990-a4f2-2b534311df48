'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Home, 
  Search, 
  Calculator, 
  Calendar, 
  FileText, 
  Menu, 
  X,
  User
} from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Find Providers', href: '/providers', icon: Search },
  { name: 'Cost Estimator', href: '/cost-estimate', icon: Calculator },
  { name: 'Appointments', href: '/appointments', icon: Calendar },
  { name: 'Insurance', href: '/insurance', icon: FileText },
];

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Mobile sidebar */}
      <div className={cn(
        'fixed inset-0 z-50 lg:hidden',
        sidebarOpen ? 'block' : 'hidden'
      )}>
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 bg-white/90 backdrop-blur-md shadow-modal">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-textPrimary">HealthNav</h2>
            <Button variant="icon" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center px-3 py-2 text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-white/50 rounded-lg transition-colors duration-200"
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="lg:flex">
        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0">
          <Card className="sidebar-nav m-4 flex-1">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-cyan-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <h1 className="ml-3 text-xl font-bold text-textPrimary">HealthNav</h1>
            </div>
            
            <nav className="space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center px-3 py-3 text-sm font-medium text-textSecondary hover:text-textPrimary hover:bg-white/50 rounded-lg transition-colors duration-200"
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-8">
              <div className="flex items-center px-3 py-3 bg-white/50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-cyan-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-textPrimary">Connected</p>
                  <p className="text-xs text-textSecondary">0x1234...5678</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:pl-64 flex-1">
          {/* Mobile header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm border-b border-gray-200">
            <Button variant="icon" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
            <h1 className="text-lg font-semibold text-textPrimary">HealthNav</h1>
            <div className="w-10" /> {/* Spacer */}
          </div>

          {/* Page content */}
          <main className="p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
