# project-context Specification

## Purpose
TBD - created by archiving change create-persistent-project-context. Update Purpose after archive.
## Requirements
### Requirement: Root agent entrypoint
The repository SHALL provide a root `AGENTS.md` that defines the required context read order, non-negotiable project constraints, OpenSpec workflow expectations, and context maintenance contract.

#### Scenario: Agent starts work
- **WHEN** an agent begins planning, implementation, review, or debugging
- **THEN** the agent reads `AGENTS.md` and follows its context loading instructions

### Requirement: Sharded context index
The repository SHALL provide `docs/context/00-index.md` as the routing map for all context shards.

#### Scenario: Agent selects relevant context
- **WHEN** an agent has a task in a specific subsystem
- **THEN** `00-index.md` identifies the context shards the agent must read for that subsystem

### Requirement: Living context maintenance
Agents MUST update affected context shards when work changes product behavior, architecture, data model, UI system, deployment, security/compliance, testing strategy, or accepted decisions.

#### Scenario: Behavior changes
- **WHEN** a change modifies product behavior or an accepted decision
- **THEN** the matching context shard and `docs/context/13-decisions.md` are updated in the same change

### Requirement: New subsystem context
Agents MUST extend the context system when a new subsystem does not fit existing shards.

#### Scenario: New subsystem added
- **WHEN** a change introduces a new subsystem not covered by the existing context shards
- **THEN** the agent creates or extends a shard and links it from `docs/context/00-index.md`

### Requirement: Spec and context alignment
OpenSpec specs SHALL carry normative requirements, and context shards SHALL carry rationale and implementation memory.

#### Scenario: Requirement changes
- **WHEN** an implementation decision changes a requirement
- **THEN** the relevant OpenSpec spec and context shard are updated together

