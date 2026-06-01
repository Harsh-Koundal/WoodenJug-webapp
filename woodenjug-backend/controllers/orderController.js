import Order from "../models/Order.js";

function generateOrderNumber(){
    return "WJ-" + Date.now().toString().slice(-7);
}

export const createOrder = async (req, res) => {
  try {
    const body = req.body;

    if (!body.items || body.items.length === 0) {
      return res.status(400).json({ 
        success: false,
        message: "No items found" 
      });
    }

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      items: body.items,
      customer: {
        name: body.customerName,
        email: body.customerEmail,
        phone: body.customerPhone,
      },
      billing: {
        street: body.billingStreet,
        city: body.billingCity,
        state: body.billingState,
        zipCode: body.billingZipCode,
        country: body.billingCountry,
      },
      shipping: {
        name: body.shippingName,
        street: body.shippingStreet,
        city: body.shippingCity,
        state: body.shippingState,
        zipCode: body.shippingZipCode,
        country: body.shippingCountry,
      },
      subtotal: body.subtotal,
      tax: body.tax,
      discount: body.discount,
      total: body.total,
      taxRate: body.taxRate,
      shippingCost: body.shippingCost,
      status: "awaiting_payment",
    });

    return res.status(201).json({
      success: true,
      message: "Order created",
      order,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Order creation failed server error",
    });
  }
};


export const getOrderById  = async(req,res)=>{
    try{
        const {orderId} = req.params;

        if(!orderId) return res.status(400).json({message:"Missing orderId parameter"});

        const order = await Order.findOne({orderNumber:orderId}).lean();

        if(!order) return res.status(404).json({message:"Order not found"});

        return res.status(200).json({message:"Order fetched",order});
    }catch(err){
        console.log("Order fetch error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
    }
}
