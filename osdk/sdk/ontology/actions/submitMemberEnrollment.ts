import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMemberEnrollment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clubId: {
      displayName: 'ClubId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProvisional: {
      displayName: 'IsProvisional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new member enrollment record and triggers jurisdictional regulatory assessment.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly clubId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProvisional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly membershipTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new member enrollment record and triggers jurisdictional regulatory assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMemberEnrollment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMemberEnrollment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new member enrollment record and triggers jurisdictional regulatory assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} clubId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisional]
 * @param {ActionParam.PrimitiveType<"string">} [membershipTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMemberEnrollment extends ActionDefinition<submitMemberEnrollment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMemberEnrollment';
    description: 'Creates a new member enrollment record and triggers jurisdictional regulatory assessment.';
    displayName: 'Submit Member Enrollment';
    modifiedEntities: {
      MemberEnrollment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMemberEnrollment.ParamsDefinition;
    rid: 'ri.action.submit-member-enrollment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-member-enrollment';

    signatures: submitMemberEnrollment.Signatures;
  };
  apiName: 'submitMemberEnrollment';
  type: 'action';
  unsanitizedApiName: 'submit-member-enrollment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMemberEnrollment: submitMemberEnrollment = {
  apiName: 'submitMemberEnrollment',
  type: 'action',
  unsanitizedApiName: 'submit-member-enrollment',
  osdkMetadata: $osdkMetadata,
};
