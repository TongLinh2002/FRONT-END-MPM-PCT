import { Fragment } from 'react'
import { Badge } from '@/components/ui/badge'

const PHASES = [1, 2, 3, 4, 5, 6, 7, 8] as const

interface SummaryRow {
  name: string
  phases: number[]
  odmFunctional: string
}

interface SummaryGroup {
  group: string
  rows: SummaryRow[]
}

const summaryData: SummaryGroup[] = [
  {
    group: 'NUDD',
    rows: [
      {
        name: 'NUDD summary and update',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'Phase 1RD Phase2~8OPSPE/SQE',
      },
    ],
  },
  {
    group: 'Supply chain',
    rows: [
      { name: 'Supply chain map', phases: [2, 7], odmFunctional: 'MPM/Sales' },
      { name: 'Single/sole source summary', phases: [3, 4, 5, 6, 7, 8], odmFunctional: 'MPM/Sales' },
    ],
  },
  {
    group: 'Process capability',
    rows: [
      {
        name: 'PFMEA & QC flow chart',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'OPS PE ME/EE',
      },
    ],
  },
  {
    group: 'Build planning',
    rows: [
      { name: 'L3/L6 packaging validation plan', phases: [3, 4, 5], odmFunctional: 'MPM' },
      { name: 'RTB checklist', phases: [3, 4, 5, 6, 7], odmFunctional: 'MPM' },
      { name: 'Test plan', phases: [2, 3, 4, 5, 6, 7], odmFunctional: 'PE EE/TE' },
      { name: 'FAI audit report', phases: [4, 5, 6], odmFunctional: 'OBE' },
    ],
  },
]

export default function SummaryTab() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-50">
            <th className="text-left px-4 py-3 font-medium text-slate-600 min-w-[220px]">
              Key Areas Report
            </th>
            {PHASES.map((p) => (
              <th
                key={p}
                className="text-center px-2 py-3 font-medium text-slate-600 w-16 whitespace-nowrap"
              >
                Phase {p}
              </th>
            ))}
            <th className="text-left px-4 py-3 font-medium text-slate-600 min-w-[180px]">
              ODM Functional
            </th>
            <th className="text-center px-4 py-3 font-medium text-slate-600 w-28">Status</th>
          </tr>
        </thead>
        <tbody>
          {summaryData.map((group) => (
            <Fragment key={group.group}>
              <tr className="bg-blue-50/60">
                <td colSpan={11} className="px-4 py-2 font-medium text-slate-700">
                  {group.group}
                </td>
              </tr>
              {group.rows.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-3 text-slate-700">{row.name}</td>
                  {PHASES.map((p) => (
                    <td key={p} className="text-center px-2 py-3">
                      {row.phases.includes(p) && (
                        <span className="text-slate-600 font-medium">V</span>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-slate-500 text-xs">{row.odmFunctional}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-500 hover:bg-blue-50"
                    >
                      待處理
                    </Badge>
                  </td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
