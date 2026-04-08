export interface ContentPlan {
  id: string;
  title: string;
  status: 'Planned' | 'Filming' | 'Editing' | 'Posted';
  date: string;
  hook: string;
  hashtags: string[];
}

export interface Trend {
  id: string;
  name: string;
  category: 'Sound' | 'Challenge' | 'Filter' | 'Topic';
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Try' | 'Completed';
}

export interface GrowthStat {
  date: string;
  followers: number;
  likes: number;
  views: number;
}
