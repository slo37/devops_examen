# Monitoring avec Prometheus et Grafana

## Installation avec Helm

1. Ajouter le repo Helm :
   ```
   helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
   helm repo add grafana https://grafana.github.io/helm-charts
   helm repo update
   ```

2. Installer Prometheus :
   ```
   kubectl create namespace monitoring
   helm install prometheus prometheus-community/prometheus --namespace monitoring
   ```

3. Installer Grafana :
   ```
   helm install grafana grafana/grafana --namespace monitoring \
     --set adminPassword='admin'
   ```

4. Port forward Prometheus :
   ```
   kubectl port-forward -n monitoring svc/prometheus-server 9090:80
   ```

5. Port forward Grafana :
   ```
   kubectl port-forward -n monitoring svc/grafana 3000:80
   ```
   Login: admin/admin

## Configuration

Ajouter des métriques personnalisées à l'application si nécessaire.

Pour l'application Node.js, installer le package `prom-client` et exposer des métriques sur /metrics.
