export interface Staff {
  id: string;
  name: string;
  personnelCode: string;
  department: string;
  position: string;
  photo?: string;
}

export interface Medicine {
  id: string;
  name: string;
  quantity: number;
  expiryDate: string;
}

export interface MedicalVisit {
  id: string;
  visitDate: string;
  staffId: string;
  symptoms: string;
  diagnosis: string;
  treatment: string;
  deliveredMeds: { medicineId: string; quantity: number }[];
  outcome: string;
  recorder: string; // Doctor/Nurse Name
}

export enum InspectionStatus {
  Pass = 'قبول',
  Fail = 'مردود',
}

export interface FireSafetyInspection {
  id: string;
  date: string;
  inspector: string;
  items: {
    name: string;
    status: InspectionStatus;
    action: string;
  }[];
}

export interface SafetyDrill {
  id: string;
  date: string;
  type: string;
  location: string;
  participants: string[]; // array of staff IDs
  duration: string; // e.g., "45 minutes"
  supervisor: string;
  evaluation: string;
  issues: string;
  feedback: string;
}

export interface Training {
  id: string;
  courseName: string;
  instructor: string;
  participants: string[]; // array of staff IDs
  date: string;
  evaluation: string;
  certificateIssued: boolean;
}

export interface Certificate {
  id:string;
  name: string;
  issuingBody: string;
  issueDate: string;
  expiryDate: string;
  fileName: string; // Just storing filename, not the file itself
}