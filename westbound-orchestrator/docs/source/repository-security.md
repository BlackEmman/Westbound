# Security Architecture Specification: Westbound Repository

## 1. Overview

- **Objective**: Establish secure, GDPR-conscious repository storage for Westbound AI workflows.
- **Principles**: Least privilege, data minimization, and auditability.

## 2. Infrastructure: `westbound` Bucket Policies

*Ensuring technical control matches Westbound AI's "Documentation-first" handover.*

- **Encryption Strategy**:
  - **At Rest**: AES-256 with KMS (Key Management Service) integration. Keys rotated annually.
  - **In Transit**: Enforced TLS 1.3 for all endpoints; strict bucket policy disabling unencrypted HTTP access.
- **IAM & Access Control**:
  - **Resource-Based Policy**: Deny all `s3:*` actions by default. Explicitly allow only via IAM Roles for Service Accounts (IRSA).
  - **Segregation**: Bucket partitioned into logical folders with distinct IAM scopes:
    - `/intake/`: Write-only for ingestion services.
    - `/processed/`: Read-only for internal AI-assisted analysis services.
    - `/archive/`: Append-only, object-locked (WORM) for compliance.
    - `/quarantine/`: Exception handling area.
- **Lifecycle Management**:
  - Automated transition to "Cold Storage" after 30 days.
  - Hard deletion (purge) after 90 days unless tagged as `Retention: Legal_Hold`.

## 3. Workflow Specification: Review & Release

*Focus: Accountability, simplicity, and leveraging existing tooling.*

- **Design Requirement**: Reviewers must see the exact draft, intended recipient/destination, and any warnings before action.
- **Implementation Strategy**:
  - **Primary Platform**: Microsoft 365 / Power Automate.
  - **Interface**: Outlook/Teams Approval Card (Summary, Draft, Warnings, \[Approve\], \[Request Changes\], \[Reject\]).
  - **Actions**:
    - `Approve & Release`: Authorizes the specific version to proceed to `/processed/`.
    - `Request Changes`: Triggers a loop back to the ingestion/preparation stage.
    - `Reject`: Permanently moves the object to `/archive/` and closes the ticket.
- **Audit Requirement**: Every decision must log the reviewer’s identity, the object version, the timestamp, and the final execution status (success/failure) in a central audit table.
- **Guardrail**: No response = No action. The workflow must not auto-release.

## 4. Operational Assumptions (Pilot Phase)

- **Volume**: 10–30 items per day.
- **Processing**: Individual, per-item processing (no batching).
- **Turnaround Time**: Human review expected within \[X\] hours/business day.
- **Validation Requirement**: Before full production deployment, Westbound AI must validate:
  - Peak arrival bursts (to ensure Power Automate concurrency limits are sufficient).
  - Average file size/complexity.
  - Actual turnaround time requirements.
- **Future-Proofing**: If volume exceeds pilot assumptions, we will reassess the trigger mechanism and implement batching or queue-based processing.

## 5. Implementation and Test Plan (Pilot Phase)

*Focus: Validating the "Review & Release" loop and security guardrails.*

### A. Implementation Phases

1. **Infrastructure Provisioning**: Configure storage containers (`/intake/`, `/processed/`, `/archive/`, `/quarantine/`) and M365 Approval environment.
2. **Workflow Build**: Create the Power Automate flow: `Trigger` -&gt; `Sanitize` -&gt; `Approval Request` -&gt; `Action`.
3. **Audit Log Setup**: Initialize the M365 List for `Trace-ID` and decision logging.

### B. Test Cases (Acceptance Criteria)

| ID | Scenario | Expected Outcome |
| --- | --- | --- |
| **TC-01** | **Happy Path** | Uploaded file triggers approval; `Approve` action moves file to `/processed/` and logs success. |
| **TC-02** | **Negative Path** | Malicious/Invalid file triggers immediate move to `/quarantine/` and alerts reviewer. |
| **TC-03** | **Exception Path** | Reviewer selects `Request Changes`; workflow notifies requester and maintains file in `/intake/`. |
| **TC-04** | **Security Path** | User without `Reviewer` role attempts to trigger action; system denies access. |
| **TC-05** | **Timeout Path** | No response from reviewer within 24h; workflow alerts admin and prevents auto-release. |

### C. Handover & Next Steps

- **Validation**: Monitor the first 30 days of the pilot to capture:
  - Peak arrival bursts.
  - Average processing time (ingestion to approval).
  - Frequency of "Request Changes" vs. "Approve".
- **Review**: Conduct a "Managed AI Ops" review at the end of the pilot to determine if batching or queue-based processing is required.