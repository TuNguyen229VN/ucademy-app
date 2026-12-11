import { EOrderStatus } from "@/types/enums";
import { Document, Schema, Types, model, models } from "mongoose";

export interface IOrder extends Document {
  _id: Types.ObjectId;
  code: string;
  course: Schema.Types.ObjectId;
  user: Schema.Types.ObjectId;
  status: EOrderStatus;
  created_at: Date;
  total: number;
  amount: number;
  discount: number;
  coupon: Schema.Types.ObjectId;
}
const orderSchema = new Schema<IOrder>({
  code: {
    type: String,
    required: true,
    unique: true,
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: "Course",
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  status: {
    type: String,
    enum: Object.values(EOrderStatus),
    default: EOrderStatus.PENDING,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  total: {
    type: Number,
  },
  amount: {
    type: Number,
  },
  discount: {
    type: Number,
    default: 0,
  },
  coupon: {
    type: Schema.Types.ObjectId,
    ref: "Coupon",
  },
});
const Order = models.Order || model<IOrder>("Order", orderSchema);
export default Order;
