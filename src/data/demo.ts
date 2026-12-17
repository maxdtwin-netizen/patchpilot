import type { Store } from '../types';
const base: Store = {
 workspace:'Acme Studio', user:'Dawid', dark:true, activities:[],
 projects:[
  {id:'p1',name:'Atlas Web App',description:'Customer analytics and reporting platform.',status:'Active',color:'#8b72ff'},
  {id:'p2',name:'Mobile Experience',description:'A faster, more personal mobile product.',status:'Active',color:'#4e9dff'},
  {id:'p3',name:'API Infrastructure',description:'Reliable services for our product ecosystem.',status:'Planning',color:'#39c6a5'}
 ],
 issues:[
  {id:'PP-1042',title:'Checkout hangs after applying discount code',description:'The checkout spinner never resolves after a valid discount is applied.',projectId:'p1',severity:'Critical',status:'In Progress',assignee:'Dawid',createdAt:'2026-12-15',steps:'1. Add an item to cart\n2. Apply a valid discount\n3. Select Continue to checkout'},
  {id:'PP-1041',title:'Profile image appears stretched on tablet',description:'Uploaded square avatars render at the wrong aspect ratio on tablet layouts.',projectId:'p2',severity:'High',status:'Open',assignee:'Jamie Chen',createdAt:'2026-12-14',steps:'1. Open profile on tablet\n2. Upload square image'},
  {id:'PP-1040',title:'Webhook retries exceed configured limit',description:'Failed events occasionally retry more times than the configured maximum.',projectId:'p3',severity:'High',status:'Review',assignee:'Sam Rivera',createdAt:'2026-12-13',steps:'1. Configure max attempts to 3\n2. Return an error from webhook endpoint'},
  {id:'PP-1039',title:'Dashboard chart labels overlap',description:'Date labels overlap on smaller screens.',projectId:'p1',severity:'Medium',status:'Open',assignee:'Taylor Kim',createdAt:'2026-12-12',steps:'1. Resize dashboard below 900px'},
  {id:'PP-1038',title:'Search loses focus after first result',description:'Keyboard focus disappears while typing in global search.',projectId:'p2',severity:'Medium',status:'In Progress',assignee:'Jamie Chen',createdAt:'2026-12-11',steps:'1. Type a search query'},
  {id:'PP-1037',title:'Export includes archived records',description:'CSV export should exclude archived records by default.',projectId:'p3',severity:'Low',status:'Resolved',assignee:'Sam Rivera',createdAt:'2026-12-10',steps:'1. Archive a record\n2. Export CSV'},
  {id:'PP-1036',title:'Dashboard totals ignore the selected date range',description:'Summary cards show all-time totals after a date filter is applied.',projectId:'p1',severity:'High',status:'Open',assignee:'Taylor Kim',createdAt:'2026-12-09',steps:'1. Open the dashboard\n2. Select Last 7 days'},
  {id:'PP-1035',title:'Password reset link expires immediately',description:'New reset links are rejected as expired.',projectId:'p1',severity:'Critical',status:'Open',assignee:'Dawid',createdAt:'2026-12-08',steps:'1. Request a password reset\n2. Open the emailed link'},
  {id:'PP-1034',title:'Saved report filters are lost after sign out',description:'Saved filters disappear in the next session.',projectId:'p1',severity:'Medium',status:'Review',assignee:'Jamie Chen',createdAt:'2026-12-07',steps:'1. Save a filter\n2. Sign out and sign in'},
  {id:'PP-1033',title:'App crashes when rotating during photo upload',description:'Rotating the device during an upload closes the app.',projectId:'p2',severity:'Critical',status:'Resolved',assignee:'Sam Rivera',createdAt:'2026-12-06',steps:'1. Start a photo upload\n2. Rotate the device'},
  {id:'PP-1032',title:'Push notifications arrive twice',description:'Some devices receive every notification twice.',projectId:'p2',severity:'High',status:'In Progress',assignee:'Dawid',createdAt:'2026-12-05',steps:'1. Sign in on Android\n2. Trigger a mention'},
  {id:'PP-1031',title:'Dark mode leaves onboarding text unreadable',description:'Onboarding captions use dark text on a dark background.',projectId:'p2',severity:'Low',status:'Resolved',assignee:'Taylor Kim',createdAt:'2026-12-04',steps:'1. Enable dark mode\n2. Reinstall and open the app'},
  {id:'PP-1030',title:'Rate limiter blocks internal health checks',description:'Health probes receive 429 responses under load.',projectId:'p3',severity:'High',status:'Resolved',assignee:'Jamie Chen',createdAt:'2026-12-03',steps:'1. Run a load test\n2. Call the health endpoint'},
  {id:'PP-1029',title:'Pagination skips records with equal timestamps',description:'Records created in the same second can be missed.',projectId:'p3',severity:'Medium',status:'Open',assignee:'Sam Rivera',createdAt:'2026-12-02',steps:'1. Create records in one second\n2. Page through results'},
  {id:'PP-1028',title:'API docs show an outdated auth header',description:'The published example uses a retired header name.',projectId:'p3',severity:'Low',status:'Resolved',assignee:'Dawid',createdAt:'2026-12-01',steps:'1. Open the API docs\n2. Copy the auth example'}
 ]
};

// Demo dates are relative to today so the activity chart is never empty.
const ago = (days: number) => new Date(Date.now() - days * 86400000 - 60000);
const issues = base.issues.map((i, n) => ({ ...i, createdAt: ago(Math.floor(n / 2)).toLocaleDateString('sv') }));
export const demo: Store = { ...base, issues, activities: issues.slice(0, 8).map((i, n) => ({ id: 'a-' + i.id, type: i.status === 'Resolved' ? 'issue-resolved' : 'issue-created', projectId: i.projectId, issueId: i.id, message: (i.status === 'Resolved' ? 'Resolved: ' : 'Reported: ') + i.title, createdAt: ago(Math.floor(n / 2)).toISOString() })) };
