const Employee = require("../models/Employee");

const createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Employee created successfully",
      employee,
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(409);
      error.message = "Employee with this email already exists";
    }

    next(error);
  }
};

const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find({ createdBy: req.user._id }).sort({
      performanceScore: -1,
    });

    res.json({
      count: employees.length,
      employees,
    });
  } catch (error) {
    next(error);
  }
};

const searchEmployees = async (req, res, next) => {
  try {
    const { keyword, department, minScore, skill } = req.query;

    const filter = {
      createdBy: req.user._id,
    };

    if (keyword) {
      filter.$or = [
        { employeeName: { $regex: keyword, $options: "i" } },
        { email: { $regex: keyword, $options: "i" } },
      ];
    }

    if (department) {
      filter.department = { $regex: department, $options: "i" };
    }

    if (skill) {
      filter.skills = { $regex: skill, $options: "i" };
    }

    if (minScore) {
      filter.performanceScore = { $gte: Number(minScore) };
    }

    const employees = await Employee.find(filter).sort({ performanceScore: -1 });

    res.json({
      count: employees.length,
      employees,
    });
  } catch (error) {
    next(error);
  }
};

const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findOne({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!employee) {
      res.status(404);
      throw new Error("Employee not found");
    }

    res.json({
      employee,
    });
  } catch (error) {
    next(error);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      res.status(404);
      throw new Error("Employee not found");
    }

    res.json({
      message: "Employee updated successfully",
      employee,
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(409);
      error.message = "Employee with this email already exists";
    }

    next(error);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!employee) {
      res.status(404);
      throw new Error("Employee not found");
    }

    res.json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
