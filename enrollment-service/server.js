const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const enrollments = [];

app.get('/health', (req, res) => res.json({ status: 'enrollment-service healthy' }));

app.get('/api/enrollments', (req, res) => res.json(enrollments));

app.post('/api/enroll', (req, res) => {
  const { studentName, email, courseId, courseTitle } = req.body;
  if (!studentName || !email || !courseId) {
    return res.status(400).json({ error: 'Name, email, and courseId are required' });
  }
  const record = {
    id: enrollments.length + 1,
    studentName,
    email,
    courseId,
    courseTitle,
    enrolledAt: new Date().toISOString()
  };
  enrollments.push(record);
  res.status(201).json({ message: 'Enrollment successful!', record });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Enrollment Service running on port ${PORT}`));
