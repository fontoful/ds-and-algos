-- STARTING TEMPLATE
SELECT
FROM
	employees AS emp

SELECT
	*
FROM
	employees AS emp

SELECT
	emp.first_name,
	emp.last_name,
	emp.salary
FROM
	employees AS emp

SELECT
	DISTINCT emp.department_id
FROM
	employees AS emp

SELECT
	emp.first_name AS 'First Name',
	emp.last_name AS 'Last Name'
FROM
	employees AS emp


SELECT
	emp.first_name,
	emp.last_name,
	emp.salary,
	emp.salary * 0.10 AS "bonus"
FROM
	employees AS emp

-- YOUR TASK: Return salary, last_name, and first_name from employees in that column order. Any row order is accepted.

SELECT
	salary,
	last_name,
	first_name
FROM
	employees AS emp

-- YOUR TASK: Use DISTINCT to return each department_id and job_id pair, sorted by department_id ascending, then job_id ascending.

SELECT
    DISTINCT emp.department_id,
    emp.job_id
FROM
    employees AS emp
ORDER BY
    emp.department_id ASC,
    emp.job_id ASC