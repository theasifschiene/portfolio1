
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  type: 'featured' | 'mini';
  image?: string;
  link?: string;
}

export interface Skill {
  category: string;
  items: string[];
}
