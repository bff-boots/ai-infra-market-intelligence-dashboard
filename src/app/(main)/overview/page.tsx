"use client"

import { useMemo, useState } from "react"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

// 兼容模板中可复用的展示组件；当前页面使用了更贴合市场情报场景的卡片布局。
export type KpiEntry = { title: string; percentage: number; current: number; allowed: number; unit?: string }
export type KpiEntryExtended = { title: string; percentage: number; value: string; color: string }
export type PeriodValue = "previous-period" | "last-year" | "no-comparison"

type Signal = {
  name: string
  track: "AI 应用" | "AI 算力" | "云计算" | "芯片" | "光模块" | "机器人"
  region: "上海" | "杭州" | "宁波" | "嘉兴" | "南京" | "苏州" | "无锡" | "成都"
  stage: "线索收集" | "需求调研" | "方案比选" | "技术验证" | "试点中"
  score: number
  action: string
  verify: string
}

const signals: Signal[] = [
  { name: "高速互连链路评估", track: "光模块", region: "上海", stage: "技术验证", score: 86, action: "建立接口、链路、散热与兼容性确认表。", verify: "不能在前期承诺型号、价格或性能。" },
  { name: "推理集群扩容规划", track: "AI 算力", region: "杭州", stage: "方案比选", score: 84, action: "输出容量假设、试点范围与风险清单。", verify: "核验负载曲线、供电散热和交付窗口。" },
  { name: "智能制造视觉检测", track: "AI 应用", region: "嘉兴", stage: "试点中", score: 81, action: "明确试点产线、验收规则与反馈闭环。", verify: "核验样本质量、业务阈值和设备联动。" },
  { name: "机器人运维数字化", track: "机器人", region: "宁波", stage: "试点中", score: 76, action: "定义告警分级、工单字段和闭环指标。", verify: "核验设备协议、现场网络和数据权限。" },
  { name: "园区私有云改造", track: "云计算", region: "无锡", stage: "需求调研", score: 75, action: "对齐应用清单、迁移波次和责任边界。", verify: "核验现网架构与数据合规要求。" },
  { name: "芯片生态调研", track: "芯片", region: "成都", stage: "线索收集", score: 71, action: "建立应用框架、兼容性与测试维度清单。", verify: "核验公开资料版本与实际软硬件环境。" },
  { name: "机器人视觉集成调研", track: "机器人", region: "宁波", stage: "需求调研", score: 74, action: "梳理工位节拍、视觉需求与设备接口。", verify: "核验现场工况、样本质量和验收标准。" },
  { name: "云边协同试点规划", track: "云计算", region: "杭州", stage: "方案比选", score: 78, action: "整理边缘节点、数据流和运维责任边界。", verify: "核验网络条件、数据权限和扩容路径。" },
  { name: "光互连供应链信号整理", track: "光模块", region: "苏州", stage: "线索收集", score: 73, action: "建立产品方向、接口需求和验证计划清单。", verify: "核验公开资料、实际需求和供货周期。" },
  { name: "智能算力园区调研", track: "AI 算力", region: "南京", stage: "需求调研", score: 77, action: "梳理工作负载、机柜资源与试点验收口径。", verify: "核验供电散热、网络拓扑和交付窗口。" },
  { name: "工业 AI 方案跟进", track: "AI 应用", region: "嘉兴", stage: "技术验证", score: 79, action: "定义业务流程、数据样本与效果验证方案。", verify: "核验场景边界、人工复核和数据安全要求。" },
]

const trend = [
  { name: "AI 应用", value: 4 }, { name: "AI 算力", value: 3 }, { name: "云计算", value: 3 },
  { name: "芯片", value: 1 }, { name: "光模块", value: 3 }, { name: "机器人", value: 3 },
]

export default function Overview() {
  const [track, setTrack] = useState("全部")
  const [region, setRegion] = useState("全部")
  const [selected, setSelected] = useState<Signal | null>(null)
  const filtered = useMemo(() => signals.filter((item) => (track === "全部" || item.track === track) && (region === "全部" || item.region === region)), [track, region])
  const high = signals.filter((item) => item.score >= 80).length
  return <>
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
      <div><p className="text-sm font-medium text-indigo-600">PORTFOLIO PROJECT · DATA ANALYTICS</p><h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-50">AI 基础设施市场情报看板</h1><p className="mt-2 max-w-3xl text-sm text-gray-600 dark:text-gray-400">将行业信号转化为可筛选、可评分、可跟进的项目清单，服务于 AI、芯片、光模块和云计算的产品运营与技术销售场景。</p></div>
      <button className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">导出跟进简报</button>
    </section>
    <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">演示数据声明：看板中的线索为项目内置模拟研究数据，仅展示信息整理与机会评估方法，不对应真实客户、订单或市场事实。</div>
    <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{[[signals.length,"模拟研究线索"],[high,"高优先级信号"],[6,"覆盖赛道"],[8,"目标城市"]].map(([value,label]) => <div key={String(label)} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950"><dt className="text-sm text-gray-500">{label}</dt><dd className="mt-2 text-3xl font-semibold text-indigo-600">{value}</dd></div>)}</dl>
    <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3"><div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2 dark:border-gray-800 dark:bg-gray-950"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 className="font-semibold">赛道信号分布</h2><p className="text-sm text-gray-500">按模拟研究线索数量汇总</p></div><div className="flex gap-2"><select value={track} onChange={(e)=>setTrack(e.target.value)} className="rounded-md border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"><option>全部</option>{trend.map(item=><option key={item.name}>{item.name}</option>)}</select><select value={region} onChange={(e)=>setRegion(e.target.value)} className="rounded-md border border-gray-300 px-2 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"><option>全部</option>{["上海","杭州","宁波","嘉兴","南京","苏州","无锡","成都"].map(item=><option key={item}>{item}</option>)}</select></div></div><div className="mt-5 h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={trend}><CartesianGrid vertical={false} strokeDasharray="3 3"/><XAxis dataKey="name" tick={{fontSize:12}}/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" fill="#4f46e5" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
      <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950"><p className="text-xs font-semibold tracking-wider text-indigo-600">机会评分规则</p><h2 className="mt-2 font-semibold">透明、可解释的排序</h2><p className="mt-2 text-sm text-gray-600 dark:text-gray-400">紧迫度 × 10 + 匹配度 × 9 + 信息可见度 × 5，并归一化为 0–100 分。</p><p className="mt-4 text-sm text-gray-500">分数只帮助排定研究和沟通优先级，不能替代真实商业判断。</p></aside></section>
    <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3"><div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2 dark:border-gray-800 dark:bg-gray-950"><div className="flex items-center justify-between"><h2 className="font-semibold">机会信号</h2><span className="text-sm text-gray-500">{filtered.length} 条</span></div><div className="mt-4 space-y-3">{filtered.map(item=><button onClick={()=>setSelected(item)} key={item.name} className="flex w-full items-center gap-4 rounded-lg border border-gray-200 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-gray-800 dark:hover:bg-indigo-950/20"><span className="grid size-12 shrink-0 place-items-center rounded-lg bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950">{item.score}</span><span className="min-w-0 flex-1"><span className="flex flex-wrap gap-2"><span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">{item.track}</span><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">{item.stage}</span></span><strong className="mt-1 block text-sm">{item.name}</strong><small className="text-gray-500">{item.region}</small></span><span className="text-sm text-indigo-600">查看</span></button>)}</div></div>
      <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950"><p className="text-xs font-semibold tracking-wider text-indigo-600">FOLLOW-UP BRIEF</p><h2 className="mt-2 font-semibold">{selected?.name ?? "选择一条信号"}</h2>{selected ? <div className="mt-4 space-y-4 text-sm"><div><p className="font-medium text-gray-900 dark:text-gray-50">建议动作</p><p>{selected.action}</p></div><div><p className="font-medium text-gray-900 dark:text-gray-50">待确认事项</p><p>{selected.verify}</p></div><button className="w-full rounded-lg bg-indigo-600 px-3 py-2 font-medium text-white">加入跟进清单</button></div> : <p className="mt-3 text-sm text-gray-500">选择左侧线索，查看下一步动作和需要核验的边界条件。</p>}</aside></section>
  </>
}
