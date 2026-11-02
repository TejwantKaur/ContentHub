import z from "zod";

const userSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(4),
  name: z.string().optional(),
});

export const signupSchema = userSchema;
export const signinSchema = userSchema.pick({ "username": true, "password": true}) // pick gives us subset!

const blogSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const createBlogSchema = blogSchema;
export const updateBlogSchema = blogSchema.partial() // all are optional pick anyone
  .refine((v) => v.title || v.content,  { message: "nothing to update"}); // if both not present print message;

// backend => signupSchema;
// frontend => signupType;

export const idSchema = z.uuid();
export type SignupType = z.infer<typeof signupSchema>;
export type SigninType = z.infer<typeof signinSchema>;
export type CreateBlogType = z.infer<typeof createBlogSchema>;
export type UpdateBlogType = z.infer<typeof updateBlogSchema>;


// npx tsc -b
// npm login
// npm publish --access public
// techaura: npm123456789