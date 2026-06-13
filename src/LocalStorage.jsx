import { LucideVolumeOff } from "lucide-react";

  const admin= {
    "id": "A001",
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin1234"
  }
const employees=[
    {
      "id": "E001",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "password": "1234",
      "tasks": [
        {
          "taskName": "Design Login Page",
          "active": true,
          "taskStatus": "In Progress"
        },
        {
          "taskName": "Fix Navbar Bug",
          "active": false,
          "taskStatus": "Completed"
        }
      ]
    },
    {
      "id": "E002",
      "name": "Emma Johnson",
      "email": "emma.johnson@example.com",
      "password": "2345",
      "tasks": [
        {
          "taskName": "Create API Endpoints",
          "active": true,
          "taskStatus": "Pending"
        },
        {
          "taskName": "Database Optimization",
          "active": false,
          "taskStatus": "Completed"
        }
      ]
    },
    {
      "id": "E003",
      "name": "Michael Brown",
      "email": "michael.brown@example.com",
      "password": "3456",
      "tasks": [
        {
          "taskName": "Write Unit Tests",
          "active": true,
          "taskStatus": "In Progress"
        },
        {
          "taskName": "Code Review",
          "active": false,
          "taskStatus": "Completed"
        }
      ]
    },
    {
      "id": "E004",
      "name": "Sophia Davis",
      "email": "sophia.davis@example.com",
      "password": "4567",
      "tasks": [
        {
          "taskName": "Prepare Project Report",
          "active": true,
          "taskStatus": "Pending"
        },
        {
          "taskName": "Client Meeting Notes",
          "active": false,
          "taskStatus": "Completed"
        }
      ]
    },
    {
      "id": "E005",
      "name": "Liam Wilson",
      "email": "liam.wilson@example.com",
      "password": "5678",
      "tasks": [
        {
          "taskName": "Deploy Application",
          "active": true,
          "taskStatus": "In Progress"
        },
        {
          "taskName": "Server Maintenance",
          "active": false,
          "taskStatus": "Completed"
        }
      ]
    }
  ]


export const setData=()=>{
localStorage.setItem('employee',JSON.stringify(employees))
localStorage.setItem('admin',JSON.stringify(admin))
};
export const getData =()=>{
const employee=JSON.parse(localStorage.getItem('employees'));
const admin=JSON.parse(localStorage.getItem('admin'));
return {employees,admin}
};