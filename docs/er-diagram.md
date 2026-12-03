# Database ER Diagram

> Target design agreed in Phase 1. Implemented as a Prisma schema and migrations in Phase 3.

```mermaid
erDiagram
  User ||--o{ Membership : has
  Organization ||--o{ Membership : has
  Role ||--o{ Membership : "assigned via"
  Organization ||--o{ Role : defines
  Role ||--o{ RolePermission : grants
  Permission ||--o{ RolePermission : "granted by"
  Organization ||--o{ Invitation : issues
  User ||--o{ RefreshToken : owns
  Organization ||--o{ Project : owns
  User ||--o{ Project : "owns (owner)"
  Project ||--o{ Task : contains
  User |o--o{ Task : "assigned to"
  Task ||--o{ TaskComment : has
  Task ||--o{ TaskAttachment : has
  File ||--o{ TaskAttachment : "attached as"
  User ||--o{ Notification : receives
  Organization ||--o{ AuditLog : records
  User |o--o{ AuditLog : "acted (actor)"

  User {
    uuid id PK
    string email UK
    string passwordHash
    string firstName
    string lastName
    bool isSuperAdmin
    enum status
    datetime deletedAt
  }
  Organization {
    uuid id PK
    string name
    string slug UK
  }
  Membership {
    uuid id PK
    uuid userId FK
    uuid organizationId FK
    uuid roleId FK
  }
  Role {
    uuid id PK
    uuid organizationId FK
    string name
    bool isSystem
  }
  Permission {
    uuid id PK
    string key UK
  }
  RolePermission {
    uuid roleId PK
    uuid permissionId PK
  }
  Invitation {
    uuid id PK
    uuid organizationId FK
    string email
    string tokenHash UK
    datetime expiresAt
  }
  RefreshToken {
    uuid id PK
    uuid userId FK
    uuid familyId
    string tokenHash UK
    datetime expiresAt
    datetime revokedAt
  }
  Project {
    uuid id PK
    uuid organizationId FK
    string key
    string name
    enum status
    uuid ownerId FK
  }
  Task {
    uuid id PK
    uuid organizationId FK
    uuid projectId FK
    int number
    string title
    enum status
    enum priority
    uuid assigneeId FK
    float position
  }
  TaskComment {
    uuid id PK
    uuid taskId FK
    uuid authorId FK
  }
  File {
    uuid id PK
    string storageKey UK
    string mimeType
    int size
  }
  TaskAttachment {
    uuid taskId PK
    uuid fileId PK
  }
  Notification {
    uuid id PK
    uuid userId FK
    enum type
    datetime readAt
  }
  AuditLog {
    bigint id PK
    uuid organizationId FK
    uuid actorId FK
    string action
    string entityType
    string entityId
    json changes
  }
```
