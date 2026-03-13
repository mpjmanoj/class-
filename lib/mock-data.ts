import { User, Assignment, Submission } from './types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Aryan Sharma',
    email: 'student@skillforge.com',
    mobile: '9876543210',
    role: 'student',
    branch: 'Computer Science',
    semester: '6th',
    usn: '1MS21CS001',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2023-01-15',
  },
  {
    id: 'u2',
    name: 'Dr. Vikram Mehra',
    email: 'trainer@skillforge.com',
    mobile: '9887766554',
    role: 'trainer',
    branch: 'Computer Science',
    semester: 'N/A',
    usn: 'T-101',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2022-06-10',
  },
  {
    id: 'u3',
    name: 'Admin User',
    email: 'admin@skillforge.com',
    mobile: '9998887776',
    role: 'admin',
    branch: 'Administration',
    semester: 'N/A',
    usn: 'A-001',
    college: 'MSRIT',
    city: 'Bangalore',
    joinedAt: '2022-01-01',
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: 'a1',
    title: 'Operating Systems - Process Scheduling',
    subject: 'Operating Systems',
    description: 'Implement Round Robin and Priority Scheduling algorithms in C++.',
    dueDate: '2024-04-10T23:59:59',
    maxMarks: 50,
    targetBranch: ['Computer Science', 'Information Science'],
    targetSemester: ['6th'],
    trainerId: 'u2',
    status: 'active',
    allowResubmission: true,
    submissionType: 'both',
    acceptedFiles: ['.pdf', '.cpp', '.zip'],
  },
  {
    id: 'a2',
    title: 'Database Management Systems - SQL Queries',
    subject: 'DBMS',
    description: 'Write complex SQL queries for the given schema including Joins and Subqueries.',
    dueDate: '2024-03-25T23:59:59',
    maxMarks: 30,
    targetBranch: ['Computer Science'],
    targetSemester: ['4th', '6th'],
    trainerId: 'u2',
    status: 'active',
    allowResubmission: false,
    submissionType: 'file',
    acceptedFiles: ['.sql', '.pdf'],
  }
];

export const mockSubmissions: Submission[] = [
  {
    id: 's1',
    assignmentId: 'a1',
    studentId: 'u1',
    studentName: 'Aryan Sharma',
    submittedAt: '2024-03-12T14:30:00',
    fileName: 'Aryan_OS_Assignment.zip',
    status: 'evaluated',
    score: 45,
    feedback: 'Excellent implementation of RR scheduling. Code quality is great.',
    grade: 'A',
  },
  {
    id: 's2',
    assignmentId: 'a2',
    studentId: 'u1',
    studentName: 'Aryan Sharma',
    submittedAt: '2024-03-14T10:15:00',
    fileName: 'DBMS_Queries.sql',
    status: 'submitted',
  }
];
