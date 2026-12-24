import type { UserRole } from '@/types/common';

const publishing = new Set(['/api/services', '/api/solutions', '/api/portfolio', '/api/industries', '/api/faqs']);
const recruiting = new Set(['/api/careers/jobs', '/api/careers/apply']);
const sales = new Set(['/api/contact', '/api/newsletter']);

export function canAccess(role: UserRole, base: string, path: string, method: string): boolean {
  if (role === 'admin' || role === 'superadmin') return true;
  const resource = base.toLowerCase();
  const action = path.toLowerCase();
  if (action.includes('permanent')) return false;
  const read = method === 'GET' || method === 'HEAD';
  const media = resource === '/api/upload' && ['/image', '/video'].includes(action);
  const resume = resource === '/api/upload' && action === '/resume/file';
  const cms = publishing.has(resource);
  switch (role) {
    case 'manager':
      return cms || recruiting.has(resource) || sales.has(resource) || media || resume ||
        ['/api/pages', '/api/offices', '/api/admin'].includes(resource);
    case 'editor': return cms || media || (resource === '/api/pages' && read);
    case 'sales': return sales.has(resource) && (read || method === 'PATCH' || action.endsWith('/bulk-status'));
    case 'recruiter': return recruiting.has(resource) || resume;
    case 'viewer': return cms && read;
    default: return false;
  }
}
