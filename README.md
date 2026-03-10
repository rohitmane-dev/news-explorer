# News Explorer 📰

A production-ready full-stack web application for browsing and searching the latest news headlines using the [GNews API](https://gnews.io/). Built with React, Node.js, Docker, and Helm.

## Architecture

```
Browser 
   | 
   | (HTTP Port 80)
   v
[ Frontend Container ] (Nginx + React SPA)
   | 
   | (Internal Proxy /api/* -> localhost:5000)
   v
[ Backend Container ] (Node.js Proxy)
   | 
   | (External API Call with GNEWS_API_KEY)
   v
GNews API
```

### Key Security Features
- **API Key Protection**: The GNews API key is stored as a Kubernetes Secret and injected into the backend container. It is NEVER exposed to the client-side/browser.
- **Backend Proxy**: The frontend only communicates with the internal backend proxy server.
- **Micro-Services Architecture**: Frontend and backend are containerized separately for scalability and modularity.

---

## Project Structure

- `frontend/`: React application built with Vite and Axios.
- `backend/`: Node.js Express server that proxies requests to GNews.
- `helm/`: Kubernetes Helm chart for deploying the application.
- `docker-compose.yaml`: Ready-to-go local development setup.

---

## Prerequisites

1. **GNews API Key**: Sign up at [GNews.io](https://gnews.io/) to get your free API key.
2. **Docker**: For building images.
3. **Kubernetes Cluster**: (e.g., Minikube, Kind, or a managed service like EKS/GKE).
4. **Helm**: For Kubernetes deployment.

---

## Getting Started (Local Development)

### 1. Environment Configuration
Create a `.env` file in the `backend/` directory:
```bash
GNEWS_API_KEY=YOUR_GNEWS_API_KEY
```

### 2. Run with Docker Compose
From the root directory, run:
```bash
docker-compose up --build
```
Access the application at [http://localhost:3000](http://localhost:3000).

---

## Container Build & Push (Multi-Architecture)

Build and push the images for both `amd64` and `arm64` using Docker Buildx:

### Backend
```bash
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t <your-dockerhub-username>/news-explorer-backend:latest \
  --push ./backend
```

### Frontend
```bash
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t <your-dockerhub-username>/news-explorer-frontend:latest \
  --push ./frontend
```

---

## Kubernetes Deployment (Helm)

### 1. Create the Kubernetes Secret
Create a secret to store your GNews API key securely:
```bash
kubectl create secret generic gnews-secret \
  --from-literal=GNEWS_API_KEY=YOUR_GNEWS_API_KEY
```

### 2. Update Helm Values
Edit `helm/news-explorer/values.yaml` and update the `image.repository` fields with your pushed image names.

### 3. Install the Chart
```bash
helm install news-explorer ./helm/news-explorer
```

### 4. Access the Application
The service is type `ClusterIP`. Use kubectl port-forward to access it locally:
```bash
kubectl port-forward svc/news-explorer 8080:80
```
Open your browser and visit [http://localhost:8080](http://localhost:8080).

---

## Frontend UI Features
- **Modern Design**: Premium dark theme with glassmorphism and smooth animations.
- **Top Headlines**: Loads the latest global headlines on startup.
- **Global Search**: Search for any topic via the search bar.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **States**: Includes loading spinners and error handling with retry capabilities.

---

## Code Quality
- **React**: Functional components with Hooks.
- **Nginx**: Configured for Single Page Application (SPA) routing.
- **Express**: Clean route handling and error management.
- **Docker**: Optimized multi-stage builds.
- **Helm**: Parameterized templates for flexible deployments.
