# Module 4: Kubernetes Operator

## Goal
Sync secrets from Infisical into native Kubernetes Secrets automatically. When a secret changes in Infisical, the Operator updates the K8s Secret (and can optionally restart deployments).

## Install the Operator

```bash
helm repo add infisical-helm-charts https://dl.cloudsmith.io/public/infisical/helm-charts/helm/charts/
helm repo update

helm install infisical-operator infisical-helm-charts/secrets-operator \
  --namespace infisical-operator-system \
  --create-namespace
```

## Example InfisicalSecret CRD

See `infisical-secret-example.yaml`.

## Buyer Talking Points

- Treat secrets as code (declarative CRDs).
- No more manual `kubectl create secret` or External Secrets Operator complexity for Infisical.
- Supports push from cluster → Infisical and dynamic secrets.
- Works with Infisical Cloud or self-hosted.

Docs:
- https://infisical.com/docs/integrations/platforms/kubernetes
- https://infisical.com/docs/self-hosting/helm-charts/secrets-operator
