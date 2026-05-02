from fastapi import APIRouter, HTTPException
from app.database.mongo import employee_collection

from app.models.full_time import FullTimeEmployee
from app.models.part_time import PartTimeEmployee
from app.models.contract import ContractEmployee

router = APIRouter()

# ✅ Add Employee (OOP + Clean Data)
@router.post("/add")
def add_employee(emp: dict):
    emp_type = emp.get("type")

    try:
        if emp_type == "fulltime":
            employee = FullTimeEmployee(
                emp["employee_id"],
                emp["name"],
                emp["department"],
                emp["base_salary"],
                emp["bonus"],
                emp.get("benefits", "")
            )

        elif emp_type == "parttime":
            employee = PartTimeEmployee(
                emp["employee_id"],
                emp["name"],
                emp["department"],
                emp["hours_worked"],
                emp["hourly_rate"]
            )

        elif emp_type == "contract":
            employee = ContractEmployee(
                emp["employee_id"],
                emp["name"],
                emp["department"],
                emp["contract_amount"],
                emp["duration"]
            )

        else:
            raise HTTPException(status_code=400, detail="Invalid employee type")

        # 🔥 Salary via polymorphism
        salary = employee.calculate_salary()

        # ✅ Clean & consistent DB structure
        data = {
            "employee_id": employee.employee_id,
            "name": employee.name,
            "department": employee.department,
            "type": emp_type,
            "salary": salary
        }

        employee_collection.insert_one(data)

        return {
            "message": "Employee added successfully",
            "calculated_salary": salary
        }

    except KeyError as e:
        raise HTTPException(status_code=400, detail=f"Missing field: {str(e)}")


# ✅ Get All Employees
@router.get("/")
def get_employees():
    employees = []
    for emp in employee_collection.find():
        emp["_id"] = str(emp["_id"])
        employees.append(emp)
    return {
        "count": len(employees),
        "employees": employees
    }


# ✅ Filter by Type
@router.get("/type/{emp_type}")
def get_by_type(emp_type: str):
    employees = []
    for emp in employee_collection.find({"type": emp_type}):
        emp["_id"] = str(emp["_id"])
        employees.append(emp)
    return {
        "count": len(employees),
        "employees": employees
    }


# ✅ Total Payroll (clean calculation)
@router.get("/payroll")
def total_payroll():
    total = 0
    for emp in employee_collection.find():
        total += emp.get("salary", 0)
    return {"total_payroll": total}
