import { COOKIE_NAME } from "@shared/const";
import Stripe from "stripe";
import { ENV } from "./_core/env";

const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: "2026-05-27.dahlia", // Reverted to template's expected API version
});
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { createProduct, getProductsByUserId, getProductById, updateProduct, deleteProduct, createOrder, getOrderBySessionId, updateOrderStatus, getDb } from "./db";
import { z } from "zod";
import { uploadFileToS3, generateSignedDownloadUrl } from "./storageHandlers";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        price: z.number().int().positive(),
        fileUrl: z.string().url(),
        fileKey: z.string(),
        thumbnailUrl: z.string().url().optional(),
        thumbnailKey: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const userId = ctx.user.id;
        return createProduct({ ...input, userId });
      }),
    
    list: protectedProcedure.query(async ({ ctx }) => {
      const userId = ctx.user.id;
      return getProductsByUserId(userId);
    }),

    get: publicProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .query(async ({ input }) => {
        return getProductById(input.id);
      }),

    update: protectedProcedure
      .input(z.object({
        id: z.number().int().positive(),
        title: z.string().min(1).optional(),
        description: z.string().optional(),
        price: z.number().int().positive().optional(),
        fileUrl: z.string().url().optional(),
        fileKey: z.string().optional(),
        thumbnailUrl: z.string().url().optional(),
        thumbnailKey: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const { id, ...data } = input;
        const product = await getProductById(id);
        if (!product || product.userId !== ctx.user.id) {
          throw new Error("Product not found or unauthorized");
        }
        await updateProduct(id, data);
        return { success: true };
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ input, ctx }) => {
        const product = await getProductById(input.id);
        if (!product || product.userId !== ctx.user.id) {
          throw new Error("Product not found or unauthorized");
        }
        await deleteProduct(input.id);
        return { success: true };
      }),

    uploadFile: protectedProcedure
      .input(z.object({
        fileName: z.string().min(1),
        fileContent: z.instanceof(Buffer),
        contentType: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { key, url } = await uploadFileToS3(input.fileContent, input.fileName, input.contentType);
        return { key, url };
      }),

    uploadThumbnail: protectedProcedure
      .input(z.object({
        fileName: z.string().min(1),
        fileContent: z.instanceof(Buffer),
        contentType: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { key, url } = await uploadFileToS3(input.fileContent, input.fileName, input.contentType);
        return { key, url };
      }),
  }),

  orders: router({
    createCheckoutSession: protectedProcedure
      .input(z.object({
        productId: z.number().int().positive(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const product = await getProductById(input.productId);
        if (!product) {
          throw new Error("Product not found");
        }

        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: "usd",
                product_data: {
                  name: product.title,
                  description: product.description || undefined,
                },
                unit_amount: product.price,
              },
              quantity: 1,
            },
          ],
          mode: "payment",
          success_url: `${ctx.req.headers.origin}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${ctx.req.headers.origin}/product/${product.id}?canceled=true`,
          customer_email: ctx.user.email || undefined,
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: String(ctx.user.id),
            product_id: String(product.id),
            customer_email: ctx.user.email || null,
            customer_name: ctx.user.name || null,
          },
          allow_promotion_codes: true,
        });

        if (!session.url) {
          throw new Error("Failed to create Stripe checkout session");
        }

        // Create a pending order in our database
        await createOrder({
          userId: ctx.user.id,
          productId: product.id,
          amount: product.price,
          stripeCheckoutSessionId: session.id,
          status: "pending",
        });

        return { url: session.url };
      }),
  }),

  downloads: router({
    getDownloadUrl: protectedProcedure
      .input(z.object({
        orderId: z.number().int().positive(),
      }))
      .query(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // TODO: Verify that the user owns this order and has access to the product
        // For now, we'll just return the signed URL

        // In a real implementation, you would:
        // 1. Check that the order belongs to the user
        // 2. Check that the order status is "completed"
        // 3. Generate a signed URL for the product file

        const signedUrl = await generateSignedDownloadUrl("path/to/product/file", 3600);
        return { url: signedUrl };
      }),
  }),
});

export type AppRouter = typeof appRouter;
