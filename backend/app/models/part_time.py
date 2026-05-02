from app.models.employee import Employee

class PartTimeEmployee(Employee):
    def __init__(self, employee_id, name, department, hours_worked, hourly_rate):
        super().__init__(employee_id, name, department, base_salary=0)
        self.hours_worked = hours_worked
        self.hourly_rate = hourly_rate

    def calculate_salary(self):
        return self.hours_worked * self.hourly_rate