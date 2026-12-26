-- STARTING TEMPLATE
SELECT
FROM
	employees AS emp

-- *** SELECT EXERCISES
-- YOUR TASK:

SELECT
	*
FROM
	employees AS emp

-- YOUR TASK:

SELECT
	emp.first_name,
	emp.last_name,
	emp.salary
FROM
	employees AS emp

-- YOUR TASK:

SELECT
	DISTINCT emp.department_id
FROM
	employees AS emp

-- YOUR TASK:

SELECT
	emp.first_name AS 'First Name',
	emp.last_name AS 'Last Name'
FROM
	employees AS emp

-- YOUR TASK:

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
	
-- YOUR TASK: Alias employees as e and return e.first_name with e.salary.

SELECT
	e.first_name,
	e.salary
FROM
	employees AS e
	
-- *** AGGREGATIONS EXERCISES
-- YOUR TASK: Return one company-wide order count and value summary.
SELECT
	COUNT(o.order_id) AS "Total Orders"
FROM
	orders AS o

-- Attempt #2
SELECT
	*
FROM
	orders AS o
WHERE
	o.status = 'PAID'
GROUP BY
	o.status

-- Attempt #3

SELECT
	COUNT(*) AS "total_orders",
	COUNT(o.order_amount) AS "valued_orders",
	SUM(o.order_amount) AS "total_order_value",
	ROUND(AVG(o.order_amount), 2) AS "average_order_value",
	MIN(o.order_amount) AS "min_order_value",
	MAX(o.order_amount) AS "max_order_value"
FROM
	orders AS o