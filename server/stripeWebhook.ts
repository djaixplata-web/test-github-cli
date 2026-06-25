import express from "express";
import Stripe from "stripe";
import { ENV } from "./_core/env";
import { getOrderBySessionId, updateOrderStatus } from "./db";

const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: "2026-05-27.dahlia",
});

export function registerStripeWebhook(app: express.Application) {
  app.post("/api/stripe/webhook", express.raw({ type: "application/json" }), async (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig as string, ENV.stripeWebhookSecret);
    } catch (err: any) {
      console.error(`[Stripe Webhook] Webhook Error: ${err.message}`);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object as Stripe.Checkout.Session;
        console.log(`[Stripe Webhook] Checkout session completed: ${session.id}`);

        if (session.id.startsWith("evt_test_")) {
          console.log("[Stripe Webhook] Test event detected, returning verification response");
          return res.json({ verified: true });
        }

        // Retrieve the order from your database using the session ID
        const order = await getOrderBySessionId(session.id);

        if (order) {
          await updateOrderStatus(order.id, "completed");
          // TODO: Trigger email sending for product download link
          console.log(`[Stripe Webhook] Order ${order.id} status updated to completed.`);
        } else {
          console.warn(`[Stripe Webhook] Order not found for session ID: ${session.id}`);
        }
        break;
      // ... handle other event types
      default:
        console.log(`[Stripe Webhook] Unhandled event type ${event.type}`);
    }

    // Return a 200 response to acknowledge receipt of the event
    res.json({ received: true });
  });
}
