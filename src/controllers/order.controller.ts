import type { Response, Request} from "express";
import { prisma } from "../lib/prisma";

export const orderConstrollers={
    getOrders:async(req:Request,res:Response)=>{
        try {  
            const orders = await prisma.order.findMany({});
            res.status(200).json({success: true, orders});
        } catch (error) {
          console.error("Internal server error while fetching orders");
          res
            .status(500)
            .json({message:"Internal server error while fetching orders"})
        }
    },
    createOrders:async(req:Request,res:Response)=>{
       try {   
          const {name,description,category} = req.body;

          if(!name || !description || !category) return res.status(400).json
          ({message:"Name & description are required!"});
          const order =  await prisma.order.create({
            data:{
              name,
              description,
              category,
            } 
          });    
          res
          .status(201)
          .json({success: true, message: "Order created successfully",
            order})  
        } catch (error) {
          console.error("Internal server error while creating orders");
          res
            .status(500)
            .json({message:"Internal server error while creating orders"})
        } 
    },
    updateOrders:async(req:Request,res:Response)=>{
        try {    
          const {name, description, category, orderId} = req.body;
          
          const order = await prisma.order.updateMany({
            where: {
              id:orderId,
            },
            data:{
              name: name,
              description: description,
              category: category,
          } });
          if(!order) return res
          .status(404)
          .json({message: "Order not found" })
          res.status(200).json({success: true, message: "Order updated successfully", order:order })
        } catch (error) {
          console.error("Internal server error while updating orders");
          res
            .status(500)
            .json({message:"Internal server error while updating orders"})
        }
    },
    deleteOrder:async(req:Request, res:Response)=>{
        try {  
          const { orderId }  = req.body;
          const order = await prisma.order.delete({ where: { id:orderId }})
          res.status(200).json({message:"Order deleted successfully!", order})

        } catch (error) {
          console.error("Internal server error while deleting orders");
          res
            .status(500)
            .json({message:"Internal server error while deleting orders"})
        }
    }
};