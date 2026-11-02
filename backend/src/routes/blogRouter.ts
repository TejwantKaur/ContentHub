import { Hono } from "hono";
import { Bindings, Variables } from "../prisma/types";
import { verify } from "hono/jwt";
import {createBlogSchema, updateBlogSchema, idSchema} from "@techaura/content-hub-temp"

export const blogRouter = new Hono<{
    Bindings: Bindings,     // c.env.JWT_SECRET
    Variables: Variables
}>();

// fetch all
// 8787/api/v1/blog
blogRouter.get("/", async(c) => {
    try{
        const AllBlogs = await c.get("db").orm.public.Blog
        .all()
        return c.json({ AllBlogs })
    }
    catch (err) { 
        return c.json({ error: "Login Required!" }, 403);
    }
});


// middleware (verify user)
blogRouter.use("/*", async(c, next) => {
	const authHeader = c.req.header("Authorization") || "";
	const token = authHeader.split(" ")[1];
	if (!token) return c.json({ error: "unauthorized - no token - Login Required!" }, 403);

	try{
		const response = await verify(token, c.env.JWT_SECRET, "HS256")
		console.log(response);
        
        if (typeof response.jwt_id !== "string") {
            return c.json({ error: "Login Required!" }, 401);
        }
        c.set("authorId", response.jwt_id);
    } catch {
        return c.json({ error: "Login Required!" }, 401);
    }
    await next();
})


// blog by id
blogRouter.get("/:id", async(c) => {
    const id = idSchema.safeParse(c.req.param("id"));
    if(!id.success) return c.json({ error: "Invalid id - Blog not Found!" }, 403);
    
    try{
        const userBlog = await c.get("db").orm.public.Blog
        .where({ id: id.data })
        .first()

        if (!userBlog) return c.json({ error: "Blog not found" }, 404);

        return c.json({ userBlog })
    }
    catch (err) { 
        console.log(err);
        return c.json({ error: "Something went wrong - Login Required!" }, 500);
    }
});

// create
blogRouter.post("/", async(c) => {
    try{
        const parsedBody = createBlogSchema.safeParse(await c.req.json());
        console.log(parsedBody);
        if(!parsedBody.success) return c.json({ err: "Incorrect input!"}, 400)

        const createBlog = await c.get("db").orm.public.Blog
        .create({
            ...parsedBody.data, // title, content
            authorId: c.get("authorId")
        })

        if(!createBlog) return c.json({ err: "Could'nt Create!"}, 400)
        return c.json({ msge: "Blog Created!", createBlog })
    }
    catch (err) { 
        return c.json({ error: "Login Required!" }, 403);
    }
});

// update
blogRouter.put("/:id", async(c) => {
    try{
        const id = idSchema.safeParse(c.req.param("id"));
        const parsedBody = updateBlogSchema.safeParse(await c.req.json());

        if(!id.success || !parsedBody.success) return c.json({ error: "Invalid input" }, 400);
        
        const userBlog = await c.get("db").orm.public.Blog
        .where({ 
            authorId: c.get("authorId"), 
            id: id.data 
        })
        .update({ ...parsedBody.data  }) // title: body.title, content: body.content

        if(!userBlog) return c.json({ error: "Blog not found" }, 404);
        return c.json({ msge: "Updated!", userBlog })
    }
    catch (err) { 
        return c.json({ error: "Login Required!" }, 403);
    }
});

// delete
blogRouter.delete("/:id", async(c) => {
    const id = idSchema.safeParse(c.req.param("id"));
    if(!id.success) return c.json({ error: "Invalid id" }, 400);

    try{
        const userBlog = await c.get("db").orm.public.Blog
        .where({ authorId: c.get("authorId"), id: id.data }) // can delt only my created posts;
        .delete()
        
        if (!userBlog) return c.json({ msge: "You r not allowed to delete anyone else's Post!"}, 400)
        return c.json({ msge: "Blog Deleted!", id: userBlog.id })
    }
    catch (err) { 
        return c.json({ error: "Login Required!" }, 403);
    }
});

