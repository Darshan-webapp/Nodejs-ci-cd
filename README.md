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
<img width="1919" height="976" alt="Image" src="https://github.com/user-attachments/assets/65a43ae1-0039-4297-8cf1-d406f9fa7e1b" />
<img width="1075" height="215" alt="Image" src="https://github.com/user-attachments/assets/2e3a3761-1103-4fb7-a634-e2ca739d671b" />
<img width="1270" height="604" alt="Image" src="https://github.com/user-attachments/assets/4df0c320-9cfe-4d1d-b795-ad45100cf18c" />
<img width="874" height="174" alt="Image" src="https://github.com/user-attachments/assets/81bcd967-b0cc-441c-a5b6-9762c1c92f4b" />
<img width="1218" height="862" alt="Image" src="https://github.com/user-attachments/assets/2c388214-d49a-4502-99ea-de44780203a8" />
<img width="1031" height="668" alt="Image" src="https://github.com/user-attachments/assets/713d0913-cc14-4f6f-b3e1-6c714a597fbf" />
<img width="1860" height="1002" alt="Image" src="https://github.com/user-attachments/assets/b3e586b1-ab2b-4f27-b05f-0e66f54a0e86" />
<img width="862" height="509" alt="Image" src="https://github.com/user-attachments/assets/7bc6d6b5-69d8-434d-a721-018f19dfef52" />
<img width="784" height="213" alt="Image" src="https://github.com/user-attachments/assets/157d3c30-a6d1-4047-880e-67cd0ad090ec" />
<img width="1886" height="872" alt="Image" src="https://github.com/user-attachments/assets/8473ceea-2c14-4d20-a69f-1ff992d78f1a" />
<img width="1395" height="907" alt="Image" src="https://github.com/user-attachments/assets/dae58bd0-d5da-4518-9c1d-71457022ec63" />
<img width="1876" height="1003" alt="Image" src="https://github.com/user-attachments/assets/9c2c72cb-1ae6-4d36-8ad7-6bb137c323a4" />
<img width="1873" height="1014" alt="Image" src="https://github.com/user-attachments/assets/aaf7b019-884a-4e43-a6d4-14a0ea242934" />
<img width="1580" height="805" alt="Image" src="https://github.com/user-attachments/assets/0b4cbc18-8d5b-4dd0-85f2-572802236061" />
<img width="1364" height="204" alt="Image" src="https://github.com/user-attachments/assets/77e21948-2e74-402c-bbdc-7905f1f0003b" />
<img width="1293" height="202" alt="Image" src="https://github.com/user-attachments/assets/3965d53b-4b93-4b78-9a26-527f556f8377" />
