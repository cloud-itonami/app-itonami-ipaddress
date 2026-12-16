import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIpAddressRecord = defineObject({
  apiName: "IpAddressRecord",
  displayName: "IP Address Record",
  pluralDisplayName: "IP Address Records",
  description: "A single IP address entry in the registry with geolocation, abuse scoring, and RIR delegation metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ipAddress: str(),
    prefixLength: int(),
    geographicLatitude: dbl(),
    geographicLongitude: dbl(),
    abuseScore: dbl(),
    isFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutonomousSystemNumber = defineObject({
  apiName: "AutonomousSystemNumber",
  displayName: "Autonomous System Number",
  pluralDisplayName: "Autonomous System Numbers",
  description: "An Autonomous System Number (ASN) registered with an RIR, with peering and routing authority metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    asnNumber: int(),
    organizationName: str(),
    countryCode: str(),
    rirAuthority: str(),
    isAuthorityVerified: bool(),
    verificationDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrefixAllocation = defineObject({
  apiName: "PrefixAllocation",
  displayName: "Prefix Allocation",
  pluralDisplayName: "Prefix Allocations",
  description: "An IP prefix allocation delegated from an RIR through NIR or ISP to an end holder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prefixCidr: str(),
    delegationDepth: int(),
    holderOrganization: str(),
    isDelegationActive: bool(),
    propagatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPeeringSession = defineObject({
  apiName: "PeeringSession",
  displayName: "Peering Session",
  pluralDisplayName: "Peering Sessions",
  description: "A BGP peering relationship between two autonomous systems with session state and policy metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionType: str(),
    peeringPolicy: str(),
    isSessionActive: bool(),
    establishedAt: ts(),
    lastFlapAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScanRegistryEntry = defineObject({
  apiName: "ScanRegistryEntry",
  displayName: "Scan Registry Entry",
  pluralDisplayName: "Scan Registry Entrys",
  description: "An entry in the scan registry tracking active network scanning activity against IP ranges.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanSourceIp: str(),
    targetPrefixCidr: str(),
    scanProtocol: str(),
    isFlagged: bool(),
    flaggedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpRegistryCommand = defineObject({
  apiName: "IpRegistryCommand",
  displayName: "IP Registry Command",
  pluralDisplayName: "IP Registry Commands",
  description: "An XRPC command invocation record tracking the execution of registry write operations against the etzhayyim substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    invokedAt: ts(),
    isSuccessful: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsIpAddress = defineLink({
  apiName: "containsIpAddress",
  one: {
    object: objPrefixAllocation,
    metadata: {
      apiName: "containedIpRecords",
      displayName: "containedIpRecords",
      pluralDisplayName: "containedIpRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "containingPrefix",
      displayName: "containingPrefix",
      pluralDisplayName: "containingPrefix",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnedByAutonomousSystem = defineLink({
  apiName: "ownedByAutonomousSystem",
  one: {
    object: objPrefixAllocation,
    metadata: {
      apiName: "ownedPrefixAllocations",
      displayName: "ownedPrefixAllocations",
      pluralDisplayName: "ownedPrefixAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutonomousSystemNumber,
    metadata: {
      apiName: "owningAutonomousSystem",
      displayName: "owningAutonomousSystem",
      pluralDisplayName: "owningAutonomousSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPeersWithAutonomousSystem = defineLink({
  apiName: "peersWithAutonomousSystem",
  one: {
    object: objPeeringSession,
    metadata: {
      apiName: "peeringSessions",
      displayName: "peeringSessions",
      pluralDisplayName: "peeringSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutonomousSystemNumber,
    metadata: {
      apiName: "peerAutonomousSystem",
      displayName: "peerAutonomousSystem",
      pluralDisplayName: "peerAutonomousSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsScanRegistryEntry = defineLink({
  apiName: "targetsScanRegistryEntry",
  one: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "relatedScanEntries",
      displayName: "relatedScanEntries",
      pluralDisplayName: "relatedScanEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScanRegistryEntry,
    metadata: {
      apiName: "targetedIpAddress",
      displayName: "targetedIpAddress",
      pluralDisplayName: "targetedIpAddress",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvokedByCommand = defineLink({
  apiName: "invokedByCommand",
  one: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "relatedCommands",
      displayName: "relatedCommands",
      pluralDisplayName: "relatedCommands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpRegistryCommand,
    metadata: {
      apiName: "invokingIpAddress",
      displayName: "invokingIpAddress",
      pluralDisplayName: "invokingIpAddress",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ipRegistryAtonamiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ipRegistryAtonamiGovernedRecords",
      displayName: "ipRegistryAtonamiGovernedRecords",
      pluralDisplayName: "ipRegistryAtonamiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ipRegistryAtonamiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ipRegistryAtonamiDomainItems",
      displayName: "ipRegistryAtonamiDomainItems",
      pluralDisplayName: "ipRegistryAtonamiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAddressRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionWriteIpAddressRecord = defineCreateObjectAction({
  objectType: objIpAddressRecord,
  apiName: "write-ip-address-record",
  displayName: "Write IP Address Record",
  description: "Creates or updates an IP address record in the registry with geolocation and abuse scoring data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ipAddress: reqStr(),
    prefixLength: reqInt(),
    geographicLatitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAsnAuthority = defineCreateObjectAction({
  objectType: objAutonomousSystemNumber,
  apiName: "verify-asn-authority",
  displayName: "Verify ASN Authority",
  description: "Runs authority verification for an ASN against RIR delegated-stats and RDAP sources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    asnNumber: reqInt(),
    organizationName: reqStr(),
    countryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPropagatePrefixDelegation = defineCreateObjectAction({
  objectType: objPrefixAllocation,
  apiName: "propagate-prefix-delegation",
  displayName: "Propagate Prefix Delegation",
  description: "Propagates a prefix delegation chain from RIR through NIR to the end holder.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    prefixCidr: reqStr(),
    delegationDepth: reqInt(),
    holderOrganization: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagScanRegistryEntry = defineCreateObjectAction({
  objectType: objScanRegistryEntry,
  apiName: "flag-scan-registry-entry",
  displayName: "Flag Scan Registry Entry",
  description: "Flags a scan registry entry as abusive based on geoAbuse analysis thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanSourceIp: reqStr(),
    targetPrefixCidr: reqStr(),
    scanProtocol: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogXrpcCommandInvocation = defineCreateObjectAction({
  objectType: objIpRegistryCommand,
  apiName: "log-xrpc-command-invocation",
  displayName: "Log XRPC Command Invocation",
  description: "Records an XRPC command invocation with its execution mode and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    invokedAt: reqTs(),
    isSuccessful: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
