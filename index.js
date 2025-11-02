import express from "express";
import dotenv from "dotenv";
import Stripe from "stripe";
import cors from "cors";

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["POST", "GET"],
}));
app.use(express.json());

// ✅ Create Payment Intent route
app.post("/create-payment-intent", async (req, res) => {
    const { amount } = req.body;

    try {
        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency: "usd",
            payment_method_types: ["card"],
        });
        console.log("✅ Payment Intent created:", paymentIntent.client_secret);
        res.send({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error("Stripe Error:", err);
        res.status(500).send({ error: err.message });
    }
});

// ✅ Default route
app.get("/", (req, res) => {
    res.send("Stripe Payment Intent Server is running 🚀");
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
