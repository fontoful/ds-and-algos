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

SELECT
	salary,
	last_name,
	first_name
FROM
	employees AS emp

SELECT
FROM
	employees AS emp