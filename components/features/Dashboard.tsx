'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Search, 
  Calculator, 
  Calendar, 
  FileText, 
  TrendingUp,
  Clock,
  MapPin,
  Bell,
  ChevronRight
} from 'lucide-react';

interface DashboardStats {
  totalSearches: number;
  estimatesGenerated: number;
  appointmentsBooked: number;
  savingsCalculated: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalSearches: 0,
    estimatesGenerated: 0,
    appointmentsBooked: 0,
    savingsCalculated: 0,
  });

  useEffect(() => {
    // Simulate loading stats
    setTimeout(() => {
      setStats({
        totalSearches: 12,
        estimatesGenerated: 8,
        appointmentsBooked: 3,
        savingsCalculated: 450,
      });
    }, 500);
  }, []);

  const quickActions = [
    {
      title: 'Find Providers',
      description: 'Search for in-network doctors',
      icon: Search,
      href: '/providers',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Cost Estimator',
      description: 'Get procedure cost estimates',
      icon: Calculator,
      href: '/cost-estimate',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Book Appointment',
      description: 'Schedule with providers',
      icon: Calendar,
      href: '/appointments',
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Insurance Guide',
      description: 'Understand your benefits',
      icon: FileText,
      href: '/insurance',
      color: 'from-purple-500 to-indigo-600',
    },
  ];

  const recentActivity = [
    {
      type: 'search',
      title: 'Searched for Primary Care providers',
      time: '2 hours ago',
      icon: Search,
    },
    {
      type: 'estimate',
      title: 'Generated cost estimate for Annual Physical',
      time: '1 day ago',
      icon: Calculator,
    },
    {
      type: 'appointment',
      title: 'Booked appointment with Dr. Sarah Johnson',
      time: '2 days ago',
      icon: Calendar,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center">
        <h1 className="text-display text-textPrimary mb-4">
          Welcome to HealthNav
        </h1>
        <p className="text-body text-textSecondary max-w-2xl mx-auto">
          Find, understand, and book your healthcare seamlessly on-chain. 
          Your personalized healthcare navigation dashboard.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary">{stats.totalSearches}</h3>
          <p className="text-sm text-textSecondary">Provider Searches</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calculator className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary">{stats.estimatesGenerated}</h3>
          <p className="text-sm text-textSecondary">Cost Estimates</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary">{stats.appointmentsBooked}</h3>
          <p className="text-sm text-textSecondary">Appointments</p>
        </Card>

        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-textPrimary">${stats.savingsCalculated}</h3>
          <p className="text-sm text-textSecondary">Estimated Savings</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-heading text-textPrimary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Card
              key={action.title}
              className="p-6 hover:scale-105 transition-transform duration-200 cursor-pointer"
              onClick={() => window.location.href = action.href}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-textPrimary mb-2">{action.title}</h3>
              <p className="text-sm text-textSecondary mb-4">{action.description}</p>
              <div className="flex items-center text-primary text-sm font-medium">
                Get Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity & Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Recent Activity</h3>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-textPrimary">{activity.title}</p>
                  <p className="text-xs text-textSecondary flex items-center mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Appointments */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Upcoming Appointments</h3>
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Book New
            </Button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold">SJ</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-textPrimary">Dr. Sarah Johnson</p>
                <p className="text-sm text-textSecondary">Annual Physical</p>
                <p className="text-xs text-blue-600 flex items-center mt-1">
                  <Calendar className="w-3 h-3 mr-1" />
                  Tomorrow, 2:00 PM
                </p>
                <p className="text-xs text-textSecondary flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  123 Health St, Medical City
                </p>
              </div>
            </div>

            <div className="text-center py-8 text-textSecondary">
              <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No other appointments scheduled</p>
              <Button variant="outline" size="sm" className="mt-2">
                Find Providers
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Health Tips */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <div className="flex items-start">
          <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
            <Bell className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-textPrimary mb-2">Health Tip of the Day</h3>
            <p className="text-textSecondary mb-3">
              Schedule your annual preventive care appointments early in the year to maximize your insurance benefits 
              and catch any health issues before they become serious.
            </p>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
