# Installation d'ArgoCD pour GitOps

## Prérequis
- Cluster Kubernetes (Minikube, Kind, etc.)
- kubectl configuré

## Installation

1. Créer le namespace argocd :
   ```
   kubectl create namespace argocd
   ```

2. Installer ArgoCD :
   ```
   kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
   ```

3. Vérifier l'installation :
   ```
   kubectl get pods -n argocd
   ```

4. Changer le mot de passe admin :
   ```
   kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d
   ```

5. Port forward pour accéder à l'UI :
   ```
   kubectl port-forward svc/argocd-server -n argocd 8080:443
   ```
   Accéder à https://localhost:8080

## Configuration GitOps

1. Créer une application ArgoCD pointant vers ce repo :
   ```
   argocd app create devops-app \
     --repo https://github.com/your-repo/devops-mini-projet.git \
     --path helm/devops-app \
     --dest-server https://kubernetes.default.svc \
     --dest-namespace default
   ```

2. Synchroniser l'application :
   ```
   argocd app sync devops-app
   ```
