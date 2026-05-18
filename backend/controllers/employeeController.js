const Employee = require("../models/Employee");

const addEmployee = async (req, res) => {

    try {

        const employee = new Employee(req.body);

        await employee.save();

        res.status(201).json({
            message: "Employee added successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getEmployees = async (req, res) => {

    try {

        const employees = await Employee.find();

        res.status(200).json(employees);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const searchEmployees = async (req, res) => {

    try {

        const employees = await Employee.find({
            department: req.query.department
        });

        res.status(200).json(employees);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteEmployee = async (req, res) => {

    try {

        await Employee.findByIdAndDelete(
            req.params.id
        );

        res.status(200).json({
            message: "Employee deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    addEmployee,
    getEmployees,
    searchEmployees,
    deleteEmployee
};