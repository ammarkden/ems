export type EmployeeBasic = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  hireDate?: Date | null;
  salary?: number | null;
  departmentId?: string | null;
  createdAt: Date;
};

export type DepartmentWithEmployees = {
  id: string;
  name: string;
  employees: EmployeeBasic[];
};

export type DepartmentBasic = {
  id: string;
  name: string;
};


{/** Request API */}

export type FindDepartmentsQuery = {
  search?: string;
};

export type CreateDepartmentDto = {
  name: string;
  employeeIds?: string[];
};

export type UpdateDepartmentDto = {
  name?: string;
  employeeIds?: string[];
};