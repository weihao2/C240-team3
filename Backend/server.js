const express = require("express")

const http = require("http")
const path = require("path")


const cors = require("cors")
const app = express()
const server = http.createServer(app)


const {database,DatabaseRouter} = require("./database")
const {TokenRouter} = require("./Token")

require("dotenv").config()

const PORT = process.env.PORT || 3000


const allowedOrigins = [
    process.env.CLIENT_URL, // Fill this up with your vercel link
    /\.vercel\.app$/,
    "http://127.0.0.1:3000",
    "http://localhost:5173"
].filter(Boolean)

// 1. CORS
app.use(cors({
    origin: allowedOrigins,
    credentials: true
    
}));

app.use(express.json())



app.use("/api", DatabaseRouter)
app.use("/api", TokenRouter)







server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
});