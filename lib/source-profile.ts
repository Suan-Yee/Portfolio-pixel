import { profile } from './portfolio';
export const sourceProfile: {
  languages: string[];
  contributions: { count: number; period: string } | null;
  repositories: { name: string; description: string; language: string; url: string }[];
} = {
  languages: ['Java', 'Go', 'TypeScript', 'JavaScript'],
  contributions: null,
  repositories: [
    { name: 'SpringJpa', description: 'Public repository on my GitHub profile.', language: '', url: `${profile.github}/SpringJpa` },
    { name: 'SpringMVC', description: 'Public repository on my GitHub profile.', language: '', url: `${profile.github}/SpringMVC` },
    { name: 'Expense-Tracker', description: 'Public repository on my GitHub profile.', language: '', url: `${profile.github}/Expense-Tracker` },
  ],
};
