import { Hono } from "hono";
import { Bindings, Variables } from "../prisma/types";
import { sign } from "hono/jwt";
import { signupSchema, signinSchema } from "@techaura/content-hub-temp";
import bcrypt from "bcryptjs";

export const userRouter = new Hono<{
    Bindings: Bindings,     // c.env.JWT_SECRET
    Variables: Variables    // c.get("db")
}>();


userRouter.post("/signup", async(c) => {
	const body = await c.req.json();
	console.log(body);

	const parsed = signupSchema.safeParse(body);
	if(!parsed.success) return c.json({ msge: "Incorrect Credentials!" }, 400);

	try{
		const hashedPassword = await bcrypt.hash(parsed.data.password, 8);
		const user = await c.get("db").orm.public.User
		.create({ 
			...parsed.data, // name: parsed.data.name, parsed.data.username, parsed.data.password
			password: hashedPassword
		 })  
		const token = await sign({ jwt_id: user.id }, c.env.JWT_SECRET, 'HS256');
		return c.json({ token });
	} 
	catch (e) {
		return c.json({ msge: "U r already registered | Try login" }, 403);
	}
})

userRouter.post("/signin", async(c) => {
	const parsedBody = signinSchema.safeParse(await c.req.json());
	if(!parsedBody.success) return c.json({ msge: "Incorrect Credentials!" }, 400);

	try{
		const user = await c.get("db").orm.public.User
		.where({ username: parsedBody.data.username })
		.first();

		if (!user || !(await bcrypt.compare(parsedBody.data.password, user.password))) {
			return c.json({ msge: "User not found | Incorrect Credentials" }, 401);
		}
		const token = await sign({ jwt_id: user.id }, c.env.JWT_SECRET, 'HS256');
		return c.json({ token });
	}
	catch (e) {
		return c.json({ msge: "U r not registered | Try Register" }, 403);
	}
	
});