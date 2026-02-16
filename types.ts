
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  status: 'Completed' | 'In Progress' | 'Updating';
}

export interface Update {
  id: string;
  date: string;
  title: string;
  content: string;
  category: 'System' | 'Project' | 'Personal';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
