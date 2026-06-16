require('dotenv').config({ path: __dirname + '/.env' });
const app = require('./backend/src/app');
const connectDB = require("./backend/src/config/db");

const PORT=process.env.PORT || 3000;

connectDB();
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});