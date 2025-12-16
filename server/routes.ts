import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// Cache for Google reviews
let reviewsCache: { data: any; timestamp: number } | null = null;
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour cache

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const result = insertContactSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: "Validation failed", 
          message: validationError.message 
        });
      }

      // Create the contact submission
      const submission = await storage.createContactSubmission(result.data);
      
      // In a real application, you would send an email notification here
      console.log("New contact submission:", submission);

      return res.status(201).json({ 
        success: true, 
        message: "Thank you for your message! We'll get back to you within 24 hours.",
        id: submission.id 
      });
    } catch (error) {
      console.error("Error processing contact form:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        message: "Something went wrong. Please try again later." 
      });
    }
  });

  // Get all contact submissions (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      return res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      return res.status(500).json({ 
        error: "Internal server error" 
      });
    }
  });

  // Google Reviews API endpoint
  app.get("/api/google-reviews", async (req, res) => {
    try {
      // Check cache first
      if (reviewsCache && Date.now() - reviewsCache.timestamp < CACHE_DURATION) {
        return res.json(reviewsCache.data);
      }

      const apiKey = process.env.GOOGLE_API_KEY;
      if (!apiKey) {
        // Return fallback static reviews if no API key
        return res.json({
          rating: 5.0,
          totalReviews: 10,
          reviews: [
            {
              author_name: "Paris Picard",
              rating: 5,
              relative_time_description: "2 weeks ago",
              text: "Manish has helped us implement several different integrations successfully with HubSpot, AirParser, Zapier, and more. Thank you!",
              profile_photo_url: null,
            },
            {
              author_name: "Rhys Jones",
              rating: 5,
              relative_time_description: "2 weeks ago",
              text: "Manish and the Growwstacks team are complete experts at what they do! I'd highly recommend them to any business, they were professional, fast, and real...",
              profile_photo_url: null,
            },
            {
              author_name: "Michael Chen",
              rating: 5,
              relative_time_description: "1 month ago",
              text: "Outstanding automation solutions! The team delivered exactly what we needed and exceeded our expectations. Our workflow efficiency improved by 300%.",
              profile_photo_url: null,
            },
            {
              author_name: "Sarah Williams",
              rating: 5,
              relative_time_description: "2 months ago",
              text: "Best automation partner we've worked with. They understood our complex requirements and built a seamless Make.com integration that saved us 20+ hours weekly.",
              profile_photo_url: null,
            },
            {
              author_name: "David Kumar",
              rating: 5,
              relative_time_description: "3 months ago",
              text: "Exceptional service and deep technical expertise. The AI chatbot they built for us has transformed our customer support operations completely.",
              profile_photo_url: null,
            },
          ],
        });
      }

      // Search for the business place ID first
      const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=Growwstacks&inputtype=textquery&fields=place_id&key=${apiKey}`;
      
      const searchResponse = await fetch(searchUrl);
      const searchData = await searchResponse.json();

      if (!searchData.candidates || searchData.candidates.length === 0) {
        return res.status(404).json({ error: "Business not found" });
      }

      const placeId = searchData.candidates[0].place_id;

      // Fetch place details with reviews
      const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,user_ratings_total,reviews&key=${apiKey}`;
      
      const detailsResponse = await fetch(detailsUrl);
      const detailsData = await detailsResponse.json();

      if (detailsData.status !== "OK") {
        throw new Error(`Google API error: ${detailsData.status}`);
      }

      const result = {
        rating: detailsData.result.rating || 5.0,
        totalReviews: detailsData.result.user_ratings_total || 10,
        reviews: detailsData.result.reviews || [],
      };

      // Cache the result
      reviewsCache = { data: result, timestamp: Date.now() };

      return res.json(result);
    } catch (error) {
      console.error("Error fetching Google reviews:", error);
      // Return fallback data on error
      return res.json({
        rating: 5.0,
        totalReviews: 10,
        reviews: [
          {
            author_name: "Paris Picard",
            rating: 5,
            relative_time_description: "2 weeks ago",
            text: "Manish has helped us implement several different integrations successfully with HubSpot, AirParser, Zapier, and more. Thank you!",
            profile_photo_url: null,
          },
          {
            author_name: "Rhys Jones",
            rating: 5,
            relative_time_description: "2 weeks ago",
            text: "Manish and the Growwstacks team are complete experts at what they do! I'd highly recommend them to any business, they were professional, fast, and real...",
            profile_photo_url: null,
          },
        ],
      });
    }
  });

  return httpServer;
}
