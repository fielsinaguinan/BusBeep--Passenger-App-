import { ArrowRight, Calendar, Megaphone } from 'lucide-react';
import { Card } from './ui/card';

interface NewsItem {
  id: number;
  headline: string;
  description: string;
  date: string;
  category: 'schedule' | 'route' | 'announcement' | 'promo';
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    headline: 'Holiday Schedule Updates',
    description: 'Modified bus schedules for the upcoming Holy Week holidays. Check departure times before traveling.',
    date: 'March 15, 2026',
    category: 'schedule'
  },
  {
    id: 2,
    headline: 'New Manila to Baguio Route',
    description: 'Now offering direct express service from Manila to Baguio with limited stops for faster travel time.',
    date: 'March 10, 2026',
    category: 'route'
  },
  {
    id: 3,
    headline: '20% Discount for Students & PWD',
    description: 'Present valid IDs at the terminal to avail of government-mandated discounts on all routes.',
    date: 'March 5, 2026',
    category: 'promo'
  },
  {
    id: 4,
    headline: 'Terminal Safety Protocols',
    description: 'Enhanced safety measures implemented across all terminals including increased security presence.',
    date: 'February 28, 2026',
    category: 'announcement'
  },
  {
    id: 5,
    headline: 'Online Booking Now Available',
    description: 'Reserve your seats in advance through our new online booking system. No more long queues!',
    date: 'February 20, 2026',
    category: 'announcement'
  },
  {
    id: 6,
    headline: 'Cubao Terminal Renovation Complete',
    description: 'Newly renovated waiting areas with improved facilities, free WiFi, and charging stations now open.',
    date: 'February 15, 2026',
    category: 'announcement'
  }
];

export function NewsScreen() {
  const getCategoryBadge = (category: string) => {
    const styles = {
      schedule: 'bg-blue-100 text-blue-700',
      route: 'bg-green-100 text-green-700',
      announcement: 'bg-purple-100 text-purple-700',
      promo: 'bg-orange-100 text-orange-700',
    };
    return styles[category as keyof typeof styles] || styles.announcement;
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      schedule: 'Schedule',
      route: 'New Route',
      announcement: 'Announcement',
      promo: 'Promo',
    };
    return labels[category as keyof typeof labels] || 'Update';
  };

  return (
    <>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 pt-6 pb-8 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Megaphone className="h-7 w-7" />
          <h1 className="text-2xl font-bold">Company Announcements</h1>
        </div>
        <p className="text-green-100 text-sm">Latest news and updates</p>
      </div>

      {/* News List */}
      <div className="px-6 -mt-6 mb-6">
        <div className="space-y-4">
          {newsItems.map((item) => (
            <Card key={item.id} className="p-5 bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  {/* Category Badge */}
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${getCategoryBadge(item.category)}`}>
                    {getCategoryLabel(item.category)}
                  </span>
                  
                  {/* Headline */}
                  <h3 className="font-bold text-gray-800 text-lg mb-2 leading-snug">
                    {item.headline}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                  
                  {/* Date */}
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{item.date}</span>
                  </div>
                </div>
                
                {/* Read More Arrow */}
                <button 
                  className="text-green-700 hover:text-green-800 transition-colors flex-shrink-0 mt-8"
                  aria-label="Read more"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* End Message */}
      <div className="px-6 mb-6">
        <p className="text-center text-sm text-gray-500">
          You've reached the end of announcements
        </p>
      </div>
    </>
  );
}
