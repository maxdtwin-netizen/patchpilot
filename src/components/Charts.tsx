import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import type { Issue, Severity } from '../types';
export function ActivityChart({ data }: { data: { day: string; opened: number; resolved: number }[] }) {
  return <ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9174ff" stopOpacity={.3}/><stop offset="100%" stopColor="#9174ff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#ffffff0c" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#777a8a',fontSize:11}}/><Tooltip contentStyle={{background:'#171821',border:'1px solid #292a35',borderRadius:10}}/><Area type="monotone" dataKey="opened" stroke="#9b82ff" strokeWidth={2} fill="url(#g)"/><Area type="monotone" dataKey="resolved" stroke="#4e9dff" strokeWidth={2} fill="transparent"/></AreaChart></ResponsiveContainer>;
}
export function SeverityChart({ issues, colors }: { issues: Issue[]; colors: string[] }) {
  return <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={(['Critical','High','Medium','Low'] as Severity[]).map((name,i)=>({name,value:issues.filter(x=>x.severity===name).length||0.01,color:colors[i]}))} dataKey="value" innerRadius={58} outerRadius={78} paddingAngle={5} stroke="none">{colors.map((c,i)=><Cell key={i} fill={c}/>)}</Pie><Tooltip contentStyle={{background:'#171821',border:'1px solid #292a35',borderRadius:10}}/></PieChart></ResponsiveContainer>;
}
