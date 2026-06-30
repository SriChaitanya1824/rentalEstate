# 🏠 Enterprise Rental Management Platform

A production-ready **full-stack Rental Management Platform** built with **Next.js, Node.js, Express.js, PostgreSQL, and AWS**. The platform enables users to browse rental properties, view detailed listings, and securely manage authentication and property data through a scalable cloud architecture.

The project follows a modular architecture where each component has a dedicated responsibility, making it scalable, secure, and easy to maintain.

---

## 📖 Overview

The application is designed to simulate a real-world rental management system used by property owners and tenants.

Users can:

- Browse available rental properties
- View detailed property information
- Search and filter listings
- Authenticate securely using AWS Cognito
- View property images stored in Amazon S3

Property managers can:

- Manage property listings
- Upload property images
- Update rental information
- Maintain property records securely

The application is deployed on AWS and integrates multiple cloud services to provide a production-ready architecture.

---

# ✨ Features

- Secure User Authentication using AWS Cognito
- JWT-based Authorization
- Property Listing Management
- Property Search & Filtering
- Property Details Page
- Image Upload using Amazon S3
- PostgreSQL Database hosted on Amazon RDS
- RESTful API Architecture
- Responsive User Interface
- Cloud Deployment on AWS EC2
- Scalable Cloud-Native Design

---

# 🛠 Tech Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- ShadCN UI

## Backend

- Node.js
- Express.js

## Database

- PostgreSQL
- Amazon RDS

## Authentication

- AWS Cognito
- JWT

## Cloud Services

- Amazon EC2
- Amazon S3
- Amazon RDS
- AWS Cognito

---

# 🏗 System Architecture

```
                          Users
                             │
                             ▼
                 Next.js Frontend (EC2)
                             │
                  HTTPS REST API Requests
                             │
                             ▼
                  Node.js + Express API
                             │
      ┌───────────────┬───────────────┬───────────────┐
      │               │               │
      ▼               ▼               ▼
 AWS Cognito     Amazon RDS       Amazon S3
 Authentication   PostgreSQL     Property Images
```

---

## Architecture Explanation

### Frontend

The frontend is developed using **Next.js** and **React**, providing a fast, responsive, and user-friendly interface.

Responsibilities include:

- Rendering property listings
- User authentication
- Property search
- API communication
- Responsive UI

---

### Backend

The backend is built using **Node.js** and **Express.js**.

It serves as the central layer responsible for:

- Business logic
- Authentication validation
- Database operations
- Property management
- Image upload handling
- API endpoints

The backend communicates with AWS services and PostgreSQL while exposing REST APIs to the frontend.

---

### Authentication

Authentication is handled by **AWS Cognito**, eliminating the need to manage passwords manually.

Authentication Flow:

```
User Login
     │
     ▼
AWS Cognito
     │
     ▼
JWT Token Generated
     │
     ▼
Frontend Stores Token
     │
     ▼
Backend Validates Token
```

Benefits:

- Secure Authentication
- Password Encryption
- Token-Based Authorization
- User Pool Management

---

### Database

The application uses **PostgreSQL** hosted on **Amazon RDS**.

Database stores:

- Users
- Properties
- Rental Information
- Property Details

Advantages:

- Managed database service
- Automated backups
- High availability
- Easy scalability

---

### Image Storage

Property images are stored in **Amazon S3**.

Instead of storing images directly inside the database, only image URLs are saved.

Image Upload Flow:

```
User Uploads Image
        │
        ▼
Amazon S3 Bucket
        │
        ▼
Image URL Generated
        │
        ▼
Stored in PostgreSQL
```

Benefits:

- Faster performance
- Reduced database size
- Highly durable storage
- Cost-efficient

---

### Deployment

The application is deployed on **AWS EC2**.

Deployment responsibilities include:

- Hosting frontend
- Running backend server
- Environment configuration
- Application scaling

---

# 🔄 Request Flow

```
User Opens Website
        │
        ▼
Next.js Frontend
        │
        ▼
REST API Request
        │
        ▼
Express Backend
        │
        ├────────► Validate JWT (AWS Cognito)
        │
        ├────────► Query PostgreSQL (Amazon RDS)
        │
        └────────► Upload/Retrieve Images (Amazon S3)
                        │
                        ▼
                  Send Response
                        │
                        ▼
              Render Data on Frontend
```

---

# 📂 Project Structure

```
Rental-Management-System/

├── client/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── public/
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── models/
│   ├── config/
│   └── index.js
│
├── screenshots/
├── README.md
└── package.json
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/your-repository.git
```

## Navigate to Project

```bash
cd your-repository
```

## Install Dependencies

### Frontend

```bash
cd client
npm install
```

### Backend

```bash
cd server
npm install
```

---

# ⚙ Environment Variables

Create a `.env` file and configure the following variables:

```env
DATABASE_URL=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
AWS_BUCKET_NAME=
COGNITO_USER_POOL_ID=
COGNITO_CLIENT_ID=
JWT_SECRET=
PORT=
```

---

# ☁ AWS Services Used

| Service | Purpose |
|----------|----------|
| Amazon EC2 | Application Hosting |
| Amazon RDS | PostgreSQL Database |
| Amazon S3 | Image Storage |
| AWS Cognito | Authentication |

---

# 📸 Screenshots

Add screenshots of your application here.

Example:

```
screenshots/

home.png

property-details.png

dashboard.png
```

```markdown
![Home](screenshots/home.png)

![Property Details](screenshots/property-details.png)

![Dashboard](screenshots/dashboard.png)
```

---

# 📈 Scalability

The application follows a modular architecture where every component has an independent responsibility.

- Frontend handles presentation.
- Backend manages business logic.
- AWS Cognito handles authentication.
- Amazon RDS stores relational data.
- Amazon S3 stores media files.
- AWS EC2 hosts the application.

This separation of concerns improves maintainability, scalability, and overall system reliability.

---

# 🎯 Future Improvements

- Online Rent Payments
- Email Notifications
- Property Recommendation System
- Maps Integration
- Advanced Property Filters
- Real-Time Chat
- Admin Analytics Dashboard
- CI/CD Pipeline
- Docker & Kubernetes Deployment
- Infrastructure as Code using Terraform

---

# 📚 What I Learned

Through this project, I gained hands-on experience with:

- Building scalable full-stack web applications
- Designing RESTful APIs
- Implementing secure authentication with AWS Cognito
- Managing relational databases using PostgreSQL and Amazon RDS
- Storing and serving media files with Amazon S3
- Deploying applications on AWS EC2
- Structuring production-ready project architecture
- Applying cloud-native development practices

---

# 👨‍💻 Author

**Sri Chaitanya Ganugula**

If you found this project interesting, feel free to ⭐ the repository.
