import {db} from "@/db"
import {users} from "@/db/schema"
import {eq} from "drizzle-orm"
import { comparePassword } from "@/lib/auth"
import { error } from "console";

export async function POST(req:Request) {
    try {
        const {email, password} = await req.json();
        const [user] = await db.select().from(users).where(eq(users.email, email));

        if (!user) {
            return Response.json({error: "User not found"}, {status: 404});
        }
        const valid = await comparePassword(password, user.password ?? "");
        if (!valid) {
            return Response.json({error: "Invalid Credentials"}, {status:401});
        }
        return Response.json(
            {message: "Login successful", user: {id:user.id, email:user.email, name:user.name}} , {status:200}
        );
    } catch (error) {
         return Response.json({ error: String(error) }, { status: 500 });
    }
}