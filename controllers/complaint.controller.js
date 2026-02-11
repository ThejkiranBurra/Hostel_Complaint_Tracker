let complaints = [];

function generateId() {
  return Date.now().toString();
}

export const getAllComplaints = (req, res) => {
  res.json(complaints);
};

export const getComplaintById = (req, res) => {
  const found = complaints.find(c => c.id === req.params.id);
  if (!found) return res.status(404).json({ message: "Not found" });
  res.json(found);
};   

export const addComplaint = (req, res) => {

  console.log(req.body);
  const { fullname, hostel, email, subject, description } = req.body;

  const newComplaint = {
    id: generateId(),
    fullname,
    hostel,
    email,
    subject,
    description,
    status: "pending"
  };

  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
};

export const updateComplaint = (req, res) => {
  const complaint = complaints.find(c => c.id === req.params.id);
  if (!complaint) return res.status(404).json({ message: "Not found" });

  complaint.status = req.body.status;
  res.json(complaint);
};

export const deleteComplaint = (req, res) => {
  complaints = complaints.filter(c => c.id !== req.params.id);
  res.json({ message: "Deleted successfully" });
};
