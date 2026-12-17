import type { Issue, Project } from '../types';
export type Section = { title: string; items: string[] };
export const actions = ['Analyze bug','Improve report','Reproduction steps','Release notes','Project health'] as const;
export type Action = typeof actions[number];
export function assist(action: Action, issue: Issue | undefined, project: Project | undefined, all: Issue[]): Section[] {
  const list = all.filter(i => i.projectId === project?.id), done = list.filter(i => i.status === 'Resolved'), open = list.filter(i => i.status !== 'Resolved');
  const s = (title: string, ...items: string[]) => ({ title, items: items.length ? items : ['None'] });
  if (action === 'Release notes') return ['Critical','High','Medium','Low'].filter(v => done.some(i => i.severity === v)).map(v => s(v + ' priority fixes', ...done.filter(i => i.severity === v).map(i => `Fixed: ${i.title} (${i.id})`))).concat(done.length ? [] : [s('No resolved issues yet')]);
  if (action === 'Project health') {
    const critical = open.filter(i => i.severity === 'Critical');
    return [s('Overview', `${list.length} issues, ${open.length} unresolved`, list.length ? `${Math.round(done.length / list.length * 100)}% complete` : 'No issues recorded'),
      s('Unresolved critical issues', ...critical.map(i => `${i.id}: ${i.title}`)),
      s('Potential problems', ...(critical.length ? ['Critical bugs may block a release'] : []), ...(open.some(i => i.status === 'Review') ? ['Work is waiting for review'] : []))];
  }
  if (!issue) return [s('Select an issue first')];
  const steps = issue.steps.split('\n').map(x => x.replace(/^\d+\.\s*/, '').trim()).filter(Boolean);
  const actual = issue.description.trim() || issue.title;
  const expected = 'The action completes without this problem (please confirm).';
  if (action === 'Reproduction steps') return [s('Steps', ...(steps.length ? steps : ['Open the affected screen', 'Perform the action described in the title', 'Record what happens']).map((x, n) => `${n + 1}. ${x}`)), s('Expected result', expected), s('Actual result', actual)];
  if (action === 'Improve report') return [s('Summary', issue.title), s('Description', `Observed behavior: ${actual}`), s('Expected result', expected), s('Still needed', 'Browser or device', 'App version', ...(steps.length ? [] : ['Reproduction steps']))];
  return [s('Summary', `${issue.title} (${issue.status})`, actual),
    s('Possible causes (generic checklist)', 'A recent change to the affected component', 'Stale state or a timing problem', 'Unhandled input or environment differences'),
    s('Recommended severity', /crash|data loss|security|checkout|password|payment/i.test(issue.title + actual) ? 'Critical: the wording suggests a blocked core flow' : `${issue.severity}: keep the current rating`),
    s('Debugging steps', 'Reproduce in a clean session', 'Inspect console and network output', 'Compare with the last working version'),
    s('Next actions', 'Assign an owner', 'Add a regression test')];
}
