import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9312 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberEnrollment = defineObject({
  apiName: "MemberEnrollment",
  displayName: "Member Enrollment Record",
  pluralDisplayName: "Member Enrollment Records",
  description: "A single membership enrollment intake for a sports club, capturing applicant identity, club assignment, and enrollment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    clubId: str(),
    enrollmentDate: ts(),
    membershipTier: str(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Jurisdictional Regulatory Assessment",
  pluralDisplayName: "Jurisdictional Regulatory Assessments",
  description: "A per-jurisdiction membership-governance regulatory assessment evaluating whether an enrollment or action complies with local sports-club governance law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    regulatoryNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisciplinaryComplaint = defineObject({
  apiName: "DisciplinaryComplaint",
  displayName: "Disciplinary Complaint",
  pluralDisplayName: "Disciplinary Complaints",
  description: "A disciplinary complaint filed against a club member, initiating the screening and adjudication process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complaintDate: ts(),
    severityLevel: int(),
    complaintCategory: str(),
    isScreened: bool(),
    screeningNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembershipAction = defineObject({
  apiName: "MembershipAction",
  displayName: "Membership Action",
  pluralDisplayName: "Membership Actions",
  description: "A finalized membership action such as suspension or expulsion, with audit-ledger traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    effectiveDate: ts(),
    durationDays: int(),
    isFinalized: bool(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSportsClub = defineObject({
  apiName: "SportsClub",
  displayName: "Sports Club",
  pluralDisplayName: "Sports Clubs",
  description: "A registered sports club entity that serves as the organizational unit for membership governance under ISIC 9312.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clubName: str(),
    jurisdictionCode: str(),
    registrationDate: ts(),
    activeMemberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only audit record capturing governance decisions and state transitions for data-sovereignty compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClubHasEnrollment = defineLink({
  apiName: "clubHasEnrollment",
  one: {
    object: objSportsClub,
    metadata: {
      apiName: "enrollments",
      displayName: "enrollments",
      pluralDisplayName: "enrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "club",
      displayName: "club",
      pluralDisplayName: "club",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnrollmentAssessedBy = defineLink({
  apiName: "enrollmentAssessedBy",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "enrollment",
      displayName: "enrollment",
      pluralDisplayName: "enrollment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintTargetsMember = defineLink({
  apiName: "complaintTargetsMember",
  one: {
    object: objDisciplinaryComplaint,
    metadata: {
      apiName: "complaints",
      displayName: "complaints",
      pluralDisplayName: "complaints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "enrollment",
      displayName: "enrollment",
      pluralDisplayName: "enrollment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintResultsInAction = defineLink({
  apiName: "complaintResultsInAction",
  one: {
    object: objDisciplinaryComplaint,
    metadata: {
      apiName: "resultingActions",
      displayName: "resultingActions",
      pluralDisplayName: "resultingActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMembershipAction,
    metadata: {
      apiName: "complaint",
      displayName: "complaint",
      pluralDisplayName: "complaint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionRecordedInLedger = defineLink({
  apiName: "actionRecordedInLedger",
  one: {
    object: objMembershipAction,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "action",
      displayName: "action",
      pluralDisplayName: "action",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMemberEnrollment = defineCreateObjectAction({
  objectType: objMemberEnrollment,
  apiName: "submit-member-enrollment",
  displayName: "Submit Member Enrollment",
  description: "Creates a new member enrollment record and triggers jurisdictional regulatory assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    clubId: reqStr(),
    enrollmentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "run-regulatory-assessment",
  displayName: "Run Regulatory Assessment",
  description: "Executes a per-jurisdiction compliance evaluation against a pending enrollment or action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDisciplinaryComplaint = defineCreateObjectAction({
  objectType: objDisciplinaryComplaint,
  apiName: "file-disciplinary-complaint",
  displayName: "File Disciplinary Complaint",
  description: "Opens a new disciplinary complaint against a member and initiates screening workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complaintDate: reqTs(),
    severityLevel: reqInt(),
    complaintCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeMembershipAction = defineCreateObjectAction({
  objectType: objMembershipAction,
  apiName: "finalize-membership-action",
  displayName: "Finalize Membership Action",
  description: "Finalizes a suspension or expulsion action and writes an immutable audit-ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    effectiveDate: reqTs(),
    durationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry to prevent further modification, ensuring data-sovereignty integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
