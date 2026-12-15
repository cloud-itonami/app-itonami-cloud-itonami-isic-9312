export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sportsclubmembershipgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sports Club Membership Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9312 sports-club membership lifecycle: enrollment, jurisdictional regulatory assessment, disciplinary screening, and membership-action finalization with audit-ledger traceabili" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sports-club-membership-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberEnrollment": "entityId",
  "RegulatoryAssessment": "entityId",
  "DisciplinaryComplaint": "entityId",
  "MembershipAction": "entityId",
  "SportsClub": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-member-enrollment": {
    "objectType": "MemberEnrollment",
    "primaryKey": "entityId"
  },
  "run-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "file-disciplinary-complaint": {
    "objectType": "DisciplinaryComplaint",
    "primaryKey": "entityId"
  },
  "finalize-membership-action": {
    "objectType": "MembershipAction",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
