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
    <div className="overflow-x-auto rounded-2xl overflow-hidden">
      <table className="w-full min-w-[960px]">
        <thead>
          <tr
            style={{
              height: '52px',
              background: 'linear-gradient(90deg, #8DBCFF 0%, #A4F2FF 100%)',
              boxShadow: 'inset -5px -7px 14px 0px #CEF2FA, inset 5px 5px 5px 0px rgba(211,235,255,0.84), 5px 5px 10px 0px rgba(112,181,245,0.4)',
              borderRadius: '6px 6px 0px 0px',
              border: '1px solid #FFFFFF',
            }}
          >
            <th
              className="text-left px-6 min-w-[320px]"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px', color: '#1B3366' }}
            >
              Key Areas Report
            </th>
            {PHASES.map((p) => (
              <th
                key={p}
                className="text-center px-3 whitespace-nowrap"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px', color: '#1B3366' }}
              >
                Phase {p}
              </th>
            ))}
            <th
              className="text-left px-4 min-w-[200px]"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px', color: '#1B3366' }}
            >
              ODM Functional
            </th>
            <th
              className="text-center px-4 min-w-[110px]"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px', color: '#1B3366' }}
            >
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {summaryData.map((group) => (
            <Fragment key={group.group}>
              <tr style={{ background: 'rgba(186,219,255,0.45)' }}>
                <td colSpan={11} className="px-6 py-[9px] font-semibold text-slate-600" style={{ fontSize: '16px' }}>
                  {group.group}
                </td>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.name} style={{ background: '#FFFFFF', borderBottom: '1px solid #E2EEFF' }}>
                  <td className="px-6 py-[12px] text-slate-700" style={{ fontSize: '16px' }}>{row.name}</td>
                  {PHASES.map((p) => (
                    <td key={p} className="text-center px-3 py-[12px]" style={{ fontSize: '16px' }}>
                      {row.phases.includes(p) && (
                        <span className="text-slate-600 font-semibold">V</span>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-[12px] text-slate-500" style={{ fontSize: '15px' }}>{row.odmFunctional}</td>
                  <td className="px-4 py-[12px] text-center">
                    <Badge
                      variant="outline"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '14px',
                        padding: '3px 10px',
                        color: '#2563EB',
                        fontStyle: 'normal',
                        textTransform: 'none',
                        borderColor: '#93C5FD',
                        borderRadius: '8px',
                      }}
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
