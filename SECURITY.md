# Security Notes

NexusFlow Gatekeeper is a reference implementation and should be treated as a
learning/demo project unless extended with a production security model.

## Supported Scope

Security review is welcome for:

- WebSocket authentication flow.
- Message validation and duplicate handling.
- Rate limiting behavior.
- Secret handling in local and Docker workflows.
- CORS configuration.

## Out Of Scope

The current project does not claim to provide:

- Enterprise identity or authorization.
- Durable message storage.
- Production monitoring or alerting.
- Key rotation.
- Multi-tenant isolation.

## Reporting

Please open a GitHub issue with reproduction details and avoid including real
secrets, credentials, or private environment values.
