const express = require("express");
const router = express.Router();

const QR = require("../models/QR");


// Create QR Record

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;

    const qr = await QR.create({
      text,
    });

    res.status(201).json(qr);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Get All QR Records

router.get("/", async (req, res) => {
  try {
    const qrList = await QR.find().sort({
      createdAt: -1,
    });

    res.json(qrList);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Get Single QR Record

router.get("/:id", async (req, res) => {
  try {
    const qr = await QR.findById(req.params.id);

    if (!qr) {
      return res.status(404).json({
        message: "QR Record Not Found",
      });
    }

    res.json(qr);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Delete QR Record

router.delete("/:id", async (req, res) => {
  try {
    const qr = await QR.findByIdAndDelete(req.params.id);

    if (!qr) {
      return res.status(404).json({
        message: "QR Record Not Found",
      });
    }

    res.json({
      message: "QR Record Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;