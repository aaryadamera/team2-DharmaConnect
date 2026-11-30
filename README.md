
# 🌱 DharmaConnect AI
### Empowering Rural Entrepreneurs Through AI-Driven Business Intelligence

DharmaConnect AI is an intelligent business support platform designed to empower Dharmalife Entrepreneurs (DLEs), particularly rural women entrepreneurs, by helping them make better business decisions, improve customer communication, manage daily operations, and track business growth.

The platform brings product recommendations, sales and earnings management, multilingual AI assistance, entrepreneur training, and business analytics together in one centralised application.

Our goal is to bridge the gap between rural entrepreneurship and digital technology through an accessible, data-driven, and AI-powered solution.

---

## 🚩 Problem Statement

Rural entrepreneurs often face challenges that affect their ability to grow and manage their businesses.

1. **Lack of Regional Product Insights:** Entrepreneurs may not know which products are in demand in their particular villages or regions.
2. **Language Barriers:** Communicating product benefits and sales pitches to customers can be difficult when entrepreneurs and customers speak different languages.
3. **Scattered Business Management:** Tracking daily sales, earnings, activities, incentives, and training progress without a unified platform is challenging.
4. **Limited Management Visibility:** Management teams lack centralised regional insights to monitor entrepreneur performance and understand product demand.

DharmaConnect AI addresses these challenges through a unified digital platform.

---

## 💡 Our Solution

DharmaConnect AI provides two dedicated modules:

### 1. DLE Module – Entrepreneur Platform

A dedicated workspace that helps entrepreneurs manage their daily business operations.

**Features:**

- **Personalised Dashboard:** View sales, earnings, products sold, completed surveys, and pending activities.
- **Product Recommendations:** Explore products with demand indicators and product information to support regional product selection.
- **Sales & Earnings Management:** Record product sales, calculate earnings, and view transaction history.
- **Activity Management:** Add, track, and complete daily business activities.
- **Training & Learning:** Access business training courses and monitor learning progress.
- **Multilingual AI Assistant:** Generate customer-friendly product sales pitches in different languages and communication styles.

### 2. Admin Module – Management Platform

A centralised workspace that helps administrators monitor entrepreneurs and manage business operations.

**Features:**

- **Admin Dashboard:** View overall entrepreneur statistics, sales, available products, and survey information.
- **Entrepreneur Management:** Search, filter, and monitor entrepreneur information across regions.
- **Product Management:** Add, edit, delete, and manage products in the catalogue.
- **Business Analytics:** Visualise sales trends, regional performance, product category distribution, and training progress.

---

## ✨ Key Highlights

- Separate role-based experiences for entrepreneurs and administrators.
- Regional product recommendation workflow.
- Multilingual sales communication support.
- Centralised sales and earnings management.
- Entrepreneur activity and training tracking.
- Product catalogue management.
- Regional and business performance analytics.
- Modular architecture designed for backend integration.

---

## 🏗️ System Architecture

DharmaConnect AI follows a three-layer application architecture with a dedicated database.

```mermaid
flowchart TD
    A[Users] --> B[React Frontend]

    B --> C[DLE Module]
    B --> D[Admin Module]

    C --> E[Java Spring Boot Backend]
    D --> E

    E --> F[Authentication and Business Logic]
    E --> G[Python FastAPI AI Service]
    E --> H[(PostgreSQL Database)]

    G --> I[AI Recommendations]
    G --> J[Multilingual Sales Pitches]

    I --> E
    J --> E

    E --> B
    B --> K[User Interface and Results]
```

### Architecture Explanation

**1. React Frontend**

The frontend provides the user interface for both DLEs and administrators.

Users interact with dashboards, forms, product information, activities, training modules, and analytics.

**2. Java Spring Boot Backend**

The Java backend acts as the central application layer.

Its responsibilities include:

- User authentication and role-based authorisation.
- Processing frontend API requests.
- Managing entrepreneur and product information.
- Handling sales and earnings calculations.
- Managing activities and training records.
- Communicating with the AI service.
- Reading and writing application data.

**3. Python FastAPI AI Service**

The Python service is responsible for AI-related functionalities.

Its intended responsibilities include:

- Regional product recommendation processing.
- Multilingual sales pitch generation.
- Product-related communication assistance.
- AI-powered business support.

**4. PostgreSQL Database**

PostgreSQL is used as the planned persistent data storage layer.

It stores application information such as:

- User and entrepreneur records.
- Product catalogue.
- Sales transactions.
- Earnings information.
- Activities and training progress.
- Survey and business information.

**Data Flow:** React communicates with the Java backend. Java handles business logic and database operations and communicates with Python FastAPI for AI-related requests. Responses are returned to the frontend through the Java backend.

---

## 🔄 Application Workflow

### Step 1: User Login

The user opens the application and enters their login credentials.

The application supports two roles:

- **DLE:** Dharmalife Entrepreneur.
- **Admin:** Management Team.

The user is directed to the appropriate dashboard based on their role.

### Step 2: DLE Workflow

```mermaid
flowchart TD
    A[DLE Login] --> B[DLE Dashboard]

    B --> C[Product Recommendations]
    B --> D[Sales and Earnings]
    B --> E[My Activities]
    B --> F[Training]
    B --> G[AI Assistant]

    C --> H[Explore Products]
    H --> G

    D --> I[Record Sales]
    E --> J[Track Tasks]
    F --> K[Complete Courses]
    G --> L[Generate Sales Pitch]
```

The entrepreneur can explore recommended products, record sales, track earnings, complete business activities, access training, and generate multilingual sales pitches.

### Step 3: Admin Workflow

```mermaid
flowchart TD
    A[Admin Login] --> B[Admin Dashboard]

    B --> C[Entrepreneur Management]
    B --> D[Product Management]
    B --> E[Admin Analytics]

    C --> F[Search and Monitor Entrepreneurs]
    D --> G[Add, Edit and Delete Products]
    E --> H[View Sales and Regional Insights]
    E --> I[Monitor Training Progress]
```

Administrators can monitor entrepreneurs, maintain the product catalogue, and analyse business performance across different regions.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Interactive user interface |
| Development Tool | Vite | Frontend development and build |
| Programming Language | JavaScript ES6+ | Frontend logic |
| Structure | HTML5 | Page structure |
| Styling | CSS3 | Layout and responsive styling |
| Icons | Lucide React | Interface icons |
| Charts | Recharts | Business analytics |
| UI Animations | Framer Motion | Motion and transitions |
| API Communication | Fetch API | HTTP requests |
| Backend | Java Spring Boot | Business logic and REST APIs |
| AI Service | Python FastAPI | AI-powered functionality |
| Database | PostgreSQL | Persistent data storage |
| Version Control | Git and GitHub | Source code management |

---

## 📂 Frontend Project Structure

```text
team2-DharmaConnect/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── StatCard.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ActivityCard.jsx
│   │   └── Loading.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── DLEDashboard.jsx
│   │   ├── Recommendations.jsx
│   │   ├── Activities.jsx
│   │   ├── Sales.jsx
│   │   ├── Training.jsx
│   │   ├── AIAssistant.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── Entrepreneurs.jsx
│   │   ├── ProductManagement.jsx
│   │   └── AdminAnalytics.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── data/
│   │   └── demoData.js
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

*Note: This describes the frontend structure. Additional backend and AI service directories may be maintained separately in the repository.*

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/aaryadamera/team2-DharmaConnect.git
```

### 2. Navigate to the Project

```bash
cd team2-DharmaConnect
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal. The default Vite development address is:

```text
http://localhost:5173
```

---

## 🧪 Current Development Status

The frontend prototype includes the main DLE and Admin interfaces.

| Module | Current Status |
|---|---|
| Login Interface | Developed |
| DLE Dashboard | Developed |
| Product Recommendations | Developed |
| Sales & Earnings | Developed |
| Activity Management | Developed |
| Training Interface | Developed |
| AI Assistant Interface | Developed |
| Admin Dashboard | Developed |
| Entrepreneur Management | Developed |
| Product Management | Developed |
| Admin Analytics | Developed |
| Java Backend Integration | Pending |
| Python AI Service Integration | Pending |
| PostgreSQL Integration | Pending |

**Prototype Note:** The current frontend uses illustrative demo data and local React state for demonstrating the user experience and interactions. Live backend authentication, persistent database operations, and actual AI-generated responses will be enabled through the planned backend and AI integrations.

---

## 🔮 Future Enhancements

- Integrate frontend pages with Java Spring Boot REST APIs.
- Implement secure authentication and role-based authorisation.
- Connect PostgreSQL for persistent application data.
- Integrate Python FastAPI for actual AI-powered recommendations and multilingual sales pitches.
- Provide more detailed regional product demand insights.
- Add real-time sales and earnings updates.
- Improve entrepreneur performance monitoring.
- Expand training content and progress tracking.
- Add comprehensive reporting and export functionality.

---

## 👥 Team

**Project:** DharmaConnect AI

**Domain:** Artificial Intelligence | Full-Stack Development | Business Intelligence | Social Impact

**Team:** Team DharmaConnect

**Repository:** [DharmaConnect AI – GitHub](https://github.com/aaryadamera/team2-DharmaConnect)

---

## 🎯 Our Vision

We believe technology should create opportunities for everyone.

Through DharmaConnect AI, we aim to empower rural entrepreneurs with accessible digital tools, intelligent business insights, and multilingual support.

**Connecting entrepreneurs, empowering communities, and growing businesses through AI.** 🌱

---

*Developed as part of the Wells Fargo Code"IT"On 2026 Hackathon.*
