class Employee:
    def __init__(self, employee_id, name, department, base_salary):
        self.employee_id = employee_id
        self.name = name
        self.department = department
        self.base_salary = base_salary

    def calculate_salary(self):
        return self.base_salary

    def display_details(self):
        return {
            "ID": self.employee_id,
            "Name": self.name,
            "Department": self.department,
            "Base Salary": self.base_salary,
            "Total Salary": self.calculate_salary()
        }
    