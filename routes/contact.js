const router = require("express").Router();
const Contact = require("../models/Contact");


// GET ALL CONTACTS
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});


// GET CONTACT BY ID
router.get("/:id", async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  res.json(contact);
});


// ADD CONTACT
router.post("/", async (req, res) => {
  const newContact = new Contact(req.body);
  await newContact.save();
  res.json(newContact);
});


// ✏️ UPDATE CONTACT
router.put("/:id", async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});


// 🗑️ DELETE CONTACT
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact Deleted" });
});

module.exports = router;
