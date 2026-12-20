# Entities: u1-walking-skeleton

U1 (`inception/units-generation/unit-of-work.md`) owns the Health component
from `inception/domain-design/components.md`, which owns no persisted entity.
The only data shape is the health response of contract C1
(`inception/contract-design/contract-summary.md`) and the shared error body.

```yaml
entities:
  - name: HealthStatus
    description: Response of the health check; not stored.
    attributes:
      - name: status
        type: string
        required: true
        allowed_values: [ok]
    constraints: []
    relationships: []
  - name: ErrorBody
    description: Body of every error response from the API (NFR2); not stored.
    attributes:
      - name: detail
        type: string
        required: true
        constraints: [one human-readable message, never a list or object]
    constraints: []
    relationships: []
```

Summary: two transient value shapes, no stored entities. Rooms and bookings
belong to U2.
