export interface Quote {
  q: string; // Quote text
  a: string; // Author
  h?: string; // HTML format (optional)
}

export type ScreenName = 'Home' | 'Explore' | 'Favorites' | 'About' | 'Settings';

export interface TabRoute {
  name: ScreenName;
  icon: any;
  label: string;
}

export type ThemeColor = 'blue' | 'purple' | 'orange' | 'green';