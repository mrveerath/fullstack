import { z } from 'zod';

export const UserFormDetail = z.object({
    fullName: z.string().min(3, "Full name is required"),
    gender: z.enum(["male", "female", "other"], "Please select a gender"),
    bio: z.string().max(250, "Bio should not exceed 250 characters").optional(),
    profession: z.string().min(4, "Profession is required"),
    birthDate: z.string().refine((value) => !isNaN(Date.parse(value)), { message: "Please provide a valid date", path: ["birthDate"] }),
    avatar: z.instanceof(File, "Please upload a avatar image"),
    coverImage: z.instanceof(File, "Please Upload a Cover Image").optional(),
});
export const passwordSchema = z.string().min(8, "Password must be at least 8 characters long").regex(/[A-Z]/, "Password must contain at least one uppercase letter").regex(/[0-9]/, "Password must contain at least one number");



export const RegistrationSchema = z.object({
    userType: z.enum(['reader', 'author'], { required_error: "Please select a user type" }),
    userName: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});


export const loginSchema = z.object({
    userNameOrEmail: z
        .string()
        .min(4, "Username or Email is required")
        .refine((value) => {
            const isEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value);
            const isUsername = /^[a-zA-Z0-9_]{3,}$/.test(value);
            return isEmail || isUsername;
        }, "Enter a valid username or email"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
});







export const educationSchema = z.object({
    educations: z
        .array(
            z.object({
                degree: z.string().min(1, "Degree or qualification is required"),
                institution: z.string().min(1, "Institution name is required"),
                year: z
                    .number()
                    .min(1900, "Year cannot be earlier than 1900")
                    .max(new Date().getFullYear(), "Year cannot be in the future")
                    .int(), // Ensure year is an integer
                description: z
                    .string()
                    .max(500, "Description cannot exceed 500 characters")
                    .optional(), // Optional description field
            })
        )
        .min(1, "At least one education record is required"),
});

export const socialMediaLinksSchema = z.object({
    socialMediaLinks: z.array(
        z.object({
            id: z.string().min(1, "At least one value is required"), // Keep as string for now, but consider UUID or numeric validation
            platform: z.string().min(2, "Platform is required"), // Platform name is required
            url: z.string().url("Invalid URL format"), // Validates the URL format
            icon: z.string().min(1, "Icon is required"), // Ensures the icon is a non-empty string
        })
    ),
});