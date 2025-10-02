import express from 'express';
import Database from './app/config/database.js';
const app = express();


Database.connect((err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("Database Connected")
    }
})
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get("/users",(req,res)=>{
    const sql = "SELECT * FROM users";
    Database.query(sql,(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).send(err);
        }else{
            res.status(200).json(result)
            
        }
    })
})

app.post("/create-user",(req, res)=>{
    const {name , email}=req.body;
    const sql = `INSERT INTO users (name,email) VALUES (?,?)`;
    Database.query(sql,[name,email],(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).send(err);
        }else{
            res.status(201).json({
                status:"success",
                message:"User created successfully",
                data:result
            })
            
        }
    })
})


app.get("/user/:id",(req,res)=>{
    const {id}=req.params;
    const sql = `SELECT * FROM users WHERE id=?`;
    Database.query(sql,[id],(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).send(err);
        }else{
            res.status(200).json({
                status:"success",
                message:"User created successfully",
                data:result
            })
            
        }
    })
})

app.put("/update-user/:id",(req, res)=>{
    const {id}=req.params;
    const {name , email}=req.body;
    const sql = `UPDATE users SET name=?,email=? WHERE id=?`;
    Database.query(sql,[name,email,id],(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).send(err);
        }else{
            res.status(201).json({
                status:"success",
                message:"User updated successfully",
                data:result
            })
            
        }
    })
})

app.delete("/delete-user/:id",(req, res)=>{
    const {id}=req.params;
    const sql = `DELETE FROM users WHERE id=?`;
    Database.query(sql,[id],(err,result)=>{
        if(err){
            console.log(err)
            res.status(500).send(err);
        }else{
            res.status(200).json({
                status:"success",
                message:"User deleted successfully",
                data:result
            })
            
        }
    })
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

