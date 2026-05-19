#!/bin/bash
# Deploy Team Management App to Minikube
# Usage: ./k8s/deploy.sh

set -e

echo "=== Team Management - Kubernetes Deployment ==="
echo ""

# Check if minikube is running
if ! minikube status | grep -q "Running"; then
  echo "Starting Minikube..."
  minikube start --driver=docker
fi

# Enable ingress addon
echo "Enabling ingress addon..."
minikube addons enable ingress

# Set docker env to use minikube's Docker daemon
echo "Configuring Docker to use Minikube..."
eval $(minikube docker-env)

# Build Docker images
echo "Building backend image..."
docker build -t team-mgmt-backend:latest ./backend

echo "Building frontend image..."
docker build -t team-mgmt-frontend:latest ./frontend

# Apply Kubernetes manifests
echo "Deploying to Kubernetes..."
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/ingress.yaml

# Wait for pods to be ready
echo "Waiting for pods to be ready..."
kubectl wait --for=condition=ready pod -l app=mongodb -n team-management --timeout=60s
kubectl wait --for=condition=ready pod -l app=backend -n team-management --timeout=60s
kubectl wait --for=condition=ready pod -l app=frontend -n team-management --timeout=60s

echo ""
echo "=== Deployment Complete! ==="
echo ""
echo "To access the application:"
echo "  1. Add to /etc/hosts: $(minikube ip) team-mgmt.local"
echo "  2. Open http://team-mgmt.local in your browser"
echo ""
echo "Or use: minikube service frontend -n team-management --url"
echo ""
echo "Check status: kubectl get pods -n team-management"
