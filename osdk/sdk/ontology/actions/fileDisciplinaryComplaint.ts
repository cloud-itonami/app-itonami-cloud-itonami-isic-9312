import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileDisciplinaryComplaint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complaintCategory: {
      displayName: 'ComplaintCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complaintDate: {
      displayName: 'ComplaintDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isScreened: {
      displayName: 'IsScreened';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningNotes: {
      displayName: 'ScreeningNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Opens a new disciplinary complaint against a member and initiates screening workflow.
   */
  export interface Params {
    readonly complaintCategory: ActionParam.PrimitiveType<'string'>;

    readonly complaintDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isScreened?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new disciplinary complaint against a member and initiates screening workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileDisciplinaryComplaint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileDisciplinaryComplaint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new disciplinary complaint against a member and initiates screening workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complaintCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} complaintDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreened]
 * @param {ActionParam.PrimitiveType<"string">} [screeningNotes]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileDisciplinaryComplaint extends ActionDefinition<fileDisciplinaryComplaint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileDisciplinaryComplaint';
    description: 'Opens a new disciplinary complaint against a member and initiates screening workflow.';
    displayName: 'File Disciplinary Complaint';
    modifiedEntities: {
      DisciplinaryComplaint: {
        created: true;
        modified: false;
      };
    };
    parameters: fileDisciplinaryComplaint.ParamsDefinition;
    rid: 'ri.action.file-disciplinary-complaint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-disciplinary-complaint';

    signatures: fileDisciplinaryComplaint.Signatures;
  };
  apiName: 'fileDisciplinaryComplaint';
  type: 'action';
  unsanitizedApiName: 'file-disciplinary-complaint';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileDisciplinaryComplaint: fileDisciplinaryComplaint = {
  apiName: 'fileDisciplinaryComplaint',
  type: 'action',
  unsanitizedApiName: 'file-disciplinary-complaint',
  osdkMetadata: $osdkMetadata,
};
