# 02 - Functional Requirements

Version: 0.0.1

Status: Draft

Last Updated: 2026-07-25

---

# Introduction

This document defines all functional requirements of ClinicOS.

Every feature implemented in the application must originate from this document.

Any new functionality should be documented here before implementation.

---

# FR-001 Authentication

## Description

The application shall support secure authentication and authorization.

## Features

- Owner account creation on first launch.
- Login.
- Logout.
- Session persistence.
- Remember me.
- Password hashing.
- Session expiration.
- User activation/deactivation.

---

# FR-002 Users

The system shall manage users.

Supported user types:

- Owner
- Admin
- Doctor
- Secretary

Future

- Nurse
- Accountant
- Receptionist

Features

- Create user
- Archive user
- Update user
- Reset password
- Lock account
- Assign permissions
- Assign clinics

---

# FR-003 Permissions

The application shall use Permission-Based Authorization.

Examples

- Create Patient
- Edit Patient
- Delete Patient
- Archive Patient
- Create Visit
- Unlock Visit
- Print Prescription
- View Billing
- Manage Users
- Create Appointment
- Restore Backup

Users receive Permissions through Roles.

---

# FR-004 Dashboard

Dashboard shall display

Today's Appointments

Today's Completed Visits

Danger Patients

Upcoming Reminders

Quick Statistics

Notifications

Recent Activity

Quick Search

Quick Actions

---

# FR-005 Patients

The application shall support

Create Patient

Edit Patient

Archive Patient

Restore Patient

Search Patient

Patient Timeline

Patient Attachments

Patient Notes

Patient Visit History

Patient Reminder

Each patient shall have

UUID

National ID

Personal Information

Contact Information

Emergency Contact

Medical Timeline

Attachments

---

# FR-006 Visits

Each patient may have multiple visits.

Every visit shall be immutable.

Unlocking a visit creates a new version.

Features

Create Visit

Update Draft

Auto Save

Lock Visit

Unlock Visit

Visit Version History

Visit Attachments

Visit Notes

Visit Print

Visit Timeline

---

# FR-007 Medical History

Medical History consists of

Core History

Dynamic History

Core History includes

Diabetes

Hypertension

Smoking

Drug Allergy

Allergy

Previous Operations

Family History

Occupation

Dynamic History allows unlimited additional entries.

---

# FR-008 Examination

Sections

General Examination

Local Examination

General Examination

Blood Pressure

Heart Rate

Respiratory Rate

Temperature

Weight

Height

BMI

GCS

Dynamic Fields

Local Examination

Depends on medical specialty.

Each specialty provides its own template.

---

# FR-009 Diseases

Doctors maintain their own disease library.

Features

Create

Archive

Update

Search

Favorites

---

# FR-010 Diagnoses

Doctors maintain diagnosis templates.

Supports

Favorites

Autocomplete

Quick Insert

Search

---

# FR-011 Medications

Each doctor owns a private medication library.

Medication Structure

Drug Name

Dose

Route

Frequency

Duration

Instructions

Supports

Favorites

Autocomplete

Drug Interaction (Future)

---

# FR-012 Radiology

Supports Smart Input.

Autocomplete.

Favorite studies.

Dynamic additions.

Chip UI.

---

# FR-013 Laboratory

Same behavior as Radiology.

Supports

Autocomplete

Favorites

Chip UI

Dynamic creation

---

# FR-014 Procedures

Examples

Coronary Angiography

Previous Operations

Cardiac Procedures

Each procedure may contain notes.

---

# FR-015 Attachments

Supports

Images

PDF

ECG

Echo Reports

CT

MRI

Documents

Files are stored on disk.

SQLite stores metadata only.

---

# FR-016 Appointments

Appointment Status

Scheduled

Arrived

In Progress

Completed

Rescheduled

No Show

Cancelled

Supports

Calendar

Reminder

Reschedule

Search

Queue Management

---

# FR-017 Reminder System

Supports

Visit Reminder

Medication Reminder (Future)

Follow-up Reminder

Custom Reminder

Notifications

Dashboard Integration

---

# FR-018 Billing

Supports

Consultation Fees

Services

Discount

Tax (Optional)

Payments

Invoices

Payment History

Receipt Printing

---

# FR-019 Printing

Print Engine supports

Prescription

Invoice

Medical Report

Patient Card

Visit Summary

Referral Letter (Future)

Custom Templates (Future)

---

# FR-020 Notification Center

Notifications include

Reminder

Backup Status

Sync Status

Appointment Alerts

System Alerts

Errors

---

# FR-021 Search Engine

Global Search

Search by

Phone

National ID

Patient Name

Doctor

Medication

Diagnosis

Visit

Appointment

Supports keyboard navigation.

---

# FR-022 Backup

Supports

Automatic Backup

Manual Backup

Restore

JSON Export

CSV Export

Backup Scheduling

---

# FR-023 Audit Trail

Tracks

Create

Update

Archive

Unlock

Print

Login

Logout

Permission Changes

Stores

User

Timestamp

Previous Value

Current Value

---

# FR-024 Logging

System Log

Audit Log

Error Log

Sync Log

---

# FR-025 Plugin System

Supports

Medical Specialties

Templates

Forms

Examinations

Diagnoses

Diseases

Future extensions

---

# FR-026 Theme Engine

Supports

Light

Dark

Custom Themes

Accent Colors

Typography

Responsive Layout

---

# FR-027 Event Bus

Events include

Appointment Created

Visit Locked

Visit Unlocked

Patient Created

Reminder Triggered

Backup Completed

Print Started

Sync Completed

Modules communicate through events.

---

# FR-028 AI Readiness

Reserved for future features

Diagnosis Suggestions

Drug Interaction

Clinical Summary

OCR

ECG Analysis

Echo Analysis

Medical Coding

---

# End of Document