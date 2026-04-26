# Azure Container Deployment Requirements

## Recommended Azure Shape

Use a container-first deployment so the platform can later move between environments.

Recommended MVP:

- Azure Container Apps or Azure App Service for Containers
- Azure Container Registry
- Azure Database for PostgreSQL
- Azure Blob Storage for documents and attachments
- Azure Key Vault for API keys and Microsoft Graph secrets
- Microsoft Entra ID for login and Microsoft Graph consent
- Application Insights for logs and monitoring

## Container Runtime

Current app:

- Python 3.12
- Standard-library HTTP server
- Default internal app port: `8765`
- Cloud binding: set `HOST=0.0.0.0`
- Platform should provide `PORT`, or use `8765`

Start command:

```text
HOST=0.0.0.0 python app/server.py
```

Environment variables:

```text
HOST=0.0.0.0
PORT=8765
SAM_GOV_API_KEY=<optional>
```

For Azure Container Apps, expose target port `8765` unless the container is changed to read Azure's assigned port.

## Ports

Local development:

- `8766` currently used by the local launcher
- `3000` optional local test launcher

Container/Azure:

- Recommended container port: `8765`
- Public ingress: HTTPS on `443`
- Do not expose SQLite or internal services publicly

## Data Storage

Current MVP uses SQLite in `data/campaigns.db`.

For Azure production:

- Replace SQLite with Azure PostgreSQL
- Move `data/attachments` to Azure Blob Storage
- Keep local SQLite only for developer/demo mode

## Secrets Needed

Store in Azure Key Vault:

- `SAM_GOV_API_KEY`
- Microsoft Graph client ID
- Microsoft Graph tenant ID
- Microsoft Graph client secret or certificate
- EPO/WIPO credentials if patent skills are enabled

## Microsoft 365 / Exchange

Need an Entra app registration with Graph permissions:

- `User.Read`
- `Mail.ReadWrite` for creating drafts
- `Mail.Send` only when approval workflow is ready
- `Calendars.ReadWrite` later for meeting booking

Recommended first Exchange milestone:

1. User signs in.
2. App creates Outlook drafts.
3. Human reviews drafts.
4. Send approval remains explicit.

## Domain

Suggested hostnames:

- `bd.agenticscale.ai` for the top-level Business Development OS
- `campaigns.agenticscale.ai` for the campaign module if split later
- `demo.agenticscale.ai` for technical demonstrations

## Next Engineering Steps

1. Add `Dockerfile`.
2. Add production config layer.
3. Move database access behind a repository interface.
4. Add PostgreSQL support.
5. Add Blob Storage support.
6. Add Entra login.
7. Add Microsoft Graph draft creation.
8. Add background worker for weekly scans.
