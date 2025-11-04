import swaggerJsdoc from "swagger-jsdoc";
import dotenv from "dotenv";

dotenv.config();

const specs = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Experience Discovery & Planning API",
      version: "1.0.0",
      description:
        "API for discovering, planning, and sharing unique experiences and venues. Features user preferences matching, venue collections, favorite spots, and social recommendations.",
    },
    servers: [{ url: `http://localhost:${process.env.PORT || 5000}` }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string", description: "User's display name" },
            email: {
              type: "string",
              description: "Email for account verification and notifications",
            },
            mobile: {
              type: "string",
              description: "Mobile number for notifications",
            },
            profilePicture: {
              type: "string",
              description: "URL to profile picture",
            },
            bio: {
              type: "string",
              description: "Short bio about the user",
            },
            preferences: {
              type: "array",
              items: { type: "string" },
              description:
                "Preferred activity types (dining, adventure, cultural, etc)",
            },
          },
          required: ["name", "email"],
        },
        OnboardingOption: {
          type: "object",
          properties: {
            id: { type: "integer" },
            titleId: { type: "integer" },
            step: { type: "integer" },
            category: { type: "string" },
            label: { type: "string" },
          },
        },
        OnboardingTitle: {
          type: "object",
          properties: {
            id: { type: "integer" },
            title: { type: "string" },
          },
        },

        Venue: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string", description: "Name of the venue" },
            area: { type: "string", description: "Area of the venue" },
            category: { type: "string", description: "Category of the venue" },
            vibe: { type: "string", description: "Vibe of the venue" },
            type: {
              type: "string",
              enum: [
                "restaurant",
                "cafe",
                "bar",
                "entertainment",
                "cultural",
                "outdoor",
                "activity",
              ],
              description: "Type of venue",
            },
            address: {
              type: "object",
              description: "Address object with location details",
              properties: {
                street: { type: "string" },
                city: { type: "string" },
                state: { type: "string" },
                postalCode: { type: "string" },
                coordinates: {
                  type: "object",
                  properties: {
                    latitude: { type: "number" },
                    longitude: { type: "number" },
                  },
                },
              },
            },
            description: {
              type: "string",
              description: "Detailed description of the venue",
            },
            photos: {
              type: "array",
              items: { type: "string" },
              description: "Photo URLs of the venue",
            },
            rating: {
              type: "number",
              description: "Average rating from user reviews",
            },
            specialFeatures: {
              type: "array",
              items: { type: "string" },
              description: "Special venue features",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "Creation timestamp",
            },
          },
          required: ["name"],
        },
        Plan: {
          type: "object",
          properties: {
            id: { type: "integer" },
            title: { type: "string", description: "Title of the plan" },
            description: {
              type: "string",
              description: "Details about the planned activities",
            },
            venueId: {
              type: "integer",
              description: "Primary venue for the activity",
            },
            scheduledTime: {
              type: "string",
              format: "date-time",
              description: "Planned date and time",
            },
            activityType: {
              type: "string",
              enum: [
                "dining",
                "adventure",
                "cultural",
                "entertainment",
                "outdoor",
              ],
              description: "Type of activity",
            },
            privacyLevel: {
              type: "string",
              enum: ["private", "friends", "public"],
              description: "Who can see this plan",
            },
            notes: {
              type: "string",
              description: "Personal notes or special arrangements",
            },
            reservationStatus: {
              type: "string",
              enum: ["none", "pending", "confirmed"],
              description: "Venue reservation status",
            },
          },
          required: ["title", "venueId", "scheduledTime", "activityType"],
        },
        Calendar: {
          type: "object",
          properties: {
            id: { type: "integer" },
            userId: { type: "integer" },
          },
        },
        Favorite: {
          type: "object",
          properties: {
            id: { type: "integer" },
            collectionId: { type: "integer" },
            venueId: { type: "integer" },
            title: { type: "string" },
          },
        },
        Collection: {
          type: "object",
          properties: {
            id: { type: "integer", description: "Collection ID" },
            venueId: {
              type: "integer",
              description: "ID of the venue associated with this collection",
            },
            createdAt: {
              type: "string",
              format: "date-time",
              description: "When the collection was created",
            },
            venue: {
              type: "object",
              description: "Venue details",
              properties: {
                id: { type: "integer" },
                name: { type: "string" },
                area: { type: "string" },
                category: { type: "string" },
                vibe: { type: "string" },
                address: { type: "string" },
                description: { type: "string" },
                images: { type: "string" },
                rating: { type: "number" },
              },
            },
            favorites: {
              type: "array",
              description: "List of favorites associated with this collection",
              items: {
                type: "object",
                properties: {
                  id: { type: "integer" },
                  userId: { type: "integer" },
                  collectionId: { type: "integer" },
                  title: { type: "string" },
                  createdAt: { type: "string", format: "date-time" },
                  user: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      name: { type: "string" },
                      email: { type: "string" },
                    },
                  },
                },
              },
            },
          },
          required: ["id", "venueId"],
        },
        Review: {
          type: "object",
          properties: {
            id: { type: "integer" },
            planId: { type: "integer" },
            venueId: { type: "integer" },
            rating: { type: "integer" },
            comment: { type: "string" },
          },
        },
        UserPreferences: {
          type: "object",
          properties: {
            id: { type: "integer" },
            userId: { type: "integer" },
            relationStatus: {
              type: "string",
              enum: ["SINGLE", "CUFFED", "SOMEWHERE_BETWEEN"],
              description: "Current relationship status",
            },
            vibes: {
              type: "array",
              items: { type: "integer" },
              description: "Array of vibe option IDs",
              example: [1, 2],
            },
            activities: {
              type: "array",
              items: { type: "integer" },
              description: "Array of activity option IDs",
              example: [3, 4],
            },
            avoidPreference: {
              type: "array",
              items: { type: "integer" },
              description: "Array of options to avoid",
              example: [5],
            },
            feelingExtra: {
              type: "boolean",
              description: "Whether user wants to feel extra",
              example: true,
            },
            favouriteArea: {
              oneOf: [
                { type: "array", items: { type: "integer" } },
                { type: "string" },
              ],
              description: "Preferred area/location option IDs or string",
              example: [30, 31],
            },
            dietaryNeed: {
              oneOf: [
                { type: "array", items: { type: "integer" } },
                { type: "string" },
              ],
              description: "Dietary requirements option IDs or string",
              example: [36, 35],
            },
            specialFeature: {
              oneOf: [
                { type: "array", items: { type: "integer" } },
                { type: "string" },
              ],
              description: "Special feature preferences option IDs or string",
              example: [39, 40],
            },
            otherNotes: {
              type: "string",
              description: "Additional notes or preferences",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            options: {
              type: "array",
              items: { $ref: "#/components/schemas/OnboardingOption" },
              description: "Related onboarding options",
            },
          },
        },
      },
    },
    tags: [
      { name: "Auth", description: "Authentication" },
      { name: "User", description: "User APIs" },
      { name: "Admin", description: "Admin APIs" },
      { name: "Plans", description: "Plan related APIs" },
      { name: "Venues", description: "Venue discovery and management" },
      { name: "Calendar", description: "Calendar APIs" },
      { name: "Favorites", description: "Favorites and collections" },
      { name: "Reviews", description: "Reviews" },
      { name: "Preferences", description: "User preferences" },
      { name: "Collections", description: "Venue collections management" },
      { name: "Onboarding", description: "Onboarding options" },
    ],
    paths: {
      "/api/venues": {
        get: {
          tags: ["Venues"],
          summary: "Get all venues",
          description: "Retrieve a list of all available venues",
          responses: {
            200: {
              description: "List of venues",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Venue" },
                  },
                },
              },
            },
          },
        },
      },
      "/api/venues/{id}": {
        get: {
          tags: ["Venues"],
          summary: "Get venue by ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Venue ID",
            },
          ],
          responses: {
            200: {
              description: "Venue details",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Venue" },
                },
              },
            },
            404: { description: "Venue not found" },
          },
        },
      },
      // ========== AUTHENTICATION (User) ==========
      "/api/users/register": {
        post: {
          tags: ["Auth"],
          summary: "Register a new user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "password", "mobile"],
                  properties: {
                    name: {
                      type: "string",
                      description: "Your display name on the platform",
                      example: "abc",
                    },
                    email: {
                      type: "string",
                      format: "email",
                      description:
                        "Email for account verification and notifications",
                      example: "abc@example.com",
                    },
                    password: {
                      type: "string",
                      format: "password",
                      description:
                        "Secure password (min 8 characters, include numbers and special chars)",
                      minLength: 8,
                      example: "abc12345",
                    },
                    mobile: {
                      type: "string",
                      description:
                        "Mobile number for venue confirmations and notifications",
                      pattern: "^\\+?[1-9]\\d{1,14}$",
                      example: "+1234567890",
                    },
                    profilePicture: {
                      type: "string",
                      format: "uri",
                      description: "URL to your profile picture (optional)",
                      example: "https://example.com/photos/profile.jpg",
                    },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "User registered" },
            400: { description: "Bad request" },
          },
        },
      },
      "/api/users/login": {
        post: {
          tags: ["Auth"],
          summary: "Sign in to your account",
          description: "Access your profile and saved preferences",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                      description: "Your registered email address",
                      example: "abc@example.com",
                    },
                    password: {
                      type: "string",
                      format: "password",
                      description: "Your account password",
                      minLength: 8,
                      example: "abc12345",
                    },
                    rememberMe: {
                      type: "boolean",
                      description: "Keep me logged in on this device",
                      default: false,
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Login successful" },
            400: { description: "Invalid credentials" },
          },
        },
      },
      "/api/users/logout": {
        post: {
          tags: ["Auth"],
          summary: "Logout user",
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: "Logout successful" },
            401: { description: "Unauthorized" },
          },
        },
      },

      // ========== OTP VERIFICATION & PASSWORD RESET ==========
      "/api/otp/send": {
        post: {
          tags: ["Auth"],
          summary: "Send OTP for password reset",
          description:
            "Send a 6-digit OTP to the user's email for password reset. OTP expires in 10 minutes.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                      description: "User's registered email address",
                      example: "abc@example.com",
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "OTP sent successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: {
                        type: "string",
                        example: "OTP sent successfully",
                      },
                      otp: {
                        type: "string",
                        description:
                          "OTP code (only shown in development mode)",
                        example: "123456",
                      },
                      expiresIn: { type: "string", example: "10 minutes" },
                    },
                  },
                },
              },
            },
            400: { description: "Bad request - email is required" },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/otp/verify": {
        post: {
          tags: ["Auth"],
          summary: "Verify OTP",
          description: "Verify the OTP code sent to the user's email",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "otp"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                      description: "User's registered email address",
                      example: "abc@example.com",
                    },
                    otp: {
                      type: "string",
                      description: "6-digit OTP code",
                      example: "123456",
                      pattern: "^[0-9]{6}$",
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "OTP verified successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: {
                        type: "string",
                        example: "OTP verified successfully",
                      },
                      verified: { type: "boolean", example: true },
                    },
                  },
                },
              },
            },
            400: {
              description: "Invalid or expired OTP",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      error: {
                        type: "string",
                        example: "Invalid or expired OTP",
                      },
                    },
                  },
                },
              },
            },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/otp/reset-password": {
        post: {
          tags: ["Auth"],
          summary: "Reset password with OTP",
          description:
            "Reset user password using verified OTP. The OTP must be verified first.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "otp", "newPassword"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                      description: "User's registered email address",
                      example: "user@example.com",
                    },
                    otp: {
                      type: "string",
                      description: "6-digit OTP code",
                      example: "123456",
                      pattern: "^[0-9]{6}$",
                    },
                    newPassword: {
                      type: "string",
                      format: "password",
                      description: "New password (minimum 6 characters)",
                      minLength: 6,
                      example: "newSecurePassword123",
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "Password reset successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: {
                        type: "string",
                        example: "Password reset successfully",
                      },
                    },
                  },
                },
              },
            },
            400: {
              description: "Bad request",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      error: {
                        type: "string",
                        example: "Invalid or expired OTP",
                      },
                    },
                  },
                },
              },
            },
            404: { description: "User not found" },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/otp/resend": {
        post: {
          tags: ["Auth"],
          summary: "Resend OTP",
          description:
            "Resend a new OTP code to the user's email. Previous unused OTPs will be invalidated.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email"],
                  properties: {
                    email: {
                      type: "string",
                      format: "email",
                      description: "User's registered email address",
                      example: "user@example.com",
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "OTP resent successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: {
                        type: "string",
                        example: "OTP resent successfully",
                      },
                      otp: {
                        type: "string",
                        description:
                          "OTP code (only shown in development mode)",
                        example: "654321",
                      },
                      expiresIn: { type: "string", example: "10 minutes" },
                    },
                  },
                },
              },
            },
            400: { description: "Bad request - email is required" },
            500: { description: "Internal server error" },
          },
        },
      },

      // ========== USER MANAGEMENT ==========
      "/api/users": {
        get: {
          tags: ["User"],
          summary: "Get all users",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/User" },
                  },
                },
              },
            },
            401: { description: "Unauthorized" },
          },
        },
      },
      // ========== Plans ==========
      "/api/plans": {
        post: {
          tags: ["Plans"],
          summary: "Create new plan",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "venueId"],
                  properties: {
                    title: { type: "string", example: "Dinner date" },
                    venueId: { type: "integer", example: 4 },
                    description: { type: "string", example: "miladys" },
                    activityType: {
                      type: "string",
                      enum: ["dining", "activity", "entertainment", "outdoor"],
                    },
                    notes: { type: "Something extra to add on" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Plan created" },
            400: { description: "Invalid plan data" },
            401: { description: "Authentication required" },
          },
        },
        get: {
          tags: ["Plans"],
          summary: "List all plans",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of plans",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Plan" },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/plans/{id}": {
        get: {
          tags: ["Plans"],
          summary: "Get plan details",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Plan details",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Plan" },
                },
              },
            },
            401: { description: "Authentication required" },
            404: { description: "Plan not found" },
          },
        },
        put: {
          tags: ["Plans"],
          summary: "Update plan",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    activityType: {
                      type: "string",
                      enum: ["dining", "activity", "entertainment", "outdoor"],
                    },
                    notes: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Plan updated" },
            401: { description: "Authentication required" },
            404: { description: "Plan not found" },
          },
        },
        delete: {
          tags: ["Plans"],
          summary: "Delete plan",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Plan deleted" },
            401: { description: "Authentication required" },
            404: { description: "Plan not found" },
          },
        },
      },

      // ========== Calendar APIs ==========
      "/api/calendars": {
        post: {
          tags: ["Calendar"],
          summary: "Create calendar entry",
          description: "Add a new entry to your calendar",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "planId", "scheduledTime"],
                  properties: {
                    title: {
                      type: "string",
                      description: "Title of the scheduled event",
                      example: "Dinner at soho",
                    },
                    planId: {
                      type: "integer",
                      description: "ID of the associated plan",
                      example: 123,
                    },
                    date: {
                      type: "string",
                      format: "date-time",
                      description: "When the date is scheduled for",
                      example: "2025-11-03T19:00:00Z",
                    },
                    notes: {
                      type: "string",
                      description: "Additional notes for the date",
                      example: "Remember to confirm reservation",
                    },
                  },
                },
              },
            },
          },
          responses: {
            201: {
              description: "Calendar entry created",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      title: { type: "string" },
                      date: { type: "string", format: "date-time" },
                      plan: { $ref: "#/components/schemas/Plan" },
                    },
                  },
                },
              },
            },
            400: { description: "Invalid calendar data" },
            401: { description: "Authentication required" },
          },
        },
        get: {
          tags: ["Calendar"],
          summary: "List your calendar entries",
          description: "View all your scheduled dates",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of calendar entries",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        title: { type: "string" },
                        date: { type: "string", format: "date-time" },
                        plan: { $ref: "#/components/schemas/Plan" },
                      },
                    },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/calendars/{id}": {
        get: {
          tags: ["Calendar"],
          summary: "Get calendar entry details",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Calendar entry details",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      title: { type: "string" },
                      date: { type: "string", format: "date-time" },
                      plan: { $ref: "#/components/schemas/Plan" },
                    },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
            404: { description: "Calendar entry not found" },
          },
        },
        put: {
          tags: ["Calendar"],
          summary: "Update calendar entry",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    date: { type: "string", format: "date-time" },
                    notes: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Calendar entry updated" },
            401: { description: "Authentication required" },
            404: { description: "Calendar entry not found" },
          },
        },
        delete: {
          tags: ["Calendar"],
          summary: "Delete calendar entry",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Calendar entry deleted" },
            401: { description: "Authentication required" },
            404: { description: "Calendar entry not found" },
          },
        },
      },

      // ========== Favorites ==========
      "/api/favorites": {
        // ========== Venues ==========
        "/api/venues": {
          post: {
            tags: ["Venues"],
            summary: "Create a new venue",
            security: [{ bearerAuth: [] }],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Venue" },
                },
              },
            },
            responses: {
              201: {
                description: "Venue created",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Venue" },
                  },
                },
              },
              400: { description: "Invalid request" },
              401: { description: "Authentication required" },
            },
          },
          get: {
            tags: ["Venues"],
            summary: "List venues",
            description: "Search and list available venues",
            responses: {
              200: {
                description: "List of venues",
                content: {
                  "application/json": {
                    schema: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Venue" },
                    },
                  },
                },
              },
            },
          },
        },
        "/api/venues/{id}": {
          get: {
            tags: ["Venues"],
            summary: "Get venue by ID",
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Venue details",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Venue" },
                  },
                },
              },
              404: { description: "Venue not found" },
            },
          },
          put: {
            tags: ["Venues"],
            summary: "Update venue",
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Venue" },
                },
              },
            },
            responses: {
              200: { description: "Venue updated" },
              400: { description: "Invalid request" },
              404: { description: "Venue not found" },
            },
          },
          delete: {
            tags: ["Venues"],
            summary: "Delete venue",
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: { description: "Venue deleted" },
              404: { description: "Venue not found" },
            },
          },
        },
        post: {
          tags: ["Favorites"],
          summary: "Add to favorites",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    collectionId: { type: "integer" },
                    venueId: { type: "integer" },
                    planId: { type: "integer" },
                    title: { type: "string" },
                  },
                  oneOf: [
                    { required: ["collectionId"] },
                    { required: ["venueId"] },
                    { required: ["planId"] },
                  ],
                },
              },
            },
          },
          responses: {
            201: { description: "Added to favorites" },
            400: { description: "Invalid request" },
            401: { description: "Authentication required" },
            409: { description: "Already in favorites" },
          },
        },
        get: {
          tags: ["Favorites"],
          summary: "List favorites",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of favorites",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        title: { type: "string" },
                        collection: {
                          type: "object",
                          properties: {
                            id: { type: "integer" },
                            venue: { type: "object" },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/favorites/{id}": {
        delete: {
          tags: ["Favorites"],
          summary: "Remove from favorites",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Removed from favorites" },
            401: { description: "Authentication required" },
            404: { description: "Favorite not found" },
          },
        },
      },
      "/api/favorites/collections": {
        get: {
          tags: ["Favorites"],
          summary: "List collections",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of collections",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        venue: { type: "object" },
                        favorites: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              id: { type: "integer" },
                              title: { type: "string" },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
          },
        },
      },
      "/api/favorites/collections/{id}": {
        get: {
          tags: ["Favorites"],
          summary: "Get collection details",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Collection details",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      id: { type: "integer" },
                      venue: { type: "object" },
                      favorites: {
                        type: "array",
                        items: {
                          type: "object",
                          properties: {
                            id: { type: "integer" },
                            title: { type: "string" },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            401: { description: "Authentication required" },
            404: { description: "Collection not found" },
          },
        },
      },

      // ========== COLLECTIONS ==========
      "/api/collections": {
        post: {
          tags: ["Collections"],
          summary: "Create a new collection",
          description: "Create a new collection for a venue",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["venueId"],
                  properties: {
                    venueId: {
                      type: "integer",
                      description: "ID of the venue to create a collection for",
                      example: 1,
                    },
                  },
                },
              },
            },
          },
          responses: {
            201: {
              description: "Collection created successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      collection: { $ref: "#/components/schemas/Collection" },
                    },
                  },
                },
              },
            },
            400: { description: "Bad request - venueId is required" },
            404: { description: "Venue not found" },
            409: { description: "Collection already exists for this venue" },
            500: { description: "Internal server error" },
          },
        },
        get: {
          tags: ["Collections"],
          summary: "Get all collections",
          description:
            "Retrieve a list of all collections with venue and favorites information",
          responses: {
            200: {
              description: "List of collections",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Collection" },
                  },
                },
              },
            },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/collections/venue/{venueId}": {
        get: {
          tags: ["Collections"],
          summary: "Get collections by venue ID",
          description: "Retrieve all collections for a specific venue",
          parameters: [
            {
              in: "path",
              name: "venueId",
              required: true,
              schema: { type: "integer" },
              description: "Venue ID",
            },
          ],
          responses: {
            200: {
              description: "List of collections for the venue",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Collection" },
                  },
                },
              },
            },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/collections/{id}": {
        get: {
          tags: ["Collections"],
          summary: "Get collection by ID",
          description: "Retrieve a specific collection by its ID",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Collection ID",
            },
          ],
          responses: {
            200: {
              description: "Collection details",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Collection" },
                },
              },
            },
            404: { description: "Collection not found" },
            500: { description: "Internal server error" },
          },
        },
        put: {
          tags: ["Collections"],
          summary: "Update collection",
          description: "Update a collection's venue association",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Collection ID",
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["venueId"],
                  properties: {
                    venueId: {
                      type: "integer",
                      description:
                        "New venue ID to associate with the collection",
                      example: 2,
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "Collection updated successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      collection: { $ref: "#/components/schemas/Collection" },
                    },
                  },
                },
              },
            },
            400: { description: "Bad request - venueId is required" },
            404: { description: "Collection or venue not found" },
            409: {
              description: "Another collection already exists for this venue",
            },
            500: { description: "Internal server error" },
          },
        },
        delete: {
          tags: ["Collections"],
          summary: "Delete collection",
          description:
            "Delete a collection. Cannot delete if it has associated favorites",
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Collection ID",
            },
          ],
          responses: {
            200: {
              description: "Collection deleted successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                    },
                  },
                },
              },
            },
            400: {
              description: "Cannot delete collection with existing favorites",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      error: { type: "string" },
                      favoritesCount: { type: "integer" },
                    },
                  },
                },
              },
            },
            404: { description: "Collection not found" },
            500: { description: "Internal server error" },
          },
        },
      },

      // ========== Reviews ==========
      "/api/reviews": {
        post: {
          tags: ["Reviews"],
          summary: "Create review",
          description: "Share your experience about a venue or plan",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["rating", "content"],
                  properties: {
                    venueId: {
                      type: "integer",
                      description: "ID of the venue being reviewed",
                    },
                    planId: {
                      type: "integer",
                      description: "ID of the date plan being reviewed",
                    },
                    rating: {
                      type: "integer",
                      minimum: 1,
                      maximum: 5,
                      description: "Rating from 1 to 5 stars",
                      example: 5,
                    },
                    content: {
                      type: "string",
                      description: "Your review and experience",
                      example:
                        "Perfect spot for a romantic evening. Great ambiance and service!",
                    },
                    photos: {
                      type: "array",
                      items: {
                        type: "string",
                        format: "uri",
                      },
                      description: "Photos from your experience",
                    },
                    tags: {
                      type: "array",
                      items: {
                        type: "string",
                        enum: [
                          "romantic",
                          "cozy",
                          "lively",
                          "quiet",
                          "elegant",
                          "casual",
                        ],
                      },
                      description: "Tags describing the atmosphere",
                    },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Review created successfully" },
            400: { description: "Invalid review data" },
            401: { description: "Authentication required" },
          },
        },
        get: {
          tags: ["Reviews"],
          summary: "List reviews",
          description: "Get reviews for venues and date plans",
          parameters: [
            {
              in: "query",
              name: "venueId",
              schema: { type: "integer" },
              description: "Filter by venue",
            },
            {
              in: "query",
              name: "planId",
              schema: { type: "integer" },
              description: "Filter by date plan",
            },
            {
              in: "query",
              name: "rating",
              schema: { type: "integer", minimum: 1, maximum: 5 },
              description: "Filter by rating",
            },
          ],
          responses: {
            200: {
              description: "List of reviews",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        id: { type: "integer" },
                        rating: { type: "integer" },
                        content: { type: "string" },
                        createdAt: { type: "string", format: "date-time" },
                        user: { $ref: "#/components/schemas/User" },
                        venue: { type: "object" },
                        plan: { $ref: "#/components/schemas/Plan" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/reviews/{id}": {
        delete: {
          tags: ["Reviews"],
          summary: "Delete a review",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Review deleted" },
            401: { description: "Authentication required" },
            403: { description: "Not allowed to delete this review" },
            404: { description: "Review not found" },
          },
        },
      },
      // ========== ADMIN APIs ==========
      "/api/admin/register": {
        post: {
          tags: ["Admin"],
          summary: "Register a new admin",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", example: "admin@example.com" },

                    password: { type: "string", example: "admin12345" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Admin registered" },
            400: { description: "Bad request" },
          },
        },
      },
      "/api/admin/login": {
        post: {
          tags: ["Admin"],
          summary: "Login admin",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", example: "admin@example.com" },
                    password: { type: "string", example: "admin12345" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Login successful" },
            400: { description: "Invalid credentials" },
          },
        },
      },
      // ========== Admin APIs ==========
      "/api/admin/onboarding/titles": {
        get: {
          tags: ["Admin"],
          summary: "List all onboarding titles",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of titles",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/OnboardingTitle" },
                  },
                },
              },
            },
            401: { description: "Admin authentication required" },
          },
        },
        post: {
          tags: ["Admin"],
          summary: "Create onboarding title",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title"],
                  properties: {
                    title: { type: "string", example: "newTitle" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Title created" },
            401: { description: "Admin authentication required" },
          },
        },
      },
      "/api/admin/onboarding/options": {
        get: {
          tags: ["Admin"],
          summary: "List all onboarding options",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of options",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/OnboardingOption" },
                  },
                },
              },
            },
            401: { description: "Admin authentication required" },
          },
        },
        post: {
          tags: ["Admin"],
          summary: "Create onboarding option",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["titleId", "step", "category", "label"],
                  properties: {
                    titleId: { type: "integer", example: 1 },
                    step: { type: "integer", example: 1 },
                    category: { type: "string", example: "newCategory" },
                    label: { type: "string", example: "newLabel" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Option created" },
            401: { description: "Admin authentication required" },
            404: { description: "Title not found" },
          },
        },
      },
      "/api/admin/onboarding/options/{id}": {
        delete: {
          tags: ["Admin"],
          summary: "Delete onboarding option",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Option deleted" },
            401: { description: "Admin authentication required" },
            404: { description: "Option not found" },
          },
        },
      },

      "/api/admin/venues": {
        post: {
          tags: ["Admin"],
          summary: "Add new dating venue",
          description:
            "Allows an admin to create a new restaurant/dating venue",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Venue" },
                example: {
                  id: 1,
                  name: "Car inn",
                  description:
                    "One of NYC's oldest bars filled with eccentric memorabilia and historic charm",
                  type: "restaurant",
                  address: {
                    street: "326 Spring St",
                    city: "New York",
                    state: "NY USA",
                    postalCode: "10013",
                    coordinates: {
                      latitude: 19.076,
                      longitude: 72.8777,
                    },
                  },
                  photos: [
                    "https://example.com/images/sunset1.jpg",
                    "https://example.com/images/sunset2.jpg",
                  ],
                  rating: 4.7,
                  specialFeatures: ["Rooftop views", "Live Entertainment"],
                },
              },
            },
          },
          responses: {
            201: {
              description: "Venue created",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Venue" },
                  example: {
                    id: 1,
                    name: "Car inn",
                    area: "brooklyn",
                    category: "activities",
                    vibe: "coffee meetups",
                    description: "Best for xyz",
                    type: "restaurant",
                    address: {
                      street: "326 Spring St",
                      city: "New York",
                      state: "NY USA",
                      postalCode: "10023",
                      coordinates: {
                        latitude: 19.076,
                        longitude: 72.8777,
                      },
                    },
                    photos: [
                      "https://example.com/images/sunset1.jpg",
                      "https://example.com/images/sunset2.jpg",
                    ],
                    rating: 4.7,
                    specialFeatures: ["Rooftop views", "Live Entertainment"],
                  },
                },
              },
            },
            401: { description: "Admin authentication required" },
          },
        },
        get: {
          tags: ["Admin"],
          summary: "List all venues",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "List of venues",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/Venue" },
                  },
                },
              },
            },
            401: { description: "Admin authentication required" },
          },
        },
      },
      "/api/admin/venues/{id}": {
        put: {
          tags: ["Admin"],
          summary: "Update venue",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Venue" },
              },
            },
          },
          responses: {
            200: { description: "Venue updated" },
            401: { description: "Admin authentication required" },
            404: { description: "Venue not found" },
          },
        },
        delete: {
          tags: ["Admin"],
          summary: "Remove venue",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Venue removed" },
            401: { description: "Admin authentication required" },
            404: { description: "Venue not found" },
          },
        },
      },
      "/api/admin/featured-plans": {
        post: {
          tags: ["Admin"],
          summary: "Create featured date plan",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  allOf: [
                    { $ref: "#/components/schemas/Plan" },
                    {
                      type: "object",
                      properties: {
                        featuredUntil: {
                          type: "string",
                          format: "date-time",
                          description: "How long to feature this plan",
                        },
                        specialOffer: {
                          type: "string",
                          description: "Special package or offer details",
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
          responses: {
            201: { description: "Featured plan created" },
            401: { description: "Admin authentication required" },
          },
        },
      },

      "/api/users/{id}": {
        get: {
          tags: ["User"],
          summary: "Get user by ID",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/User" },
                },
              },
            },
            401: { description: "Unauthorized" },
            404: { description: "Not found" },
          },
        },
        put: {
          tags: ["User"],
          summary: "Update user",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    email: { type: "string" },
                    mobile: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Updated" },
            401: { description: "Unauthorized" },
            404: { description: "Not found" },
          },
        },
        delete: {
          tags: ["User"],
          summary: "Delete user",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: { description: "Deleted" },
            401: { description: "Unauthorized" },
            404: { description: "Not found" },
          },
        },
      },

      // ========== ONBOARDING (User) ==========
      "/api/onboarding": {
        get: {
          tags: ["Onboarding"],
          summary: "Get all onboarding options",
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/OnboardingOption" },
                  },
                },
              },
            },
          },
        },
      },

      // ========== USER PREFERENCES ==========
      "/api/preferences": {
        post: {
          tags: ["Preferences"],
          summary: "Create or update user preferences",
          description:
            "Set or update your dating preferences including relation status, vibes, activities, and other preferences",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    relationStatus: {
                      type: "string",
                      enum: ["SINGLE", "CUFFED", "SOMEWHERE_BETWEEN"],
                      description: "Current relationship status",
                      example: "SINGLE",
                    },
                    vibes: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Array of vibe option IDs",
                      example: [354, 355],
                    },
                    activities: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Array of activity option IDs",
                      example: [359, 360],
                    },
                    avoidPreference: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Array of options to avoid",
                      example: [370],
                    },
                    feelingExtra: {
                      type: "boolean",
                      description: "Whether user wants to feel extra",
                      example: true,
                    },
                    favouriteArea: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Preferred area/location",
                      example: [379, 380],
                    },
                    dietaryNeed: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Add diateryNeeds",
                      example: [384, 385],
                    },
                    specialFeature: {
                      type: "array",
                      items: { type: "integer" },
                      description: "Add Special Features",
                      example: [387, 388],
                    },
                    otherNotes: {
                      type: "string",
                      description: "Additional notes or preferences",
                    },
                    selectedOptionIds: {
                      type: "array",
                      items: { type: "integer" },
                      description:
                        "Array of OnboardingOption IDs to associate with preferences",
                      example: [
                        354, 355, 384, 385, 388, 387, 370, 360, 359, 379, 380,
                      ],
                    },
                  },
                },
              },
            },
          },
          responses: {
            200: {
              description: "Preferences updated successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      preferences: {
                        $ref: "#/components/schemas/UserPreferences",
                      },
                    },
                  },
                },
              },
            },
            201: {
              description: "Preferences created successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                      preferences: {
                        $ref: "#/components/schemas/UserPreferences",
                      },
                    },
                  },
                },
              },
            },
            400: { description: "Bad request - invalid data format" },
            401: { description: "Unauthorized" },
            500: { description: "Internal server error" },
          },
        },
      },
      "/api/preferences/me": {
        get: {
          tags: ["Preferences"],
          summary: "Get my preferences",
          description: "Retrieve the current user's preferences",
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/UserPreferences" },
                },
              },
            },
            401: { description: "Unauthorized" },
            404: { description: "Preferences not found" },
            500: { description: "Internal server error" },
          },
        },
      },

      //   // ========== Date Plans ==========
      //   "/api/plans": {
      //     post: {
      //       tags: ["Date Planning"],
      //       summary: "Create a new date plan",
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               required: ["title", "venueId", "dateTime", "activityType"],
      //               properties: {
      //                 title: {
      //                   type: "string",
      //                   description: "Title for your date plan",
      //                   example: "Romantic Italian Dinner",
      //                 },
      //                 venueId: {
      //                   type: "integer",
      //                   description: "ID of the selected venue",
      //                   example: 123,
      //                 },
      //                 dateTime: {
      //                   type: "string",
      //                   format: "date-time",
      //                   description: "When the date is planned for",
      //                   example: "2025-11-10T19:00:00Z",
      //                 },
      //                 activityType: {
      //                   type: "string",
      //                   enum: [
      //                     "dining",
      //                     "adventure",
      //                     "cultural",
      //                     "entertainment",
      //                     "outdoor",
      //                   ],
      //                   description: "Type of date activity",
      //                   example: "dining",
      //                 },
      //                 description: {
      //                   type: "string",
      //                   description:
      //                     "Additional details about the planned date",
      //                   example: "Candlelit dinner at the chef's table",
      //                 },
      //                 privacyLevel: {
      //                   type: "string",
      //                   enum: ["private", "friends", "public"],
      //                   description: "Who can see this plan",
      //                   default: "private",
      //                   example: "private",
      //                 },
      //                 budget: {
      //                   type: "string",
      //                   enum: ["budget-friendly", "moderate", "luxury"],
      //                   description: "Expected budget range",
      //                   example: "moderate",
      //                 },
      //                 notes: {
      //                   type: "string",
      //                   description:
      //                     "Personal notes about reservations, dress code, etc",
      //                   example:
      //                     "Reserve window table, smart casual dress code",
      //                 },
      //                 specialRequests: {
      //                   type: "array",
      //                   items: { type: "string" },
      //                   description: "Special arrangements or requests",
      //                   example: ["Champagne on arrival", "Birthday cake"],
      //                 },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Plan" },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         400: { description: "Bad request" },
      //       },
      //     },
      //     get: {
      //       tags: ["Plans"],
      //       summary: "List plans",
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Plan" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //     },
      //   },
      //   "/api/plans/{id}": {
      //     get: {
      //       tags: ["Plans"],
      //       summary: "Get plan by ID",
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: { $ref: "#/components/schemas/Plan" },
      //             },
      //           },
      //         },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     put: {
      //       tags: ["Plans"],
      //       summary: "Update plan",
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Plan" },
      //           },
      //         },
      //       },
      //       responses: {
      //         200: { description: "Updated" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     delete: {
      //       tags: ["Plans"],
      //       summary: "Delete plan",
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      //   // ========== CALENDARS (User) ==========
      //   "/api/calendars": {
      //     post: {
      //       tags: ["Calendars"],
      //       summary: "Create calendar",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Calendar" },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //     get: {
      //       tags: ["Calendar"],
      //       summary: "View all your scheduled dates",
      //       security: [{ bearerAuth: [] }],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Calendar" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //   },
      //   "/api/calendars/{id}": {
      //     get: {
      //       tags: ["Calendars"],
      //       summary: "Get calendar by ID",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: { $ref: "#/components/schemas/Calendar" },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     put: {
      //       tags: ["Calendars"],
      //       summary: "Update calendar",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Calendar" },
      //           },
      //         },
      //       },
      //       responses: {
      //         200: { description: "Updated" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     delete: {
      //       tags: ["Calendars"],
      //       summary: "Delete calendar",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      //   // ========== FAVORITES (User) ==========
      //   "/api/favorites/collections": {
      //     get: {
      //       tags: ["Favorites"],
      //       summary: "List collections",
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Collection" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //     },
      //   },
      //   "/api/favorites/collections/{id}": {
      //     get: {
      //       tags: ["Favorites"],
      //       summary: "Get collection by ID",
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: { $ref: "#/components/schemas/Collection" },
      //             },
      //           },
      //         },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },
      //   "/api/favorites": {
      //     post: {
      //       tags: ["Dating Spots & Collections"],
      //       summary: "Save a favorite dating spot or experience",
      //       description:
      //         "Add a venue, planned date, or curated collection to your favorites for quick access and future planning.",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               properties: {
      //                 collectionId: {
      //                   type: "integer",
      //                   description: "ID of an existing collection to favorite",
      //                 },
      //                 venueId: {
      //                   type: "integer",
      //                   description:
      //                     "ID of a venue to favorite (will create/find collection)",
      //                 },
      //                 planId: {
      //                   type: "integer",
      //                   description:
      //                     "ID of a plan to favorite (will use plan's venue and title)",
      //                 },
      //                 title: {
      //                   type: "string",
      //                   description:
      //                     "Optional custom title (defaults to plan title when using planId)",
      //                 },
      //               },
      //               oneOf: [
      //                 { required: ["collectionId"] },
      //                 { required: ["venueId"] },
      //                 { required: ["planId"] },
      //               ],
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //     get: {
      //       tags: ["Favorites"],
      //       summary: "List my favorites",
      //       security: [{ bearerAuth: [] }],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Favorite" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //   },
      //   "/api/favorites/{id}": {
      //     delete: {
      //       tags: ["Favorites"],
      //       summary: "Remove favorite",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      //   // ========== REVIEWS (User) ==========
      //   "/api/reviews": {
      //     post: {
      //       tags: ["Reviews"],
      //       summary: "Create review",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               properties: {
      //                 planId: { type: "integer" },
      //                 venueId: { type: "integer" },
      //                 rating: { type: "integer" },
      //                 comment: { type: "string" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //     get: {
      //       tags: ["Reviews"],
      //       summary: "List reviews",
      //       parameters: [
      //         {
      //           in: "query",
      //           name: "planId",
      //           schema: { type: "integer" },
      //         },
      //         {
      //           in: "query",
      //           name: "venueId",
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Review" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //     },
      //   },
      //   "/api/reviews/{id}": {
      //     delete: {
      //       tags: ["Reviews"],
      //       summary: "Delete review",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      //   // ========== ADMIN: Onboarding Titles ==========
      //   "/api/admin/onboarding/titles": {
      //     get: {
      //       tags: ["Admin"],
      //       summary: "List onboarding titles (admin)",
      //       security: [{ bearerAuth: [] }],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/OnboardingTitle" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //     post: {
      //       tags: ["Admin"],
      //       summary: "Create onboarding title (admin)",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               required: ["title"],
      //               properties: {
      //                 title: { type: "string" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //   },
      //   "/api/admin/onboarding/titles/{id}": {
      //     put: {
      //       tags: ["Admin"],
      //       summary: "Update onboarding title (admin)",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               properties: {
      //                 title: { type: "string" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         200: { description: "Updated" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     delete: {
      //       tags: ["Admin"],
      //       summary: "Delete onboarding title (admin)",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      //   // ========== ADMIN: Onboarding Options ==========
      //   "/api/admin/onboarding/options": {
      //     get: {
      //       tags: ["Admin"],
      //       summary: "List onboarding options (admin)",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "query",
      //           name: "titleId",
      //           schema: { type: "integer" },
      //         },
      //         {
      //           in: "query",
      //           name: "step",
      //           schema: { type: "integer" },
      //         },
      //         {
      //           in: "query",
      //           name: "category",
      //           schema: { type: "string" },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "OK",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/OnboardingOption" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //     post: {
      //       tags: ["Admin"],
      //       summary: "Create onboarding option (admin)",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               required: ["label"],
      //               properties: {
      //                 step: { type: "integer", example: 1 },
      //                 category: { type: "string", example: "Activities" },
      //                 label: { type: "string", example: "Parks & Nature" },
      //                 titleId: { type: "integer", example: 2 },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Created" },
      //         401: { description: "Unauthorized" },
      //       },
      //     },
      //   },
      //   // ========== ADMIN: Venues ==========
      //   "/api/admin/venues": {
      //     post: {
      //       tags: ["Venue Management"],
      //       summary: "Add new dating venue",
      //       description:
      //         "Add a new venue to the platform with complete details for date planning",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Venue" },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Venue created successfully" },
      //         400: { description: "Invalid venue data" },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //     get: {
      //       tags: ["Venue Management"],
      //       summary: "List all dating venues",
      //       description: "Retrieve all venues with filtering options",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "query",
      //           name: "type",
      //           schema: {
      //             type: "string",
      //             enum: [
      //               "restaurant",
      //               "cafe",
      //               "bar",
      //               "entertainment",
      //               "cultural",
      //               "outdoor",
      //               "activity",
      //             ],
      //           },
      //         },
      //         {
      //           in: "query",
      //           name: "priceRange",
      //           schema: { type: "string", enum: ["$", "$$", "$$$", "$$$$"] },
      //         },
      //       ],
      //       responses: {
      //         200: {
      //           description: "List of venues",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Venue" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //   },
      //   "/api/admin/venues/{id}": {
      //     put: {
      //       tags: ["Venue Management"],
      //       summary: "Update venue details",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: { $ref: "#/components/schemas/Venue" },
      //           },
      //         },
      //       },
      //       responses: {
      //         200: { description: "Venue updated successfully" },
      //         404: { description: "Venue not found" },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //     delete: {
      //       tags: ["Venue Management"],
      //       summary: "Remove venue",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Venue removed successfully" },
      //         404: { description: "Venue not found" },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //   },

      //   // ========== ADMIN: Featured Plans ==========
      //   "/api/admin/featured-plans": {
      //     post: {
      //       tags: ["Date Plan Management"],
      //       summary: "Create featured date plan",
      //       description:
      //         "Add a curated date plan that will be featured to users",
      //       security: [{ bearerAuth: [] }],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               allOf: [
      //                 { $ref: "#/components/schemas/Plan" },
      //                 {
      //                   type: "object",
      //                   properties: {
      //                     featuredUntil: {
      //                       type: "string",
      //                       format: "date-time",
      //                       description: "How long to feature this plan",
      //                     },
      //                     targetPreferences: {
      //                       type: "array",
      //                       items: { type: "string" },
      //                       description: "Types of users this plan is best for",
      //                     },
      //                     specialOffer: {
      //                       type: "string",
      //                       description:
      //                         "Any special deal or package available",
      //                     },
      //                   },
      //                 },
      //               ],
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         201: { description: "Featured plan created successfully" },
      //         400: { description: "Invalid plan data" },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //     get: {
      //       tags: ["Date Plan Management"],
      //       summary: "List featured date plans",
      //       security: [{ bearerAuth: [] }],
      //       responses: {
      //         200: {
      //           description: "List of featured plans",
      //           content: {
      //             "application/json": {
      //               schema: {
      //                 type: "array",
      //                 items: { $ref: "#/components/schemas/Plan" },
      //               },
      //             },
      //           },
      //         },
      //         401: { description: "Unauthorized - Admin access required" },
      //       },
      //     },
      //   },

      //   "/api/admin/onboarding/options/{id}": {
      //     put: {
      //       tags: ["Admin"],
      //       summary: "Update onboarding option (admin)",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       requestBody: {
      //         required: true,
      //         content: {
      //           "application/json": {
      //             schema: {
      //               type: "object",
      //               properties: {
      //                 step: { type: "integer" },
      //                 category: { type: "string" },
      //                 label: { type: "string" },
      //                 titleId: { type: "integer" },
      //               },
      //             },
      //           },
      //         },
      //       },
      //       responses: {
      //         200: { description: "Updated" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //     delete: {
      //       tags: ["Admin"],
      //       summary: "Delete onboarding option (admin)",
      //       security: [{ bearerAuth: [] }],
      //       parameters: [
      //         {
      //           in: "path",
      //           name: "id",
      //           required: true,
      //           schema: { type: "integer" },
      //         },
      //       ],
      //       responses: {
      //         200: { description: "Deleted" },
      //         401: { description: "Unauthorized" },
      //         404: { description: "Not found" },
      //       },
      //     },
      //   },

      // ========== ADMIN: Preferences Management ==========
      "/api/admin/preferences/{id}": {
        get: {
          tags: ["Admin"],
          summary: "Get preferences by ID (admin)",
          description:
            "Admin endpoint to retrieve any user's preferences by preference ID",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Preferences ID",
            },
          ],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/UserPreferences" },
                },
              },
            },
            401: { description: "Unauthorized" },
            404: { description: "Preferences not found" },
            500: { description: "Internal server error" },
          },
        },
        delete: {
          tags: ["Admin"],
          summary: "Delete preferences (admin)",
          description: "Admin endpoint to delete user preferences",
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
              description: "Preferences ID",
            },
          ],
          responses: {
            200: {
              description: "Preferences deleted successfully",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string" },
                    },
                  },
                },
              },
            },
            401: { description: "Unauthorized" },
            404: { description: "Preferences not found" },
            500: { description: "Internal server error" },
          },
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};

export default swaggerJsdoc(specs);
