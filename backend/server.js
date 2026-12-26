import express from 'express';
import cors  from 'cors';
import { connectDB }from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import laptopsRouter from './routes/laptopsRouter.js'
import dotenv from 'dotenv';
dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());

connectDB(); 
app.get('/api/laptops/test', (req, res) => {
  res.send('Laptop route working');
});

app.use('/api/user', userRoutes);
app.use('/api/login', userRoutes);
app.use('/api/logout', userRoutes);

console.log("Laptop Router:", typeof laptopsRouter);
app.use("/api/laptops", laptopsRouter);


const port = process.env.PORT || 5100;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});