export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  bullets?: string[];
  milestone?: string;
  impact?: string;
  period: 'early' | 'growth' | 'today';
}

export interface CommunityStory {
  name: string;
  role: 'student' | 'parent' | 'teacher' | 'community';
  roleDisplay: string;
  tagline: string;
  quote: string;
  fullStory: string;
  location: string;
  imgSeed: string;
}

export interface CommunityInitiative {
  title: string;
  description: string;
  iconName: string;
}

export interface StatsItem {
  value: string;
  label: string;
  sublabel: string;
  category: 'direct' | 'relief' | 'community';
}
