export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ita" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166ita" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ita" as const;
export const ONTOLOGY_DISPLAY_NAME = "Italy Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Italy's public-sector market-entry and procurement compliance service, covering statute facts, regional-culture catalogs, market-entry phases, and governance operations under ISO 3166 ITA" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-ita-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteFact": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "MarketEntryRegistry": "entityId",
  "GovernanceOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statute-fact": {
    "objectType": "StatuteFact",
    "primaryKey": "entityId"
  },
  "register-market-entry": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "execute-governance-operation": {
    "objectType": "GovernanceOperation",
    "primaryKey": "entityId"
  },
  "flag-eu-establishment-missing": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
