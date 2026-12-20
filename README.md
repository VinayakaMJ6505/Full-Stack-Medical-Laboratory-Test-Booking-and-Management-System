# Full-Stack Medical Test Booking and Management System

A full-stack web application built using the MERN stack that enables users to explore medical laboratory tests, enter patient details, calculate test prices dynamically, and book diagnostic tests online.

## Overview

The Medical Test Booking System simplifies the process of booking diagnostic laboratory tests through an online platform. It provides an interactive frontend for patients and a backend API for handling booking requests and storing information in MongoDB.

## Features

- **Online Test Booking:** Allows users to book medical laboratory tests through a web interface.
- **Patient Information Management:** Collects and manages patient details through structured forms.
- **Dynamic Price Calculation:** Automatically calculates the total price based on selected laboratory tests.
- **REST API Integration:** Uses backend APIs to handle booking operations and data exchange.
- **MongoDB Database:** Stores patient, test, and booking information.
- **Booking Confirmation:** Provides confirmation after successful booking submission.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| API | REST APIs |
| Development Tools | Git, GitHub, VS Code |

## System Architecture

The application follows a client-server architecture:

1. **Frontend:** React.js provides the user interface for selecting tests and entering patient information.
2. **Backend:** Node.js and Express.js handle API requests, booking operations, and business logic.
3. **Database:** MongoDB stores patient details, test information, and booking records.

## Project Structure

```text
project-root/
│
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   └── package.json
│
├── server/                 # Node.js backend
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── package.json
│
└── README.md
```

*Note: Update the folder structure if your actual project uses a different organization.*

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd server
npm install
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm start
```

### 4. Database Configuration

Configure your MongoDB connection string in the backend configuration.

If your project uses environment variables, create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Do not commit your actual database credentials or secret keys to GitHub.

## Application Workflow

1. User opens the medical test booking application.
2. User selects the required laboratory tests.
3. Patient information is entered through the booking form.
4. The application calculates the total test price dynamically.
5. Booking information is submitted to the backend through REST APIs.
6. Booking details are stored in MongoDB.
7. The application displays booking confirmation.

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing full-stack applications using the MERN stack.
- Building RESTful APIs with Node.js and Express.js.
- Integrating React.js with backend services.
- Performing database operations using MongoDB.
- Implementing dynamic form handling and price calculations.
- Understanding client-server communication and application architecture.

## Future Enhancements

- User authentication and authorization.
- Online payment gateway integration.
- Appointment scheduling and availability management.
- Booking history and status tracking.
- Admin dashboard for laboratory test management.
- Email and SMS booking notifications.

## Author

**Vinayaka M J**

- GitHub: [VinayakaMJ6505](https://github.com/VinayakaMJ6505)
- LinkedIn: [Vinayaka M J](https://www.linkedin.com/in/vinayaka-m-j/)

---

*Developed as a full-stack academic project to demonstrate practical web application development using the MERN stack.*
