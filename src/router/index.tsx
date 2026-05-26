import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import FileApprovalPage from '@/pages/FileApproval'
import NPISchedulePage from '@/pages/NPISchedule'
import ListReadyPage from '@/pages/ListReady'
import SummaryTab from '@/pages/ListReady/tabs/SummaryTab'
import NUDDTab from '@/pages/ListReady/tabs/NUDDTab'
import SupplyChainTab from '@/pages/ListReady/tabs/SupplyChainTab'
import ProcessCapTab from '@/pages/ListReady/tabs/ProcessCapTab'
import BuildPlanningTab from '@/pages/ListReady/tabs/BuildPlanningTab'
import QualityPlanTab from '@/pages/ListReady/tabs/QualityPlanTab'
import DemaaItmTab from '@/pages/ListReady/tabs/DemaaItmTab'
import ActivityLogPage from '@/pages/ActivityLog'
import SystemSettingsPage from '@/pages/SystemSettings'
import HandBookPage from '@/pages/HandBook'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/list-ready/summary" replace /> },
      { path: 'file-approval', element: <FileApprovalPage /> },
      { path: 'npi-schedule', element: <NPISchedulePage /> },
      {
        path: 'list-ready',
        element: <ListReadyPage />,
        children: [
          { index: true, element: <Navigate to="summary" replace /> },
          { path: 'summary', element: <SummaryTab /> },
          { path: 'nudd', element: <NUDDTab /> },
          { path: 'supply-chain', element: <SupplyChainTab /> },
          { path: 'process-cap', element: <ProcessCapTab /> },
          { path: 'build-plan', element: <BuildPlanningTab /> },
          { path: 'quality-plan', element: <QualityPlanTab /> },
          { path: 'demaa-itm', element: <DemaaItmTab /> },
        ],
      },
      { path: 'activity-log', element: <ActivityLogPage /> },
      { path: 'system-settings', element: <SystemSettingsPage /> },
      { path: 'handbook', element: <HandBookPage /> },
    ],
  },
])
