# 💰 VORTEX – Personal Expense Tracker

### Full Stack Expense Management Application | Spring Boot • React.js • MySQL

---

## 📌 Project Overview

**VORTEX** is a full-stack Personal Expense Tracker application developed using Spring Boot, React.js, and MySQL.

It helps users efficiently manage their daily expenses by providing functionalities to create, view, update, delete, and categorize expense records.

The application features an interactive dashboard that provides insights into spending patterns, payment methods, expense categories, and merchant details.

The backend is built using Spring Boot, Spring Data JPA, Hibernate, and RESTful APIs, while the frontend uses React.js, JavaScript, HTML, and CSS. Axios is used for communication between the frontend and backend.

---

## ✨ Key Features

- **Expense Management:** Add, view, update, and delete expenses.
- **Expense Tracking:** Maintain detailed records of daily transactions.
- **Category Filtering:** Retrieve expenses based on categories.
- **Payment Tracking:** Track expenses through different payment modes.
- **Merchant Details:** Store merchant names and transaction locations.
- **Interactive Dashboard:** View total expenses and spending statistics.
- **Spending Analysis:** Analyze daily spending trends and category-wise expenses.
- **Payment Analytics:** Visualize spending distribution across payment methods.
- **REST API Integration:** Connect the React frontend with the Spring Boot backend.

---

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Java, JavaScript |
| Backend | Spring Boot, Spring Web |
| ORM | Spring Data JPA, Hibernate |
| Frontend | React.js, HTML5, CSS3 |
| API Communication | Axios, REST APIs |
| Database | MySQL |
| Build Tool | Maven |
| Frontend Build Tool | Vite |
| IDE | Eclipse, Visual Studio Code |
| Database Tool | MySQL Workbench |
| API Testing | Postman |
| Version Control | Git, GitHub |

---

## 📋 Expense Entity Properties

The application maintains the following expense information:

| Property | Data Type | Description |
|---|---|---|
| expenseId | Long | Unique expense identifier |
| title | String | Expense title |
| description | String | Expense description |
| amount | BigDecimal | Expense amount |
| category | String | Expense category |
| paymentMode | String | Payment method |
| expenseDate | LocalDate | Date of expense |
| merchantName | String | Merchant or shop name |
| location | String | Transaction location |

---

## 🔗 REST API Documentation

**Base URL:**

```text
http://localhost:9999/expense
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/create` | Create a new expense |
| GET | `/getExpenses` | Retrieve all expenses |
| GET | `/getExpense/{expenseId}` | Retrieve expense by ID |
| GET | `/getExpense/cat/{category}` | Retrieve expenses by category |
| PUT | `/update/{expenseId}` | Update an existing expense |
| DELETE | `/del/{expenseId}` | Delete an expense |
| GET | `/hello` | Test API connectivity |

### Sample JSON Request

**POST – `/expense/create`**

```json
{
  "title": "Grocery Shopping",
  "description": "Monthly grocery purchase",
  "amount": 2500.00,
  "category": "Food",
  "paymentMode": "UPI",
  "expenseDate": "2026-12-05",
  "merchantName": "DMart",
  "location": "Hyderabad"
}
```

---

## 🏗️ Application Architecture

The application follows a **layered architecture** to maintain separation of concerns, code reusability, and maintainability.

```text
          React.js Frontend
                 |
                 |
          Axios HTTP Requests
                 |
                 |
       Spring Boot REST Controller
                 |
                 |
            Service Layer
                 |
                 |
          Repository Layer
                 |
                 |
           Spring Data JPA
                 |
                 |
             Hibernate
                 |
                 |
           MySQL Database
```

### Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and API responses |
| Service | Implements business logic |
| Repository | Performs database operations |
| Model | Defines expense entity and database mapping |
| Database | Stores expense records |

---

## 📁 Project Structure

```text
Expense_Tracker/
│
├── Frontend/
│   └── expensetracker-ui/
│       ├── src/
│       │   ├── api/
│       │   │   └── expenseApi.js
│       │   │
│       │   ├── components/
│       │   │   ├── CashflowChart.jsx
│       │   │   ├── CategoryDonut.jsx
│       │   │   ├── CategoryIcon.jsx
│       │   │   ├── ExpenseInspector.jsx
│       │   │   ├── ExpenseModal.jsx
│       │   │   ├── HeroTelemetryCard.jsx
│       │   │   └── PaymentAndMerchants.jsx
│       │   │
│       │   ├── styles/
│       │   │   └── theme.css
│       │   │
│       │   ├── utils/
│       │   │   └── formatters.js
│       │   │
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       ├── index.html
│       ├── package.json
│       └── vite.config.js
│
├── expensetracker/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/chandu/expensetracker/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── model/
│   │   │   │       ├── repo/
│   │   │   │       ├── service/
│   │   │   │       └── ExpensetrackerApplication.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Java JDK
- Maven
- Node.js and npm
- MySQL Server
- Eclipse IDE
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Chandu2226/Expense_Tracker.git
```

### 2. Configure the Backend

Open Eclipse IDE and import the `expensetracker` folder as an existing Maven project.

### 3. Configure MySQL

Open:

```text
expensetracker/src/main/resources/application.properties
```

Configure your MySQL database name, username, and password.

### 4. Run the Backend

Run `ExpensetrackerApplication.java` as a Spring Boot application.

Backend URL:

```text
http://localhost:9999
```

### 5. Configure the Frontend

Navigate to the frontend directory:

```bash
cd Frontend/expensetracker-ui
```

Install dependencies:

```bash
npm install
```

### 6. Start the React Application

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

**Note:** Configure the Axios API base URL to point to the Spring Boot backend running on port `9999`. Ensure that backend CORS configuration allows requests from the frontend origin.

---

## 🧪 API Testing

The REST APIs can be tested using **Postman**.

The following operations can be verified:

1. Create a new expense.
2. Retrieve all expenses.
3. Retrieve an expense using its ID.
4. Filter expenses by category.
5. Update existing expense details.
6. Delete an expense.
7. Test backend connectivity.

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing RESTful APIs using Spring Boot.
- Implementing layered application architecture.
- Understanding Dependency Injection.
- Working with Spring Data JPA and Hibernate.
- Performing CRUD operations.
- Integrating MySQL with Spring Boot.
- Building frontend components using React.js.
- Integrating frontend and backend using Axios.
- Understanding HTTP methods and status codes.
- Testing REST APIs using Postman.
- Managing source code using Git and GitHub.

---

## 🔮 Future Enhancements

- User Registration and Login.
- JWT-based Authentication and Authorization using Spring Security.
- Monthly and Yearly Expense Reports.
- Advanced Category-wise Expense Analysis.
- Pagination and Sorting.
- Date Range-based Expense Filtering.
- Budget Management.
- Export Expense Reports to PDF and Excel.

---

## 👨‍💻 Author

**Chandra Sekhar Koppoju**

Java Full Stack Developer

**Technical Skills:** Java | Spring Boot | React.js | MySQL | REST APIs

- GitHub: [Chandu2226](https://github.com/Chandu2226)
- Project Repository: [Expense_Tracker](https://github.com/Chandu2226/Expense_Tracker)

---

⭐ If you find this project useful, consider giving the repository a star!

**Happy Coding! 🚀**
