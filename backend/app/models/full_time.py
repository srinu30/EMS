from app.models.employee import Employee

class FullTimeEmployee(Employee):
    def __init__(self, employee_id, name, department, base_salary, bonus, benefits):
        super().__init__(employee_id, name, department, base_salary)
        self.bonus = bonus
        self.benefits = benefits

    def calculate_salary(self):
        return self.base_salary + self.bonus