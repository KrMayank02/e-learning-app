const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const courses = [
  { id: 1, title: 'Post Graduate Program in DevOps', duration: '6 Months', partner: 'Caltech CTME', price: '$1,200' },
  { id: 2, title: 'AWS Cloud Architect Master’s Program', duration: '4 Months', partner: 'AWS Partner', price: '$950' },
  { id: 3, title: 'Certified Kubernetes Administrator (CKA)', duration: '2 Months', partner: 'CNCF Aligned', price: '$499' }
];

app.get('/health', (req, res) => res.json({ status: 'course-service healthy' }));
app.get('/api/courses', (req, res) => res.json(courses));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Course Service running on port ${PORT}`));
