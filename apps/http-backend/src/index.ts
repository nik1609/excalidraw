import express from "express"
import jwt from "jsonwebtoken"
import { JWT_SECRET } from "@repo/backend-common/config";
import { middleware } from "./middleware";
import {CreateRoomSchema, CreateUserSchema, SigninSchema} from "@repo/common/types"

const app = express();

app.post("/signup", (req,res) => {
//dbcall
const parsedData = CreateUserSchema.safeParse(req.body);
if(!parsedData.success) {
    console.log(parsedData.error);
    res.json({message: "Incorrect Inputs"})
    return;
}
res.json({message: "user signed up successfully"})
})

app.post("/signin", (req,res) => {
    const parsedData = SigninSchema.safeParse(req.body);
    if(!parsedData.success){
        res.json({message: "Incorrect Inputs"})
        return
    }

    const userId = 1;
    const token = jwt.sign({userId}, JWT_SECRET);
    res.json({token})
})

app.post("/room",middleware, (req,res) => {
    const parsedData = CreateRoomSchema.safeParse(req.body);
    if(!parsedData.success){
        res.json({message: "Incorrect Inputs"})
        return
    }
    //db call
    res.json({roomId:123})
})

app.listen(3001);
