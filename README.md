\# 💰** Personal Expense Tracker**



\### Full Stack Application using Spring Boot + React.js + MySQL



\## 📌 Project Overview



The \*\*Personal Expense Tracker\*\* is a full-stack web application developed using Spring Boot, React.js, and MySQL.



The application helps users manage their daily expenses efficiently by providing features to add, view, update, delete, and categorize expenses.



The backend is developed using Spring Boot, Spring Data JPA, Hibernate, and RESTful APIs. The frontend is developed using React.js, JavaScript, HTML, and CSS to provide an interactive user interface.



The React frontend communicates with the Spring Boot backend through HTTP requests using Axios.



\## 🚀 Technologies Used



\### Backend

\- Java

\- Spring Boot

\- Spring Web

\- Spring Data JPA

\- Hibernate

\- RESTful APIs

\- Maven



\### Frontend

\- React.js

\- JavaScript

\- HTML5

\- CSS3

\- Axios

\- Vite



\### Database

\- MySQL



\### Development Tools

\- Eclipse IDE

\- Visual Studio Code

\- MySQL Workbench

\- Postman

\- Git \& GitHub



\## ✨ Key Features



\- Add new expenses with detailed information.

\- View all recorded expenses.

\- Retrieve individual expenses using Expense ID.

\- Update existing expense details.

\- Delete expenses.

\- Search expenses based on categories.

\- Maintain expense descriptions.

\- Track expenses based on payment modes.

\- Store merchant and location details.

\- Maintain expense dates and amounts.

\- Interactive frontend for expense management.



\## 📋 Expense Properties



| Property | Data Type | Description |

|---|---|---|

| expenseId | Long | Unique Expense ID |

| title | String | Expense Title |

| description | String | Expense Description |

| amount | BigDecimal | Expense Amount |

| category | String | Expense Category |

| paymentMode | String | Payment Method |

| expenseDate | LocalDate | Expense Date |

| merchantName | String | Merchant Name |

| location | String | Expense Location |



\## 🔗 REST API Endpoints



\*\*Base URL:\*\* `http://localhost:9999/expense`



| HTTP Method | Endpoint | Description |

|---|---|---|

| POST | `/create` | Create New Expense |

| GET | `/getExpenses` | Get All Expenses |

| GET | `/getExpense/{expenseId}` | Get Expense By ID |

| GET | `/getExpense/cat/{category}` | Get Expenses By Category |

| PUT | `/update/{expenseId}` | Update Expense |

| DELETE | `/del/{expenseId}` | Delete Expense |

| GET | `/hello` | Test API |



\## 📦 Sample JSON Request



\*\*POST – `/expense/create`\*\*



```json

{

&#x20; "title": "Grocery Shopping",

&#x20; "description": "Monthly grocery purchase",

&#x20; "amount": 2500.00,

&#x20; "category": "Food",

&#x20; "paymentMode": "UPI",

&#x20; "expenseDate": "2026-12-05",

&#x20; "merchantName": "DMart",

&#x20; "location": "Hyderabad"

}

```



\## 🏗️ Application Architecture



The application follows a layered architecture.



```text

&#x20;         React.js Frontend

&#x20;                |

&#x20;                |

&#x20;         HTTP Requests

&#x20;             (Axios)

&#x20;                |

&#x20;                |

&#x20;      Spring Boot REST Controller

&#x20;                |

&#x20;                |

&#x20;           Service Layer

&#x20;                |

&#x20;                |

&#x20;         Repository Layer

&#x20;                |

&#x20;                |

&#x20;         Hibernate / JPA

&#x20;                |

&#x20;                |

&#x20;          MySQL Database

```



\## 📁 Project Structure



```text

Expense\_Tracker/

│

├── Frontend/

│   └── expensetracker-ui/

│       ├── src/

│       │   ├── api/

│       │   │   └── expenseApi.js

│       │   ├── components/

│       │   │   ├── CashflowChart.jsx

│       │   │   ├── CategoryDonut.jsx

│       │   │   ├── CategoryIcon.jsx

│       │   │   ├── ExpenseInspector.jsx

│       │   │   ├── ExpenseModal.jsx

│       │   │   ├── HeroTelemetryCard.jsx

│       │   │   └── PaymentAndMerchants.jsx

│       │   ├── styles/

│       │   │   └── theme.css

│       │   ├── utils/

│       │   │   └── formatters.js

│       │   ├── App.jsx

│       │   └── main.jsx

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

│   │   │   └── resources/

│   │   │       └── application.properties

│   │   └── test/

│   └── pom.xml

│

├── .gitignore

└── README.md

```



\## ⚙️ Backend Setup Instructions



\### Step 1: Clone the repository



```bash

git clone https://github.com/Chandu2226/Expense\_Tracker.git

```



\### Step 2: Open the backend project



Open Eclipse IDE and import the `expensetracker` folder as an existing Maven project.



\### Step 3: Configure MySQL



Update the database configuration in:



`expensetracker/src/main/resources/application.properties`



Configure your database name, username, and password.



\### Step 4: Run the Spring Boot application



Run `ExpensetrackerApplication.java` as a Spring Boot application.



\*\*Backend URL:\*\*



`http://localhost:9999`



\## ⚛️ Frontend Setup Instructions



\### Step 1: Navigate to the frontend directory



```bash

cd Frontend/expensetracker-ui

```



\### Step 2: Install dependencies



```bash

npm install

```



\### Step 3: Start the React application



This project uses Vite, so run:



```bash

npm run dev

```



\*\*Frontend URL:\*\*



`http://localhost:5173`



Configure the Axios API base URL to communicate with the Spring Boot backend running on port `9999`.



Ensure that CORS is configured on the backend for the frontend origin.



\## 🧪 API Testing



Use Postman to test the backend REST APIs.



Test the following operations:



\- Create Expense

\- Retrieve All Expenses

\- Retrieve Expense By ID

\- Retrieve Expenses By Category

\- Update Expense

\- Delete Expense



\## 🎯 Learning Outcomes



Through this project, I gained practical experience in:



\- Spring Boot REST API development.

\- Layered application architecture.

\- Dependency Injection.

\- Spring Data JPA and Hibernate.

\- CRUD operations.

\- MySQL database integration.

\- React.js frontend development.

\- Axios API communication.

\- HTTP methods and status codes.

\- Full Stack Application Development.

\- Git and GitHub version control.



\## 🔮 Future Enhancements



\- User Registration and Login.

\- Spring Security with JWT Authentication.

\- Monthly and Yearly Expense Reports.

\- Category-wise Expense Analysis.

\- Dashboard with Interactive Charts.

\- Pagination and Sorting.

\- Search by Date Range.

\- Budget Management.

\- Export Expense Reports to PDF and Excel.



\## 👨‍💻 Author



\*\*Chandra Sekhar Koppoju\*\*



Java Full Stack Developer



Java | Spring Boot | React.js | MySQL | REST APIs



GitHub: \[Chandu2226](https://github.com/Chandu2226)



\*\*Project Repository:\*\* \[Expense\_Tracker](https://github.com/Chandu2226/Expense\_Tracker)



\---



⭐ If you find this project useful, don't forget to star the repository!



\*\*Happy Coding! 🚀\*\*

