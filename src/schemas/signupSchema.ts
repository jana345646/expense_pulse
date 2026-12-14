import z from "zod";

export const signupSchema = z
  .object({
    fullName: z

      // we define the type of the data first , as some methods is used with specifc types only , and to be easier with the z.infer method
      // trim to remove the spaces in the beginning and in the end
      .string()
      .min(3, { message: "The name is required" })
      .max(20, { message: "The name must not exceed 20 characters" })
      .trim(),

    email: z
      .string()
      .min(1, { message: "The email is required" })
      .toLowerCase()
      .trim()
      .email(),

    password: z
      .string()
      .min(8, { message: "The password must be at least 8 characters" })

      // regex : it stands for regular expression , we use it to make the code check if the password contain this format or no
      // it must be written in / / , [ - ] this means from to
      // ^ this menas not from this
      .regex(/[A-Z]/, "The password must contain at least one uppercase letter")
      .regex(/[a-z]/, "The password must contain at least one lowercase letter")
      .regex(/[0-9]/, "The password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "The password must contain at least one special character",
      ),

    confirmPassword: z
      .string()
      .min(1, { message: "Please confirm your password" }),
  })

  // refine is a method we use it ti compare two input values , and we write it outside the object to can see all the fields
  // data: is the data returned from the form
  // if the condition returned false it will display the error message
  // path: is the input name that the error message will be displayed bellow it

  .refine((data) => data.password === data.confirmPassword, {
    message: "Please make sure both passwords match",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
