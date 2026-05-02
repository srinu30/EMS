from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.models.full_time import FullTimeEmployee
from app.models.part_time import PartTimeEmployee
from app.models.contract import ContractEmployee
from app.routes.employee_routes import router as employee_router

app = FastAPI()

# ✅ ADD THIS (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(employee_router, prefix="/employees", tags=["Employees"]) 

@app.get("/")
def home():
    return {"message": "Employee Management System API Running"} 


@app.get("/")
def test_employees():
    emp1 = FullTimeEmployee(1, "Srinu", "IT", 50000, 10000, "Health")
    emp2 = PartTimeEmployee(2, "Ravi", "Support", 120, 200)
    emp3 = ContractEmployee(3, "Anil", "HR", 80000, "6 months")

    employees = [emp1, emp2, emp3]

    result = []
    total_payroll = 0

    for emp in employees:
        details = emp.display_details()
        result.append(details)
        total_payroll += emp.calculate_salary()

    return {
        "employees": result,
        "total_payroll": total_payroll
    }
