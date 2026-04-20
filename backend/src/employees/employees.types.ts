export type EmployeeWithDepartment = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  hireDate?: Date | null;
  salary?: number | null;
  departmentId?: string | null;
  createdAt: Date;
  department: {
    id: string;
    name: string;
  } | null;
};

export type FindEmployeesDto = {
  page?: number;
  limit?: number;
  search?: string;
};

export type EmployeesListResponse = {
  data: EmployeeWithDepartment[];
  total: number;
};

export type CreateEmployeeDto = {
  firstName: string;
  lastName: string;
  email: string;
  hireDate?: Date;
  salary?: number;
  departmentId?: string;
};

export type UpdateEmployeeDto = {
  firstName?: string;
  lastName?: string;
  email?: string;
  hireDate?: Date;
  salary?: number;
  departmentId?: string | null;
};
