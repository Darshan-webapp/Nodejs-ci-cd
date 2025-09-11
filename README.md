#  Node.js CI/CD Pipeline with GitHub Actions & Docker
## dockerhub image 
[docker pull darshan18/node-js-ci-cd:latest]
##  Project Overview
This project demonstrates how to set up a **CI/CD pipeline** using **GitHub Actions** and **Docker** for a simple Node.js web application.  
The pipeline automatically:
- Installs dependencies
- Runs unit tests
- Builds a Docker image
- Pushes the image to **Docker Hub**

This ensures faster, consistent, and automated deployments.

---

##  Table of Contents
- [Abstract](#-abstract)
- [Tools Used](#-tools-used)
- [Project Setup](#-project-setup)
- [CI/CD Workflow](#-cicd-workflow)
- [Docker Hub Deployment](#-docker-hub-deployment)
- [How to Run Locally](#-how-to-run-locally)
- [Conclusion](#-conclusion)

---

##  Abstract
A fully automated CI/CD pipeline was created for a **Node.js Express demo app**.  
Each code change pushed to GitHub triggers:
1. Automated testing  
2. Docker image build  
3. Push to **Docker Hub**  

---

##  Tools Used
- **Node.js (v18)** – Backend framework  
- **npm** – Dependency management  
- **Docker** – Containerization platform  
- **Docker Hub** – Image registry  
- **GitHub Actions** – CI/CD automation  
- **VS Code / Git** – Development environment  

---

##  Project Setup
1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
## install dependencies:
    npm install
## Run tests:
    npm test