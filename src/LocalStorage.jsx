import { LucideVolumeOff } from "lucide-react";

  const admin= {
    "id": "A001",
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin1234"
  }
  const employees= [
    {
      "id": "E001",
      "name": "John Smith",
      "email": "john.smith@example.com",
      "password": "1234",
      "taskCounts": {
        "newTask": 5,
        "completedTask": 12,
        "failedTask": 2,
        "acceptedTask": 3
      }
    },
    {
      "id": "E002",
      "name": "Emma Johnson",
      "email": "emma.johnson@example.com",
      "password": "2345",
      "taskCounts": {
        "newTask": 8,
        "completedTask": 15,
        "failedTask": 1,
        "acceptedTask": 4
      }
    },
    {
      "id": "E003",
      "name": "Michael Brown",
      "email": "michael.brown@example.com",
      "password": "3456",
      "taskCounts": {
        "newTask": 3,
        "completedTask": 10,
        "failedTask": 4,
        "acceptedTask": 2
      }
    },
    {
      "id": "E004",
      "name": "Sophia Davis",
      "email": "sophia.davis@example.com",
      "password": "4567",
      "taskCounts": {
        "newTask": 6,
        "completedTask": 18,
        "failedTask": 0,
        "acceptedTask": 5
      }
    },
    {
      "id": "E005",
      "name": "Liam Wilson",
      "email": "liam.wilson@example.com",
      "password": "5678",
      "taskCounts": {
        "newTask": 4,
        "completedTask": 9,
        "failedTask": 3,
        "acceptedTask": 1
      }
    }
  ]



export const setData=()=>{
localStorage.setItem('employees',JSON.stringify(employees))
localStorage.setItem('admin',JSON.stringify(admin))
};
export const getData =()=>{
const employee=JSON.parse(localStorage.getItem('employees'));
const admin=JSON.parse(localStorage.getItem('admin'));
return {employees,admin}
};