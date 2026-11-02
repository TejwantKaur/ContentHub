
----------------------------------- Backend -------------------------------------------------

https://www.prisma.io/docs/guides/deployment/cloudflare-workers

### CloudFLare
- bunx create-cloudflare backend --type hello-world --lang=ts --git --no-deploy --no-agents
- wrangler.jsonc => "compatibility_flags": ["nodejs_compat"], 

### Hono Primsa => cd backend
<!-- bun create prisma@latest my-hono-api --template hono --provider postgres --no-deploy;   -->  
it is creating another folder 
- bun add hono

### Prisma
goto workers docs again => add prisma
- bunx prisma@latest orm init --yes --target postgres --authoring psl

### .env
prisma.config.ts => direct;
db.ts => pooled;
wrangler put => pooled

### Create Handlers

### Create models;
- bunx prisma db init

### types.ts
add urls in .env b4 running this
bunx wrangler types => will add .env details in [worker-configuration.d.ts]

### index.ts
add c.set("db", db);

### Hono JWT;
http://hono.dev/docs/helpers/jwt

add .env => JWT_SECRET="some-long-random-string"
run bunx wrangler types;
then access in bindings


### run check; signup, signin
bun run dev;
donot use body.success; && body.data.email; it only works; if we use zod; remove it;
=> use body.email;

### add middleware to reach /api/v1/blog
this will always run b4 we can reach out any blog url;

## Routes 
create type.ts


npm run deploy!
https://backend.kaurtejwant998.workers.dev

### Zod Validation!
create common folder!
npm init -y
npx tsc --init => rootDir, outDir, "declaration": true,
[if want to publish to npm, so to not only publish javaScript but also typeScript] => "declaration": true,

package name => no capital =>content-hub-temp;
package.json => "main": "dist/index.js",
npx tsc -b
.npmignore => .src
npm publish --access public
install in backend @techaura/content-hub-temp

zod validation;
zod schema => 

### bcrypt
- bun add bcryptjs
- const hashed = await bcrypt.hash(parsed.data.password, 8);


--------------------- Frontend ------------------------
https://tailwindcss.com/docs/installation/using-vite

npm create vite@latest frontend
cd frontend

npm install tailwindcss @tailwindcss/vite
npm install @techaura/content-hub-temp

npm i react-router-dom

create pages => Signup, Signin, Blog
add routes => app.tsx
npm i axios

### .env
=> config.ts
=> Auth.tsx

### tailwind not working
https://flowbite.com/docs/getting-started/quickstart/
npm install flowbite


- cors() in backend