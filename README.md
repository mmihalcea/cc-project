# Traveler - Cloud Native Microservices Application

A cloud-native travel booking application built with microservices architecture, designed to run on Kubernetes.

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Kubernetes Cluster                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐          │
│  │ traveler-ui  │───▶│   business   │───▶│  traveler-db │          │
│  │   (Angular)  │    │   (Spring)   │    │   (Spring)   │          │
│  │   :30100     │    │    :30082    │    │    :30081    │          │
│  └──────────────┘    └──────┬───────┘    └──────┬───────┘          │
│                             │                    │                  │
│                             ▼                    ▼                  │
│                      ┌──────────────┐    ┌──────────────┐          │
│                      │traveler-auth │    │  PostgreSQL  │          │
│                      │   (Spring)   │───▶│   (PostGIS)  │          │
│                      │    :30080    │    │    :5432     │          │
│                      └──────────────┘    └──────────────┘          │
│                                                 ▲                   │
│  ┌──────────────┐    ┌──────────────┐          │                   │
│  │  Portainer   │    │   Adminer    │──────────┘                   │
│  │    :30900    │    │    :30090    │                              │
│  └──────────────┘    └──────────────┘                              │
│                                                                     │
│  ┌──────────────┐    ┌──────────────┐                              │
│  │  Prometheus  │◀───│   Grafana    │                              │
│  │    :30909    │    │    :30300    │                              │
│  └──────────────┘    └──────────────┘                              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## Microservices

| Service | Technology | Port | NodePort | Description |
|---------|------------|------|----------|-------------|
| traveler-auth | Spring Boot + JWT | 8080 | 30080 | Authentication & authorization |
| traveler-db | Spring Boot + JPA | 8081 | 30081 | Database access layer |
| traveler-business | Spring Boot + Feign | 8082 | 30082 | Business logic |
| traveler-ui | Angular + Ionic + Nginx | 80 | 30100 | Frontend UI |
| postgres | PostGIS 15 | 5432 | - | Database (internal) |
| adminer | Adminer | 8080 | 30090 | Database management GUI |
| portainer | Portainer CE | 9000 | 30900 | Cluster management GUI |
| prometheus | Prometheus | 9090 | 30909 | Metrics collection |
| grafana | Grafana | 3000 | 30300 | Metrics visualization |

## Prerequisites

- Docker Desktop or Docker Engine
- Kubernetes cluster (Minikube, Kind, or Docker Desktop Kubernetes)
- kubectl CLI
- Helm 3.x

## Quick Start

### 1. Start Kubernetes Cluster

**Using Minikube:**
```bash
minikube start --memory=4096 --cpus=2
```

**Using Kind:**
```bash
kind create cluster --name traveler
```

**Using Docker Desktop:**
Enable Kubernetes in Docker Desktop settings.

### 2. Build Docker Images

Build all microservice images locally:

```bash
# Build Auth service
docker build -t traveler-auth:latest ./traveler-auth.rest-api

# Build DB service
docker build -t traveler-db:latest ./traveler-db.rest-api

# Build Business service
docker build -t traveler-business:latest ./traveler-business.rest-api

# Build UI
docker build -t traveler-ui:latest ./traveler.ui
```

**For Minikube**, load images into the cluster:
```bash
minikube image load traveler-auth:latest
minikube image load traveler-db:latest
minikube image load traveler-business:latest
minikube image load traveler-ui:latest
```

**For Kind**, load images into the cluster:
```bash
kind load docker-image traveler-auth:latest --name traveler
kind load docker-image traveler-db:latest --name traveler
kind load docker-image traveler-business:latest --name traveler
kind load docker-image traveler-ui:latest --name traveler
```

### 3. Install with Helm

```bash
# Install the application
helm install traveler ./helm/traveler

# Check deployment status
kubectl get pods -n traveler

# Wait for all pods to be ready
kubectl wait --for=condition=ready pod --all -n traveler --timeout=300s
```

### 4. Access the Application

**Using Minikube:**
```bash
minikube service list -n traveler
```

**Using NodePort (all clusters):**
- **Frontend UI**: http://localhost:30100
- **Auth API**: http://localhost:30080
- **Business API**: http://localhost:30082
- **DB API**: http://localhost:30081
- **Adminer**: http://localhost:30090
- **Portainer**: http://localhost:30900
- **Prometheus**: http://localhost:30909
- **Grafana**: http://localhost:30300

## Helm Commands

### Install
```bash
helm install traveler ./helm/traveler
```

### Upgrade
```bash
helm upgrade traveler ./helm/traveler
```

### Uninstall
```bash
helm uninstall traveler
```

### Install with custom values
```bash
helm install traveler ./helm/traveler -f custom-values.yaml
```

### Dry-run (test without installing)
```bash
helm install traveler ./helm/traveler --dry-run --debug
```

## Configuration

All configuration is centralized in `helm/traveler/values.yaml`. Key parameters:

| Parameter | Description | Default |
|-----------|-------------|---------|
| `namespace` | Kubernetes namespace | `traveler` |
| `postgres.password` | Database password | `postgres` |
| `auth.replicas` | Auth service replicas | `1` |
| `business.replicas` | Business service replicas | `1` |
| `monitoring.enabled` | Enable Prometheus/Grafana | `true` |
| `monitoring.grafana.adminPassword` | Grafana admin password | `admin` |

## Accessing Services

### Adminer (Database Management)
1. Open http://localhost:30090
2. Connection details:
   - **System**: PostgreSQL
   - **Server**: postgres
   - **Username**: postgres
   - **Password**: postgres
   - **Database**: traveler

### Portainer (Cluster Management)
1. Open http://localhost:30900
2. Create admin account on first access
3. Select "Kubernetes" environment

### Grafana (Monitoring Dashboard)
1. Open http://localhost:30300
2. Login: admin / admin
3. Navigate to Dashboards → "Traveler Application Dashboard"

## Development with Docker Compose

For local development without Kubernetes:

```bash
docker-compose up -d
```

Access points:
- Frontend: http://localhost:8100
- Auth API: http://localhost:8080
- Business API: http://localhost:8082
- DB API: http://localhost:8081
- Adminer: http://localhost:8090
- Portainer: http://localhost:9000

## Project Structure

```
cc-project/
├── docker-compose.yml              # Local development
├── helm/
│   └── traveler/
│       ├── Chart.yaml              # Helm chart metadata
│       ├── values.yaml             # Configuration values
│       └── templates/              # Kubernetes manifests
│           ├── namespace.yaml
│           ├── postgres-*.yaml     # Database resources
│           ├── auth-*.yaml         # Auth service resources
│           ├── db-*.yaml           # DB service resources
│           ├── business-*.yaml     # Business service resources
│           ├── ui-*.yaml           # UI resources
│           ├── adminer-*.yaml      # Adminer resources
│           ├── portainer-*.yaml    # Portainer resources
│           ├── prometheus-*.yaml   # Prometheus resources
│           └── grafana-*.yaml      # Grafana resources
├── traveler-auth.rest-api/         # Auth microservice (Spring Boot)
├── traveler-business.rest-api/     # Business microservice (Spring Boot)
├── traveler-db.rest-api/           # DB microservice (Spring Boot)
└── traveler.ui/                    # Frontend (Angular/Ionic)
```

## Troubleshooting

### Check pod status
```bash
kubectl get pods -n traveler
kubectl describe pod <pod-name> -n traveler
```

### View logs
```bash
kubectl logs -f <pod-name> -n traveler
```

### Check services
```bash
kubectl get svc -n traveler
```

### Port forwarding (alternative access)
```bash
kubectl port-forward svc/traveler-ui 8100:80 -n traveler
kubectl port-forward svc/grafana 3000:3000 -n traveler
```

### Reset everything
```bash
helm uninstall traveler
kubectl delete namespace traveler
```

## Authors

- Eduard Neagu
- Marius Mihalcea

## License

This project is for educational purposes as part of the Cloud Computing course.
