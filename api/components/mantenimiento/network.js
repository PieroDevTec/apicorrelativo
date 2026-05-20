
import express from "express";
import response from "../../../network/response.js";

const router = express.Router();

router.get('/',function(req,res){
    response.success(req,res,200,null,{});
})

export default router;