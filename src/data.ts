export const profile = {
  name: "Manohar Dudhat",
  title: "Java Backend Developer",
  subtitle: "Spring Boot · Microservices · REST APIs",
  location: "Bengaluru, India",
  email: "manohar.dudhat66@gmail.com",
  phone: "+91 9096770543",
  linkedin: "https://www.linkedin.com/in/manohar-dudhat-5397b9209/",
};

export const skills = [
  { title: "Backend", items: ["Java 8 / 17", "Spring Boot", "Spring Data JPA", "Hibernate", "REST APIs", "Java Streams", "Collections", "Multithreading"] },
  { title: "Microservices & Security", items: ["Spring Cloud", "Eureka", "API Gateway", "Inter-service Communication", "Spring Security", "JWT", "BCrypt", "RBAC"] },
  { title: "Data & Messaging", items: ["MySQL", "PostgreSQL", "MongoDB", "Apache Kafka", "Redis", "SQL", "Database Indexing"] },
  { title: "Tools & Quality", items: ["Docker", "AWS", "Git", "GitHub", "Maven", "JUnit", "Mockito", "Postman", "Swagger / OpenAPI"] },
  { title: "Frontend", items: ["JavaScript", "React.js", "HTML5", "CSS3"] },
];

export const projects = [
  {
    number: "01",
    title: "Enterprise Order Management System",
    type: "Microservices",
    description: "An enterprise-oriented order management solution with separate customer, product, order and payment-related modules, built around Spring Boot and Spring Cloud.",
    features: ["Eureka service discovery and API Gateway routing", "JWT-based authentication and authorization", "Validation, global exception handling and DTO responses", "Pagination, sorting, filtering and API documentation"],
    stack: ["Java", "Spring Boot", "Spring Cloud", "MySQL", "Eureka", "API Gateway", "JWT"],
  },
  {
    number: "02",
    title: "Real Estate Management System",
    type: "Backend + Full Stack",
    description: "A property management application with backend services and REST APIs for users, agents, property listings and administration, integrated with a React frontend.",
    features: ["Admin and User role-based access", "Spring Security and JWT authentication", "MySQL schema and JPA/Hibernate relationships", "Validation, exception handling, pagination and filtering"],
    stack: ["Java", "Spring Boot", "MySQL", "Spring Security", "JWT", "React", "JPA / Hibernate"],
  },
];

export const experience = [
  "Developed and maintained backend applications and RESTful APIs using Java, Spring Boot, Spring Data JPA and Hibernate.",
  "Built CRUD and business APIs integrated with MySQL using DTOs, validation and exception handling.",
  "Implemented authentication and authorization using Spring Security, JWT, BCrypt and role-based access control.",
  "Worked on SQL/JPA query optimization and frontend API integration.",
  "Tested APIs using Postman and Swagger/OpenAPI; wrote unit tests using JUnit and Mockito.",
  "Used Docker, Git and Maven while collaborating with frontend developers, QA engineers and other team members.",
];