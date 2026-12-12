import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type {
  AttendanceRecord,
  Employee,
  Expense,
  FieldTask,
  LeaveRequest,
  LocationLog,
  NotificationItem,
  Role,
  User,
  Visit,
} from '../types';

interface AppState {
  user: User | null;
  operationsFilter: string;
  operationsSearch: string;
  operationsDate: string;
  reportSearch: string;
  reportStatus: string;
  reportDateFrom: string;
  reportDateTo: string;
  reportTeam: string;
  demoMode: boolean;
  employees: Employee[];
  tasks: FieldTask[];
  visits: Visit[];
  expenses: Expense[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  locationLogs: LocationLog[];
  notifications: NotificationItem[];
  isWorking: boolean;
  setUser: (user: User | null) => void;
  setWorking: (working: boolean) => void;
  updateTask: (id: string, status: FieldTask['status']) => void;
  addTask: (task: FieldTask) => void;
  cancelTask: (id: string) => void;
  addVisit: (visit: Visit) => void;
  reviewVisit: (id: string, status: 'verified' | 'correction', notes: string) => void;
  addExpense: (expense: Expense) => void;
  applyLeave: (leave: LeaveRequest) => void;
  reviewLeave: (id: string, status: 'approved' | 'rejected', reviewedBy: string, notes: string) => void;
  forwardLeaveToAdmin: (id: string, reviewedBy: string, notes: string) => void;
  reviewLeaveByAdmin: (id: string, status: 'approved' | 'rejected', reviewedBy: string, notes: string) => void;
  addNotification: (title: string, body: string, role?: Role, relatedType?: NotificationItem['relatedType'], relatedId?: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  startAttendance: (employeeId: string, checkInLocation?: { latitude: number; longitude: number }) => void;
  endAttendance: (employeeId: string, checkOutLocation?: { latitude: number; longitude: number }) => void;
  updateLocation: (employeeId: string, employeeName: string, location: { latitude: number; longitude: number; accuracy: number | null }) => void;
  stopTracking: (employeeId: string) => void;
  resetDemo: () => void;
  signOut: () => void;
  reviewExpense: (id: string, status: 'approved' | 'rejected', reviewedBy: string, rejectionReason?: string) => void;
  setOperationsFilter: (filter: string) => void;
  setOperationsSearch: (search: string) => void;
  setOperationsDate: (date: string) => void;
  setReportSearch: (search: string) => void;
  setReportStatus: (status: string) => void;
  setReportDateFrom: (date: string) => void;
  setReportDateTo: (date: string) => void;
  setReportTeam: (team: string) => void;
}

const todayIso = new Date().toISOString().slice(0, 10);

const seedEmployees: Employee[] = [
  { id: 'EMP001', name: 'Dilip Kumar', phone: '9876500011', email: 'dilip@fieldflow.demo', team: 'North Zone', manager: 'Rohan Mehta', designation: 'Field Marketer', status: 'active', workStatus: 'working' },
  { id: 'EMP002', name: 'Arun Kumar', phone: '9876500012', email: 'arun@fieldflow.demo', team: 'North Zone', manager: 'Rohan Mehta', designation: 'Field Marketer', status: 'active', workStatus: 'working' },
  { id: 'EMP003', name: 'Neha Singh', phone: '9876500013', email: 'neha@fieldflow.demo', team: 'West Zone', manager: 'Sana Ali', designation: 'Field Marketer', status: 'active', workStatus: 'not_started' },
  { id: 'EMP004', name: 'Vikram Rao', phone: '9876500014', email: 'vikram@fieldflow.demo', team: 'West Zone', manager: 'Sana Ali', designation: 'Field Marketer', status: 'active', workStatus: 'leave' },
  { id: 'EMP005', name: 'Sana Ali', phone: '9876500015', email: 'sana@fieldflow.demo', team: 'East Zone', manager: 'Rohan Mehta', designation: 'Field Marketer', status: 'active', workStatus: 'offline' },
];

const seedTasks: FieldTask[] = [
  { id: 'T-1042', title: 'Restaurant product visit', businessName: 'ABC Restaurant', location: 'Central Market', marketType: 'Restaurant', address: 'Central Market Road', purpose: 'Product promotion', description: 'Present the new menu campaign and collect market feedback.', instructions: 'Speak with the owner and submit a geo-tagged photo.', priority: 'high', dueDate: 'Today, 2:30 PM', status: 'assigned', assignee: 'Dilip Kumar', employeeId: 'EMP001', assignedBy: 'Rohan Mehta', assignedAt: 'Today, 9:10 AM' },
  { id: 'T-1043', title: 'Distributor check-in', businessName: 'Nexus Distributors', location: 'Market Road', purpose: 'Stock review', priority: 'medium', dueDate: 'Today, 4:00 PM', status: 'accepted', assignee: 'Arun Kumar', employeeId: 'EMP002', assignedBy: 'Rohan Mehta', assignedAt: 'Today, 8:40 AM' },
];

const seedVisits: Visit[] = [
  { id: 'V-882', businessName: 'Grand Central Hotel', marketType: 'Hotel', address: 'Central District', purpose: 'Client meeting', description: 'Discussed the monthly campaign and follow-up needs.', date: 'Today, 10:15 AM', status: 'completed', employeeId: 'EMP001', employeeName: 'Dilip Kumar', checkInTime: '10:15 AM', checkOutTime: '11:05 AM', durationMinutes: 50, reviewStatus: 'verified', submissionTime: 'Today, 11:06 AM' },
];

const seedAttendance: AttendanceRecord[] = [
  { id: 'A-001', employeeId: 'EMP001', date: todayIso, checkIn: '09:08 AM', status: 'present' },
  { id: 'A-002', employeeId: 'EMP002', date: todayIso, checkIn: '09:20 AM', status: 'present' },
];

const seedLeaves: LeaveRequest[] = [
  { id: 'L-001', employeeId: 'EMP004', employeeName: 'Vikram Rao', leaveType: 'Sick', fromDate: '2026-12-11', toDate: '2026-12-12', reason: 'Medical appointment', status: 'approved', appliedAt: '2026-12-10, 4:20 PM', reviewedBy: 'Sana Ali' },
];

const seedNotifications: NotificationItem[] = [
  { id: 'N-001', role: 'marketer', employeeId: 'EMP001', title: 'New task assigned', body: 'ABC Restaurant: Product promotion visit.', read: false, relatedType: 'task', relatedId: 'T-1042', createdAt: 'Today, 9:10 AM' },
  { id: 'N-002', role: 'manager', title: 'Expense submitted', body: 'Dilip Kumar submitted a petrol expense.', read: false, relatedType: 'expense', createdAt: 'Today, 9:45 AM' },
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      operationsFilter: 'All',
      operationsSearch: '',
      operationsDate: '',
      reportSearch: '',
      reportStatus: 'All',
      reportDateFrom: '',
      reportDateTo: '',
      reportTeam: 'All',
      demoMode: true,
      employees: seedEmployees,
      tasks: seedTasks,
      visits: seedVisits,
      expenses: [
        { id: 'E-201', category: 'Petrol', amount: 450, description: 'Fuel for market visits', date: 'Today', status: 'approved' },
      ],
      attendance: seedAttendance,
      leaves: seedLeaves,
      locationLogs: [],
      notifications: seedNotifications,
      isWorking: false,
      setUser: (user) => set({ user }),
      setWorking: (isWorking) => set({ isWorking }),
      updateTask: (id, status) => set((state) => ({
        tasks: state.tasks.map((task) => task.id === id ? { ...task, status } : task),
        notifications: [
          { id: `N-${Date.now()}`, role: 'manager', title: `Task ${status.replace('_', ' ')}`, body: `${state.user?.name || 'Employee'} updated ${state.tasks.find((item) => item.id === id)?.businessName || 'a task'}.`, read: false, relatedType: 'task', relatedId: id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-a`, role: 'super_admin', title: `Task ${status.replace('_', ' ')}`, body: `${state.user?.name || 'Employee'} updated ${state.tasks.find((item) => item.id === id)?.businessName || 'a task'}.`, read: false, relatedType: 'task', relatedId: id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-m`, role: 'marketer', employeeId: 'EMP001', title: `Task ${status.replace('_', ' ')}`, body: `${state.tasks.find((item) => item.id === id)?.businessName || 'Task'} status changed to ${status.replace('_', ' ')}.`, read: false, relatedType: 'task', relatedId: id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      addTask: (task) => set((state) => ({
        tasks: [task, ...state.tasks],
        notifications: [
          { id: `N-${Date.now()}`, role: 'marketer', employeeId: task.employeeId, title: 'New task assigned', body: `${task.businessName}: ${task.purpose}.`, read: false, relatedType: 'task', relatedId: task.id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      cancelTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      })),
      addVisit: (visit) => set((state) => ({
        visits: [visit, ...state.visits],
        tasks: state.tasks.map((task) => task.employeeId === visit.employeeId && task.status === 'in_progress' ? { ...task, status: 'completed' as const } : task),
        notifications: [
          { id: `N-${Date.now()}`, role: 'manager', title: 'Visit submitted', body: `${visit.employeeName || 'Employee'} submitted a visit at ${visit.businessName}.`, read: false, relatedType: 'visit', relatedId: visit.id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-a`, role: 'super_admin', title: 'Visit submitted', body: `${visit.employeeName || 'Employee'} submitted a visit at ${visit.businessName}.`, read: false, relatedType: 'visit', relatedId: visit.id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      reviewVisit: (id, status, notes) => set((state) => ({
        visits: state.visits.map((visit) => visit.id === id ? { ...visit, reviewStatus: status, reviewNotes: notes } : visit),
        notifications: [
          { id: `N-${Date.now()}`, role: 'marketer', employeeId: 'EMP001', title: 'Visit reviewed', body: status === 'verified' ? 'Your visit was verified.' : 'Your visit needs correction.', read: false, relatedType: 'visit', relatedId: id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      addExpense: (expense) => set((state) => ({
        expenses: [expense, ...state.expenses],
        notifications: [
          { id: `N-${Date.now()}`, role: 'manager', title: 'Expense submitted', body: `${expense.category} expense for ₹${expense.amount}.`, read: false, relatedType: 'expense', relatedId: expense.id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-a`, role: 'super_admin', title: 'Expense submitted', body: `${expense.employeeName || 'Employee'} submitted ${expense.category} expense for ₹${expense.amount}.`, read: false, relatedType: 'expense', relatedId: expense.id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      applyLeave: (leave) => set((state) => ({
        leaves: [{ ...leave, status: 'pending_manager_approval' }, ...state.leaves],
        notifications: [
          { id: `N-${Date.now()}`, role: 'manager', title: 'Leave request submitted', body: `${leave.employeeName} applied for ${leave.leaveType} leave.`, read: false, relatedType: 'leave', relatedId: leave.id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      reviewLeave: (id, status, reviewedBy, notes) => set((state) => ({
        leaves: state.leaves.map((leave) => leave.id === id ? { ...leave, status, reviewedBy, reviewNotes: notes, rejectionReason: status === 'rejected' ? notes : undefined, managerReviewedAt: new Date().toISOString(), adminReviewedAt: undefined } : leave),
        notifications: [
          { id: `N-${Date.now()}`, role: 'marketer', employeeId: 'EMP001', title: `Leave ${status}`, body: `Your leave request was ${status} by ${reviewedBy}.`, read: false, relatedType: 'leave', relatedId: id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      forwardLeaveToAdmin: (id, reviewedBy, notes) => set((state) => ({
        leaves: state.leaves.map((leave) => leave.id === id ? { ...leave, status: 'pending_admin_approval', reviewedBy, reviewNotes: notes, managerReviewedAt: new Date().toISOString() } : leave),
        notifications: [
          { id: `N-${Date.now()}`, role: 'super_admin', title: 'Leave forwarded for approval', body: `${state.leaves.find((leave) => leave.id === id)?.employeeName || 'Employee'} leave request is ready for final approval.`, read: false, relatedType: 'leave', relatedId: id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-a`, role: 'marketer', employeeId: state.leaves.find((leave) => leave.id === id)?.employeeId, title: 'Leave under review', body: 'Your leave request was reviewed by the manager and forwarded for admin approval.', read: false, relatedType: 'leave', relatedId: id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      reviewLeaveByAdmin: (id, status, reviewedBy, notes) => set((state) => ({
        leaves: state.leaves.map((leave) => leave.id === id ? { ...leave, status, reviewedBy, reviewNotes: notes, rejectionReason: status === 'rejected' ? notes : undefined, adminReviewedAt: new Date().toISOString() } : leave),
        notifications: [
          { id: `N-${Date.now()}`, role: 'marketer', employeeId: state.leaves.find((leave) => leave.id === id)?.employeeId, title: status === 'approved' ? 'Your leave request has been approved.' : 'Your leave request has been rejected.', body: notes || `The final review was completed by ${reviewedBy}.`, read: false, relatedType: 'leave', relatedId: id, createdAt: 'Just now' },
          { id: `N-${Date.now()}-m`, role: 'manager', title: `Leave ${status}`, body: `${state.leaves.find((leave) => leave.id === id)?.employeeName || 'Employee'} leave request was ${status}.`, read: false, relatedType: 'leave', relatedId: id, createdAt: 'Just now' },
          ...state.notifications,
        ],
      })),
      addNotification: (title, body, role = 'marketer', relatedType, relatedId) => set((state) => ({
        notifications: [{ id: `N-${Date.now()}`, role, title, body, read: false, relatedType, relatedId, createdAt: 'Just now' }, ...state.notifications],
      })),
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map((item) => item.id === id ? { ...item, read: true } : item),
      })),
      markAllNotificationsRead: () => set((state) => ({
        notifications: state.notifications.map((item) => ({ ...item, read: true })),
      })),
      startAttendance: (employeeId, checkInLocation) => set((state) => {
        if (state.attendance.some((item) => item.employeeId === employeeId && item.date === todayIso && item.checkIn && !item.checkOut)) return {};
        return {
          attendance: [{ id: `A-${Date.now()}`, employeeId, date: todayIso, checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), checkInLocation, status: 'present' }, ...state.attendance],
          isWorking: true,
          employees: state.employees.map((employee) => employee.id === employeeId ? { ...employee, workStatus: 'working' as const } : employee),
          locationLogs: checkInLocation ? [{
            id: `LOC-${Date.now()}`,
            employeeId,
            employeeName: state.employees.find((employee) => employee.id === employeeId)?.name || 'Employee',
            latitude: checkInLocation.latitude,
            longitude: checkInLocation.longitude,
            accuracy: null,
            timestamp: new Date().toISOString(),
            isWorking: true,
          }, ...state.locationLogs] : state.locationLogs,
        };
      }),
      endAttendance: (employeeId, checkOutLocation) => set((state) => ({
        attendance: state.attendance.map((item) => item.employeeId === employeeId && item.date === todayIso && !item.checkOut
          ? { ...item, checkOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), checkOutLocation }
          : item),
        isWorking: false,
        employees: state.employees.map((employee) => employee.id === employeeId ? { ...employee, workStatus: 'offline' as const } : employee),
        locationLogs: state.locationLogs.map((log) => log.employeeId === employeeId ? { ...log, isWorking: false } : log),
      })),
      updateLocation: (employeeId, employeeName, location) => set((state) => ({
        locationLogs: [
          { id: `LOC-${Date.now()}`, employeeId, employeeName, latitude: location.latitude, longitude: location.longitude, accuracy: location.accuracy, timestamp: new Date().toISOString(), isWorking: true },
          ...state.locationLogs,
        ].slice(0, 300),
        employees: state.employees.map((employee) => employee.id === employeeId ? { ...employee, workStatus: 'working' as const } : employee),
      })),
      stopTracking: (employeeId) => set((state) => ({
        locationLogs: state.locationLogs.map((log) => log.employeeId === employeeId ? { ...log, isWorking: false } : log),
        employees: state.employees.map((employee) => employee.id === employeeId ? { ...employee, workStatus: 'offline' as const } : employee),
      })),
      resetDemo: () => set({
        user: null,
        operationsFilter: 'All',
        operationsSearch: '',
        operationsDate: '',
        reportSearch: '',
        reportStatus: 'All',
        reportDateFrom: '',
        reportDateTo: '',
        reportTeam: 'All',
        isWorking: false,
        employees: seedEmployees,
        tasks: seedTasks,
        visits: seedVisits,
        expenses: [{ id: 'E-201', category: 'Petrol', amount: 450, description: 'Fuel for market visits', date: 'Today', status: 'approved' }],
        attendance: seedAttendance,
        leaves: seedLeaves,
        locationLogs: [],
        notifications: seedNotifications,
      }),
      signOut: () => set({ user: null, isWorking: false }),
      setOperationsFilter: (operationsFilter) => set({ operationsFilter }),
      setOperationsSearch: (operationsSearch) => set({ operationsSearch }),
      setOperationsDate: (operationsDate) => set({ operationsDate }),
      setReportSearch: (reportSearch) => set({ reportSearch }),
      setReportStatus: (reportStatus) => set({ reportStatus }),
      setReportDateFrom: (reportDateFrom) => set({ reportDateFrom }),
      setReportDateTo: (reportDateTo) => set({ reportDateTo }),
      setReportTeam: (reportTeam) => set({ reportTeam }),
      reviewExpense: (id, status, reviewedBy, rejectionReason) => set((state) => ({
        expenses: state.expenses.map((expense) => expense.id === id ? {
          ...expense,
          status,
          reviewedBy,
          reviewTimestamp: new Date().toISOString(),
          rejectionReason: status === 'rejected' ? rejectionReason || 'Rejected by reviewer' : undefined,
        } : expense),
        notifications: [
          {
            id: `N-${Date.now()}`,
            role: 'marketer',
            employeeId: 'EMP001',
            title: `Expense ${status}`,
            body: `Your expense request was ${status} by ${reviewedBy}.`,
            read: false,
            relatedType: 'expense',
            relatedId: id,
            createdAt: 'Just now',
          },
          ...state.notifications,
        ],
      })),
    }),
    {
      name: 'fieldflow-demo-db',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
