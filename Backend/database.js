const express = require("express")
const mysql = require("mysql2")
const bcrypt = require("bcrypt")
const jsonwebtoken = require("jsonwebtoken")

 const Saltrounds = 10

const DatabaseRouter = express.Router()

require("dotenv").config()


var hostname = "5wvyra.h.filess.io";
var db = "C240_FA_dotshoutat";
var port = "3307";
var username = "C240_FA_dotshoutat";



const database = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3307,
    waitForConnections: true,
    connectionLimit: 5,
    connectTimeout: 20000
});


database.connect((err)=> {
    if (err) {
        throw err
    }

    console.log("MYSQL SUCCESSFULLY CONNCTED!")
})


DatabaseRouter.post("/CreateAccount",(req,res)=> {
    const {email , username , password} = req.body

    database.query("SELECT * FROM users WHERE username = ?",[username],(err,results)=> {

        if (err) {
            throw err
        }

        if (results.length > 0) {
            res.json({message : "username is taken!"})
            return
        }

        const hashedPassword = bcrypt.hashSync(password,Saltrounds)


        database.query("INSERT INTO users (username,email,password) VALUES(?,?,?)",[username,email,hashedPassword],(err,results)=> {
            if (err) {
                throw err
            }


            res.json({message : "success"})
        })




    })
 })

 DatabaseRouter.post("/Login",(req,res)=> {
    const {username,password} = req.body

        database.query("SELECT * FROM users WHERE username = ?",[username],(err,results)=> {

        if (err) {
            throw err
        }

        if (results.length == 0) {
            res.json({message : "user does not exist"})
            return
        }

        const user = results[0]

        const valid = bcrypt.compareSync(password,user.password)

        if (valid) {
            const payload = {
                id : user.id,
                username : user.username
            }

            const Token = jsonwebtoken.sign(payload,process.env.JWT_SECRET || "YOUR_SECRET_KEY",{expiresIn : "1hr"})

            res.json({message : "success",token : Token})
        }else {
            res.json({message : "incorrect password"})
        }

    })

 })



module.exports = {
    database,
    DatabaseRouter
}



