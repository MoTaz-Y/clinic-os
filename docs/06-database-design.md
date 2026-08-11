# 06 - Database Design & Prisma Schema (SQLite & SaaS-Ready)

## 1. Overview

يقوم هذا التصميم على بيئة **SQLite محلياً (Offline-First)** مع تفعيل **WAL Mode (Write-Ahead Logging)** لضمان Concurrency عالي بين جهاز الدكتور وجهاز السكرتارية عبر الـ LAN.

### Key Architectural Principles:

- **Soft Delete:** جميع الكيانات الطبية تحتوي على `isArchived` وتستثنى من الـ Hard Delete.
- **Visit Immutability & Versioning:** الزيارة المعتمدة (`isLocked = true`) لا تُعدّل؛ أي تعديل مستقبلي ينشئ سجل في جدول `VisitVersion`.
- **JSON Flex Fields:** للتكيف مع الـ Specialty Templates (مثل Cardiology) والـ Dynamic Checkboxes دون كسر الـ Schema.

---

## 2. Prisma Schema Definition (`prisma/schema.prisma`)

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ==========================================
// 1. AUTHENTICATION & PERMISSION SYSTEM
// ==========================================

model User {
  id           String      @id @default(uuid())
  username     String      @unique
  passwordHash String
  fullName     String
  email        String?     @unique
  phone        String?
  role         String      @default("DOCTOR") // ADMIN, DOCTOR, SECRETARY, ACCOUNTANT
  isArchived   Boolean     @default(false)
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt

  permissions  UserPermission[]
  auditLogs    AuditLog[]
  doctorClinics DoctorClinic[]

  @@map("users")
}

model Permission {
  id          String           @id @default(uuid())
  code        String           @unique // e.g., "patient:create", "visit:unlock", "billing:manage"
  description String?
  users       UserPermission[]

  @@map("permissions")
}

model UserPermission {
  userId       String
  permissionId String
  user         User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)

  @@id([userId, permissionId])
  @@map("user_permissions")
}

// ==========================================
// 2. CLINIC & STRUCTURE (SaaS Ready)
// ==========================================

model Organization {
  id        String   @id @default(uuid())
  name      String
  clinics   Clinic[]
  createdAt DateTime @default(now())

  @@map("organizations")
}

model Clinic {
  id             String         @id @default(uuid())
  organizationId String?
  organization   Organization?  @relation(fields: [organizationId], references: [id])
  name           String
  specialty      String         @default("Cardiology")
  logoUrl        String?
  headerText     String?
  footerText     String?
  phoneNumbers   String?        // Comma-separated or JSON
  address        String?

  doctors        DoctorClinic[]
  appointments   Appointment[]
  visits         Visit[]
  settings       ClinicSettings?

  createdAt      DateTime       @default(now())

  @@map("clinics")
}

model DoctorClinic {
  userId   String
  clinicId String
  user     User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  clinic   Clinic @relation(fields: [clinicId], references: [id], onDelete: Cascade)

  @@id([userId, clinicId])
  @@map("doctor_clinics")
}

model ClinicSettings {
  id                  String   @id @default(uuid())
  clinicId            String   @unique
  clinic              Clinic   @relation(fields: [clinicId], references: [id], onDelete: Cascade)
  autoSaveIntervalSec Int      @default(10)
  prescriptionLayout  String   @default("STANDARD_A5") // JSON or Preset Name
  themeName           String   @default("dark-emerald")
  updatedAt           DateTime @updatedAt

  @@map("clinic_settings")
}

// ==========================================
// 3. PATIENT MANAGEMENT
// ==========================================

model Patient {
  id           String        @id @default(uuid())
  nationalId   String?       @unique
  fullName     String
  phone        String
  altPhone     String?
  age          Int
  gender       String        // "MALE" | "FEMALE"
  address      String?
  status       String        @default("STABLE") // STABLE, DANGER, CHRONIC
  isArchived   Boolean       @default(false)

  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  appointments Appointment[]
  visits       Visit[]
  attachments  Attachment[]

  @@index([phone])
  @@index([nationalId])
  @@index([fullName])
  @@map("patients")
}

// ==========================================
// 4. APPOINTMENT & QUEUE SYSTEM
// ==========================================

model Appointment {
  id          String   @id @default(uuid())
  clinicId    String
  patientId   String
  date        DateTime @default(now())
  status      String   @default("SCHEDULED") // SCHEDULED, ARRIVED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW
  queueNumber Int?
  notes       String?
  isDanger    Boolean  @default(false)

  clinic      Clinic   @relation(fields: [clinicId], references: [id], onDelete: Cascade)
  patient     Patient  @relation(fields: [patientId], references: [id], onDelete: Cascade)
  invoice     Invoice?
  visit       Visit?

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([clinicId, date])
  @@map("appointments")
}

// ==========================================
// 5. VISITS & MEDICAL RECORDS (Snapshot Architecture)
// ==========================================

model Visit {
  id            String         @id @default(uuid())
  clinicId      String
  patientId     String
  appointmentId String?        @unique
  currentVersion Int           @default(1)
  status        String         @default("DRAFT") // DRAFT, LOCKED, UNLOCKED
  isLocked      Boolean        @default(false)
  lockedAt      DateTime?

  clinic        Clinic         @relation(fields: [clinicId], references: [id])
  patient       Patient        @relation(fields: [patientId], references: [id])
  appointment   Appointment?   @relation(fields: [appointmentId], references: [id])
  versions      VisitVersion[]

  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  @@map("visits")
}

model VisitVersion {
  id                     String   @id @default(uuid())
  visitId                String
  versionNumber          Int
  createdById            String

  // Medical Data Structure (Stored as Structured Data or JSON for Flexibility)
  historyCheckboxes      String?  // JSON: {"diabetes": true, "htn": true}
  historyNotes           String?  // JSON: {"diabetes": "Metformin 500mg BID"}
  vitalSigns             String?  // JSON: {bp: "120/80", hr: 72, rr: 18, temp: 37, gcs: 15}
  generalExam            String?  // JSON or Text
  localExam              String?  // JSON Specialty Specific (e.g. Cardiac findings)

  radiologyTags          String?  // JSON Array: ["Chest X-Ray", "CT Brain"]
  laboratoryTags         String?  // JSON Array: ["CBC", "Lipid Profile"]
  coronaryAngio          Boolean  @default(false)
  coronaryAngioNotes     String?
  previousOperations     Boolean  @default(false)
  previousOperationsNotes String?
  differentialDiagnosis  String?  // JSON Array of Tags

  prescribedMedications  String?  // JSON Array of Medicine Items: [{name, dose, freq, duration, notes}]
  managementPlan         String?  // Free Text / Structured Plan

  changeReason           String?  // Populated on Unlock & Re-submit
  createdAt              DateTime @default(now())

  visit                  Visit    @relation(fields: [visitId], references: [id], onDelete: Cascade)

  @@unique([visitId, versionNumber])
  @@map("visit_versions")
}

// ==========================================
// 6. MEDICAL CATALOGS (Per-Clinic Custom Data)
// ==========================================

model MedicationCatalog {
  id          String   @id @default(uuid())
  clinicId    String
  name        String
  defaultDose String?
  form        String?  // Tablet, Syrup, Injection
  isArchived  Boolean  @default(false)

  @@unique([clinicId, name])
  @@map("medication_catalogs")
}

model DiseaseCatalog {
  id         String   @id @default(uuid())
  clinicId   String
  name       String
  category   String?
  isArchived Boolean  @default(false)

  @@unique([clinicId, name])
  @@map("disease_catalogs")
}

model InvestigationCatalog {
  id         String   @id @default(uuid())
  type       String   // "RADIOLOGY" | "LABORATORY"
  name       String   @unique
  category   String?

  @@map("investigation_catalogs")
}

// ==========================================
// 7. BILLING, ATTACHMENTS & AUDIT LOGS
// ==========================================

model Invoice {
  id            String      @id @default(uuid())
  appointmentId String      @unique
  appointment   Appointment @relation(fields: [appointmentId], references: [id], onDelete: Cascade)

  subTotal      Float
  discount      Float       @default(0.0)
  totalAmount   Float
  isPaid        Boolean     @default(false)
  items         String      // JSON Array: [{description: "Kashf", amount: 300}, {description: "ECG", amount: 100}]

  createdAt     DateTime    @default(now())

  @@map("invoices")
}

model Attachment {
  id        String   @id @default(uuid())
  patientId String
  patient   Patient  @relation(fields: [patientId], references: [id], onDelete: Cascade)
  fileName  String
  filePath  String   // Disk path relative to App Storage
  fileType  String   // e.g. "image/png", "application/pdf"
  fileSize  Int
  hash      String?  // For Integrity Check
  createdAt DateTime @default(now())

  @@map("attachments")
}

model AuditLog {
  id        String   @id @default(uuid())
  userId    String?
  user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  action    String   // e.g., "VISIT_UNLOCKED", "PATIENT_ARCHIVED", "LOGIN_SUCCESS"
  entity    String   // e.g., "Visit", "Patient"
  entityId  String?
  details   String?  // JSON string containing old vs new values or context
  ipAddress String?
  createdAt DateTime @default(now())

  @@map("audit_logs")
}
```
