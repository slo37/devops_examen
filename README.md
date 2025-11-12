# Mini-Projet DevOps

Ce projet implémente une application web conteneurisée déployée sur Kubernetes avec monitoring et GitOps.

## Architecture

- **Application**: Node.js Express avec architecture MVC
- **Conteneurisation**: Docker
- **Orchestration**: Kubernetes (local avec Minikube/Kind)
- **CI/CD**: Jenkins
- **GitOps**: ArgoCD
- **Monitoring**: Prometheus & Grafana

## Prérequis

- Docker
- Kubernetes (Minikube ou Kind)
- kubectl
- Helm
- Jenkins (pour CI)
- ArgoCD CLI (optionnel)

## Déploiement Local

### 1. Application avec Docker Compose

```bash
docker-compose up --build
```

Accéder à http://localhost:3000

### 2. Déploiement Kubernetes

```bash
# Créer cluster Minikube
minikube start

# Appliquer les manifests
kubectl apply -f k8s/

# Vérifier
kubectl get pods
kubectl get svc
```

### 3. Avec Helm

```bash
helm install devops-app ./helm/devops-app
```

### 4. ArgoCD

Suivre les instructions dans `argocd/README.md`

### 5. Monitoring

Suivre les instructions dans `monitoring/README.md`

## CI/CD avec Jenkins

1. Configurer Jenkins avec credentials Docker Hub
2. Créer un job pipeline avec le Jenkinsfile
3. Pousser les changements pour déclencher le build

## Structure du Projet

```
.
├── app.js                    # Point d'entrée de l'application
├── controllers/              # Contrôleurs MVC
├── routes/                   # Routes Express
├── views/                    # Vues EJS
├── public/                   # Fichiers statiques
├── Dockerfile                # Conteneurisation
├── docker-compose.yml        # Orchestration locale
├── Jenkinsfile               # Pipeline CI
├── k8s/                      # Manifests Kubernetes
├── helm/                     # Charts Helm
├── argocd/                   # Configuration ArgoCD
├── monitoring/               # Setup Prometheus/Grafana
└── README.md                 # Cette documentation
```

## Livrables

- ✅ Code source de l'application
- ✅ Dockerfiles et docker-compose
- ✅ Jenkinsfile pour CI
- ✅ Manifests Kubernetes
- ✅ Helm Charts
- ✅ ArgoCD
- ✅ Documentation

## Bonus (Optionnel)

Déploiement sur AKS/EKS : Adapter les manifests pour cloud et utiliser des services managés.
