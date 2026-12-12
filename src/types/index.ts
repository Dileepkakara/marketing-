export type Role = 'super_admin' | 'admin' | 'manager' | 'marketer';
export interface User { id: string; name: string; phone: string; role: Role; }
export type TaskStatus = 'assigned' | 'accepted' | 'in_progress' | 'completed' | 'rejected';
export interface FieldTask {
  id: string; title: string; businessName: string; location: string; purpose: string;
  priority: 'low' | 'medium' | 'high'; dueDate: string; status: TaskStatus; assignee: string;
  employeeId?: string; marketType?: string; address?: string; description?: string;
  instructions?: string; assignedBy?: string; assignedAt?: string;
}
export interface Visit {
  id: string; businessName: string; marketType: string; address: string; purpose: string;
  date: string; status: 'completed' | 'follow_up';
  employeeId?: string; employeeName?: string; taskId?: string; description?: string;
  latitude?: number; longitude?: number; accuracy?: number; photos?: string[];
  checkInTime?: string; checkOutTime?: string; durationMinutes?: number;
  reviewStatus?: 'pending' | 'verified' | 'correction';
  reviewNotes?: string; submissionTime?: string;
  photoMetadata?: VisitPhotoMetadata[];
}

export interface VisitPhotoMetadata {
  photoId: string;
  employeeId: string;
  employeeName: string;
  visitId: string;
  businessName: string;
  marketType: string;
  photoUri: string;
  latitude?: number;
  longitude?: number;
  accuracy?: number | null;
  gpsCaptureTimestamp: string;
  photoCaptureTimestamp: string;
  address: string;
  uploadTimestamp: string;
  uploadStatus: 'saved';
}
export interface Expense {
  id: string; category: string; amount: number; description: string; date: string;
  status: 'pending' | 'approved' | 'rejected';
  employeeId?: string; employeeName?: string; time?: string; relatedVisitId?: string;
  reviewedBy?: string; reviewTimestamp?: string; rejectionReason?: string;
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  email: string;
  team: string;
  manager: string;
  designation: string;
  status: 'active' | 'inactive';
  workStatus: 'working' | 'not_started' | 'leave' | 'offline';
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  checkInLocation?: { latitude: number; longitude: number };
  checkOutLocation?: { latitude: number; longitude: number };
  status: 'present' | 'absent' | 'leave' | 'holiday';
  durationMinutes?: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: 'Casual' | 'Sick' | 'Earned';
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'pending' | 'pending_manager_approval' | 'pending_admin_approval' | 'approved' | 'rejected' | 'cancelled';
  appliedAt: string;
  reviewedBy?: string;
  reviewNotes?: string;
  rejectionReason?: string;
  managerReviewedAt?: string;
  adminReviewedAt?: string;
}

export interface LocationLog {
  id: string;
  employeeId: string;
  employeeName: string;
  latitude: number;
  longitude: number;
  accuracy: number | null;
  timestamp: string;
  isWorking: boolean;
}

export interface NotificationItem {
  id: string;
  role: Role;
  employeeId?: string;
  title: string;
  body: string;
  read: boolean;
  relatedType?: 'task' | 'visit' | 'expense' | 'leave';
  relatedId?: string;
  createdAt: string;
}
