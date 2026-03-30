# 🚀 Kubernetes Deployment Project (DevOps Project 3)

## 📌 Overview

This project demonstrates deploying a containerized application on Kubernetes using Minikube on an AWS EC2 Ubuntu instance.

The goal is to understand core Kubernetes concepts such as Deployments, Services, Pod networking, and debugging real-world issues.

---

## 🧱 Architecture

Docker Image → Kubernetes Deployment → Pods → Service (NodePort) → Access Application

---

## ⚙️ Tech Stack

* AWS EC2 (Ubuntu 22.04)
* Docker
* Kubernetes (Minikube)
* kubectl
* NGINX (container)

---

## 🚀 Setup Instructions

### 1. Launch EC2 Instance

* Instance Type: t2.large
* OS: Ubuntu 22.04
* Open Ports: 22, 30007

---

### 2. Install Docker

```bash
sudo apt update -y
sudo apt install docker.io -y
sudo systemctl start docker
sudo systemctl enable docker
```

---

### 3. Install kubectl

```bash
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
```

---

### 4. Install Minikube

```bash
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube
```

---

### 5. Start Cluster

```bash
minikube start --driver=docker
kubectl get nodes
```

---

## 📦 Kubernetes Configuration

### Deployment

* 2 replicas for high availability
* Runs NGINX container

### Service

* Type: NodePort
* External Port: 30007
* Internal mapping fixed to container port 80

---

## 🚀 Deploy Application

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

---

## 🔍 Verification

```bash
kubectl get pods
kubectl get svc
kubectl get endpoints
```

---

## 🌐 Access Application

### Option 1 (Recommended)

```bash
kubectl port-forward service/ci-cd-service 3000:3000 --address 0.0.0.0
```

Open:
http://<EC2_PUBLIC_IP>:3000

---

## 🐞 Issues Faced & Solutions

### ❌ Issue 1: NodePort Not Accessible from Browser

**Cause:** Minikube running inside Docker on EC2 isolates network
**Solution:** Used port-forward instead of NodePort

---

### ❌ Issue 2: Connection Refused from Service

```bash
wget: can't connect to remote host
```

**Cause:** Application inside container not responding

---

### ❌ Issue 3: Port Mismatch

* Service targetPort: 3000
* Container (NGINX): 80

**Solution:**

```yaml
targetPort: 80
```

---

### ❌ Issue 4: Debugging Difficulty (No curl/netstat)

**Cause:** Minimal container image
**Solution:** Used BusyBox test pod for debugging

---

## 🧠 Key Learnings

* Kubernetes Service must match container port
* NodePort may not work on cloud VMs with Minikube
* Debugging requires multi-layer checks:

  * Pod
  * Service
  * Network
* Use `kubectl exec`, `logs`, and test pods for troubleshooting

---

## 💬 Interview Explanation

"I deployed a containerized application on Kubernetes using Deployment and Service resources. I debugged real-world issues such as service connectivity failure due to port mismatch and resolved them using Kubernetes debugging tools."

---

## 🔥 Future Improvements

* Use real application instead of NGINX
* Implement Ingress Controller
* Add CI/CD pipeline for auto deployment
* Deploy on AWS EKS

---

## 👨‍💻 Author

Ajay Nikam

---

