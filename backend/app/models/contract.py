from app.models.employee import Employee

class ContractEmployee(Employee):
    def __init__(self, employee_id, name, department, contract_amount, duration):
        super().__init__(employee_id, name, department, base_salary=0)
        self.contract_amount = contract_amount
        self.duration = duration

    def calculate_salary(self):
        return self.contract_amount
    