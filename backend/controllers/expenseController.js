const Expense = require("../models/Expense");

// ===============================
// CREATE EXPENSE
// ===============================
const createExpense = async (req, res) => {
  try {
    let {
      amount,
      category,
      description,
      date,
      idempotencyKey
    } = req.body;

    // 1️⃣ Validation
    if (
      amount === undefined ||
      !category ||
      !date
    ) {
      return res.status(400).json({
        error:
          "Amount, category and date are required"
      });
    }

    // Amount parse
    amount = Number(amount);

    if (isNaN(amount) || amount < 0) {
      return res.status(400).json({
        error:
          "Amount must be a valid positive number"
      });
    }

    // Date parse
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        error: "Invalid date format"
      });
    }

    // 2️⃣ Idempotency check
    if (idempotencyKey) {
      const existing =
        await Expense.findOne({
          idempotencyKey
        });

      if (existing) {
        return res.status(200).json({
          message:
            "Duplicate request — returning existing expense",
          expense: existing
        });
      }
    }

    // 3️⃣ Create
    const expense =
      await Expense.create({
        amount,
        category,
        description,
        date: parsedDate,
        idempotencyKey
      });

    res.status(201).json({
      message: "Expense created",
      expense
    });

  } catch (err) {
    console.error(
      "Create Expense Error:",
      err
    );

    // Duplicate key safety
    if (err.code === 11000) {
      return res.status(200).json({
        message:
          "Duplicate retry detected"
      });
    }

    res.status(500).json({
      error: "Server error"
    });
  }
};

// ===============================
// GET EXPENSES
// ===============================
const getExpenses = async (req, res) => {
  try {
    const { category, sort } = req.query;

    let query = {};

    if (category) {
      query.category = {
        $regex: category,
        $options: "i"
      };
    }

    let sortOption = {};

    if (sort === "date_desc") {
      sortOption.date = -1;
    }

    const expenses =
      await Expense.find(query).sort(
        sortOption
      );

    const total = expenses.reduce(
      (sum, e) => sum + e.amount,
      0
    );

    res.status(200).json({
      count: expenses.length,
      total,
      expenses
    });

  } catch (err) {
    console.error(
      "Get Expenses Error:",
      err
    );

    res.status(500).json({
      error:
        "Server error while fetching expenses"
    });
  }
};

// ===============================
// EXPORT
// ===============================
module.exports = {
  createExpense,
  getExpenses
};
