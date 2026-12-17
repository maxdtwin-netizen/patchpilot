export type Status = 'Open' | 'In Progress' | 'Review' | 'Resolved';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
export type Project = { id: string; name: string; description: string; status: string; color: string };
export type Issue = { id: string; title: string; description: string; projectId: string; severity: Severity; status: Status; assignee: string; createdAt: string; steps: string; screenshot?: import('../data/attachments').Attachment };
export type ActivityEvent = { id: string; type: 'project-created' | 'project-updated' | 'project-deleted' | 'issue-created' | 'issue-updated' | 'issue-status-changed' | 'issue-resolved'; projectId: string; issueId?: string; message: string; createdAt: string };
export type Store = { projects: Project[]; issues: Issue[]; activities: ActivityEvent[]; workspace: string; user: string; dark: boolean };
