import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEuEstablishmentMissing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    euEstablishmentMissing: {
      displayName: 'EuEstablishmentMissing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    iso3Code: {
      displayName: 'Iso3Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorIdentifier: {
      displayName: 'OperatorIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pivaUnverified: {
      displayName: 'PivaUnverified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation cannot be confirmed.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly euEstablishmentMissing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3Code: ActionParam.PrimitiveType<'string'>;

    readonly operatorIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly pivaUnverified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation cannot be confirmed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEuEstablishmentMissing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEuEstablishmentMissing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation cannot be confirmed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [euEstablishmentMissing]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3Code
 * @param {ActionParam.PrimitiveType<"string">} operatorIdentifier
 * @param {ActionParam.PrimitiveType<"boolean">} [pivaUnverified]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEuEstablishmentMissing extends ActionDefinition<flagEuEstablishmentMissing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEuEstablishmentMissing';
    description: 'Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation cannot be confirmed.';
    displayName: 'Flag EU Establishment Missing';
    modifiedEntities: {
      MarketEntryRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEuEstablishmentMissing.ParamsDefinition;
    rid: 'ri.action.flag-eu-establishment-missing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-eu-establishment-missing';

    signatures: flagEuEstablishmentMissing.Signatures;
  };
  apiName: 'flagEuEstablishmentMissing';
  type: 'action';
  unsanitizedApiName: 'flag-eu-establishment-missing';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEuEstablishmentMissing: flagEuEstablishmentMissing = {
  apiName: 'flagEuEstablishmentMissing',
  type: 'action',
  unsanitizedApiName: 'flag-eu-establishment-missing',
  osdkMetadata: $osdkMetadata,
};
