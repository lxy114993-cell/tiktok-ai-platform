export type ViewType = 'home' | 'image-gen' | 'video-gen' | 'history' | 'announcements' | 'changelog' | 'models' | 'profile' | 'pricing' | 'settings';

export interface NavItem {
  id: ViewType;
  label: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'image-gen', label: '图片生成', icon: 'Sparkles' },
  { id: 'video-gen', label: '视频生成', icon: 'Video' },
  { id: 'history', label: '历史记录', icon: 'History' },
];
