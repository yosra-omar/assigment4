const express= require("express");
const fs=require("fs");
const app=express();
app.use(express.json());
const users=JSON.parse(fs.readFileSync("users.json","utf-8"));
// question 1
app.post("/user",(req,res,next)=>{
  const exists = users.find(
      user => user.email === req.body.email
        );
  if(exists) {res.json({message:"email already exists"})}
  else{
    users.push(req.body)
    fs.writeFile("users.json",JSON.stringify(users),(error)=>{
      if(error){console.log(error)}
      else{console.log("save data")}
    });
    res.status(200).json({message:"user add successflly",users})
  }
})

///#########################################################################################################
//question 2

app.patch("/user/:id",(req,res)=>{
  let {id} =req.params;
 const user = users.find(
      user => user.id ===Number(id)
        );  
        if(user){
          user.age=req.body.age
        fs.writeFile("users.json",JSON.stringify(users),(error)=>{
      if(error){console.log(error)}
      else{console.log("update data")}
    });
         return res.status(200).json({massage:"user age update successfully"})
        }
        else{
          res.status(404).json({massage:"user ID not found"})
        }
})

///#########################################################################################################
//question 3
app.delete("/user/:id",(req,res)=>{
  let {id} =req.params ;
 const userid = users.findIndex(
      user => user.id ===Number(id)
        );  
        if(userid !== -1){
        users.splice(userid,1 )
        fs.writeFile("users.json",JSON.stringify(users),(error)=>{
      if(error){console.log(error)}
      else{console.log("delete data")}
    });
         return res.status(200).json({massage:"user dalete successfully",users})
        }
        else{
          res.status(404).json({massage:"user ID not found"})
        }
})

///#########################################################################################################
//question 4

app.get("/user/getByName",(req,res)=>{
  //if(req.query.name){
  let data=users.filter(u => u.name == req.query.name)
  if(data.length === 0){
    res.status(400).json({message:"user name not found"})
    }
    else{  
      return res.status(200).json({data})
  }
    

})

///#########################################################################################################
//question 5

app.get("/user",(req,res)=>{
  res.json({users})
})

///#########################################################################################################
//question 6

app.get("/user/filter",(req,res)=>{
  //if(req.query.minAge){
  let data=users.filter(u => u.age > req.query.minAge)
  if(data.length === 0){
    res.status(400).json({message:"no user  found"})
    }
    else{  
      return res.status(200).json({data})
  }
})

///#########################################################################################################
//question 7

app.get("/user/:id",(req,res)=>{
  let {id} =req.params ;
 const userid = users.find(
      user => user.id ===Number(id)
        ); 
        if(userid) 
      return res.status(200).json({userid})
        else{
          res.status(404).json({massage:"user ID not found"})
        }
})

app.use("/{*path}",(req,res,next)=>{
  res.status(404).json({
    message:`${req.url}  not found `
  })
})

app.listen(8000,()=>{
    console.log("server running....")
})