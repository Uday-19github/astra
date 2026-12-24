export type StaffRole = 'admin' | 'superadmin' | 'manager' | 'editor' | 'sales' | 'recruiter' | 'viewer';
const publishing = ['services', 'solutions', 'portfolio', 'industries', 'faqs'];
const pages = {
  editor: publishing, viewer: publishing, sales: ['contacts', 'newsletter'], recruiter: ['jobs', 'applications'],
};
export function staffHome(role: StaffRole) {
  return '/admin/' + (role in pages ? pages[role as keyof typeof pages][0] : 'dashboard');
}
export function visibleTo(role: StaffRole, path: string) {
  return ['admin', 'manager', 'superadmin'].includes(role) ||
    pages[role as keyof typeof pages]?.includes(path.split('/')[2]);
}
