const express = require("express");
const cors = require("cors");

const userModel = require("./models/user.model");
const { isValidObjectId } = require("mongoose");
require("./configs/db");
const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/users", async (req, res) => {
  try {
    const result = await userModel.create({ ...req.body });
    res.status(201).json({ message: "new user added to db", result });
  } catch (error) {
    res.status(422).json({ message: error.message });
  }
});

app.get("/api/users",async(req,res)=>{
  try{
    const users = await userModel.find()
    res.status(200).json(users)
  }catch(error){
    res.json(error)

  }
})

app.delete("/api/users/:userID",async(req,res)=>{
  const userID = req.params.userID
  if(isValidObjectId(userID)){
    const result =await userModel.deleteOne({_id:userID})
    if (result.deletedCount > 0){
      res.status(200).json({message:"user remove successfully"})
    }else{
       res.status(404).json({message:"user not found"})
    }
  }else{
    res.status(406).json({message:"object is is not valid"})
  }
})

app.listen(8000, () => {
  console.log("app listening on port 8000");
});
