import { departmentByProp, departments, FALLBACK_DEPARTMENT_ID, type Department } from '../data/departments';

export interface DepartmentProps extends Department {
  props: string[];
}

// Groups a project's props into film departments, keeping department order and dropping empty ones.
export function groupPropsByDepartment(props: string[]): DepartmentProps[] {
  return departments
    .map((department) => ({
      ...department,
      props: props.filter((prop) => (departmentByProp[prop] ?? FALLBACK_DEPARTMENT_ID) === department.id),
    }))
    .filter((department) => department.props.length > 0);
}
