'use client'

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/sidebar'
import { Header } from '@/components/header'
import { ActivityBanner } from '@/components/activity-banner'
import { MetricsCards } from '@/components/metrics-cards'
import { GoalProgress } from '@/components/goal-progress'
import { FoodTable } from '@/components/food-table'
import { MySchedule } from '@/components/my-schedule'
import { Goals } from '@/components/goals'
import { PremiumBanner } from '@/components/premium-banner'
import { Shimmer } from '@/components/ui/shimmer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col md:flex-row h-screen bg-gray-50">
        <div className="hidden md:block">
          <Sidebar />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-auto p-2 sm:p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
              <div className="flex-1 space-y-6">
                <div className="h-48 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-32 bg-white rounded-lg p-4 shadow-sm">
                      <Shimmer />
                    </div>
                  ))}
                </div>
                <div className="h-64 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
                <div className="h-96 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
              </div>
              <div className="w-full lg:w-80 space-y-6">
                <div className="h-64 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
                <div className="h-64 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
                <div className="h-48 bg-white rounded-lg p-6 shadow-sm">
                  <Shimmer />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-2 sm:p-4 md:p-6">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
            <div className="flex-1 space-y-4 md:space-y-6">
              <ActivityBanner />
              <MetricsCards />
              <GoalProgress />
              <FoodTable />
            </div>
            <div className="w-full lg:w-80 space-y-4 md:space-y-6">
              <MySchedule />
              <Goals />
              <PremiumBanner />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
