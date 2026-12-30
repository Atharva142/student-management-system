const Student = require("../models/Student");
const mongoose = require("mongoose");

const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};
const createStudent = async (req, res, next) => {
  try {
    const { name, email, department } = req.body;

    const student = await Student.create({
      name,
      email,
      department,
    });

    res.status(201).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};
const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    next(error);
  }
};
const getStudentById = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      const error = new Error("Invalid student ID");
      error.statusCode = 400;
      throw error;
    }

    const student = await Student.findById(req.params.id);

    if (!student) {
      const error = new Error("Student not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};
const updateStudent = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      const error = new Error("Invalid student ID");
      error.statusCode = 400;
      throw error;
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      const error = new Error("Student not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      const error = new Error("Invalid student ID");
      error.statusCode = 400;
      throw error;
    }

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      const error = new Error("Student not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  createStudent,getAllStudents,getStudentById,updateStudent,deleteStudent
};