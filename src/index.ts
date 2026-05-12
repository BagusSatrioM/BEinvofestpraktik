import express from 'express';
import cors from 'cors';

import eventRoute from './roots/eventRoute';
import categoryRoute from './roots/categoryRoute'

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send("ini adalah api untuk aplikasi infovest");
});

app.use('/categories', categoryRoute);
app.use('/events', eventRoute);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});