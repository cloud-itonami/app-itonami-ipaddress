export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ipaddress" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ipaddress-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ipregistryatonami" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIpaddress" as const;
export const ONTOLOGY_DISPLAY_NAME = "IP Address & ASN Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for IP address, ASN, prefix, and peering registry records written to the etzhayyim substrate via XRPC commands." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ipRegistryAtonamiToRepositoryAnchor",
    "fromObject": "IpAddressRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ipRegistryAtonamiToCanonicalParent",
    "fromObject": "IpAddressRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/ip-registry-atonami-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IpAddressRecord": "entityId",
  "AutonomousSystemNumber": "entityId",
  "PrefixAllocation": "entityId",
  "PeeringSession": "entityId",
  "ScanRegistryEntry": "entityId",
  "IpRegistryCommand": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "write-ip-address-record": {
    "objectType": "IpAddressRecord",
    "primaryKey": "entityId"
  },
  "verify-asn-authority": {
    "objectType": "AutonomousSystemNumber",
    "primaryKey": "entityId"
  },
  "propagate-prefix-delegation": {
    "objectType": "PrefixAllocation",
    "primaryKey": "entityId"
  },
  "flag-scan-registry-entry": {
    "objectType": "ScanRegistryEntry",
    "primaryKey": "entityId"
  },
  "log-xrpc-command-invocation": {
    "objectType": "IpRegistryCommand",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
