import {Router} from "express";
import { orderConstrollers } from "../controllers/order.controller";

export const orderRoutes = Router();

orderRoutes.get("/",orderConstrollers.getOrders);
orderRoutes.post("/",orderConstrollers.createOrders);
orderRoutes.put("/:orderId",orderConstrollers.updateOrders);
orderRoutes.delete("/:orderId",orderConstrollers.deleteOrder);
