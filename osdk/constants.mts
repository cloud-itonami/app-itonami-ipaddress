export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ipaddress" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ipaddress-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ipregistrywritepath" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIpaddress" as const;
export const ONTOLOGY_DISPLAY_NAME = "IPAddress Registry Write Path" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the PDS write-path that manages IP address, ASN, prefix, and peering registry records via 37 XRPC commands backed by the etzhayyim substrate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ip-registry-write-path-osdk/1" as const;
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
