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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ita under ADR-2608130100 and ADR-0093.",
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

export const objStatuteFact = defineObject({
  apiName: "StatuteFact",
  displayName: "Statute Fact",
  pluralDisplayName: "Statute Facts",
  description: "A single sourced legal or regulatory fact from the Italian statute catalog, keyed by uppercase ISO3 code, with provenance citation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    statuteCategory: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Regional-Culture Catalog Entry",
  pluralDisplayName: "Regional-Culture Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog for Italy, covering national dishes, protected products, beverages, crafts, festivals, or heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    entryType: str(),
    entryName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry compliance workflow for public-sector entities operating in Italy, tracking progression through required steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "A registry record tracking a public-sector entity's market-entry status and compliance posture in Italy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorIdentifier: str(),
    iso3Code: str(),
    registrationDate: ts(),
    complianceScore: dbl(),
    euEstablishmentMissing: bool(),
    pivaUnverified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceOperation = defineObject({
  apiName: "GovernanceOperation",
  displayName: "Governance Operation",
  pluralDisplayName: "Governance Operations",
  description: "An auditable governance operation executed by the market-entry compliance governor, recorded in the audit ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    targetEntityId: str(),
    executedAt: ts(),
    outcome: str(),
    auditTrailHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatuteFactForRegistry = defineLink({
  apiName: "statuteFactForRegistry",
  one: {
    object: objStatuteFact,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "statuteFacts",
      displayName: "statuteFacts",
      pluralDisplayName: "statuteFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureEntryForRegistry = defineLink({
  apiName: "cultureEntryForRegistry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseInRegistry = defineLink({
  apiName: "phaseInRegistry",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceTargetsPhase = defineLink({
  apiName: "governanceTargetsPhase",
  one: {
    object: objGovernanceOperation,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governanceOperations",
      displayName: "governanceOperations",
      pluralDisplayName: "governanceOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceReviewsRegistry = defineLink({
  apiName: "governanceReviewsRegistry",
  one: {
    object: objGovernanceOperation,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "governanceOperations",
      displayName: "governanceOperations",
      pluralDisplayName: "governanceOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyStatuteFact = defineCreateObjectAction({
  objectType: objStatuteFact,
  apiName: "verify-statute-fact",
  displayName: "Verify Statute Fact",
  description: "Marks a statute fact as verified after confirming its source URL was fetched and the summary matches the cited source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    statuteCategory: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntry = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "register-market-entry",
  displayName: "Register Market Entry",
  description: "Creates a new market-entry registry record for a public-sector operator, initializing compliance flags and registration date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorIdentifier: reqStr(),
    iso3Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry phase from in-progress to completed, recording the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernanceOperation = defineCreateObjectAction({
  objectType: objGovernanceOperation,
  apiName: "execute-governance-operation",
  displayName: "Execute Governance Operation",
  description: "Records an auditable governance operation (approve, reject, escalate) against a target entity with audit trail hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    targetEntityId: reqStr(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEuEstablishmentMissing = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "flag-eu-establishment-missing",
  displayName: "Flag EU Establishment Missing",
  description: "Sets the euEstablishmentMissing flag on a registry record when EU establishment documentation cannot be confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorIdentifier: reqStr(),
    iso3Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
