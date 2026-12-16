<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ipaddress — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ipaddress-v1`
- **Display Name**: IP Address & ASN Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ipRegistryAtonamiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ipRegistryAtonamiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IpAddressRecord` (PK: `entityId`) — A single IP address entry in the registry with geolocation, abuse scoring, and RIR delegation metadata.
- `AutonomousSystemNumber` (PK: `entityId`) — An Autonomous System Number (ASN) registered with an RIR, with peering and routing authority metadata.
- `PrefixAllocation` (PK: `entityId`) — An IP prefix allocation delegated from an RIR through NIR or ISP to an end holder.
- `PeeringSession` (PK: `entityId`) — A BGP peering relationship between two autonomous systems with session state and policy metadata.
- `ScanRegistryEntry` (PK: `entityId`) — An entry in the scan registry tracking active network scanning activity against IP ranges.
- `IpRegistryCommand` (PK: `entityId`) — An XRPC command invocation record tracking the execution of registry write operations against the etzhayyim substrate.
