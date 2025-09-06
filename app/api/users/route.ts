// Update the import path if your db module is located elsewhere, for example:
import { exists, eq, ilike, and } from "drizzle-orm";
import { db } from "../../../db/index";
import { users } from "../../../db/schema";
import { hashPassword } from "@/lib/auth";


export async function Post(req: Request) {
  
  try {
  const {name, email, password} = await req.json();
  const hashpassword = await hashPassword(password);
  
   const existingUser = await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.name, name),
          ilike(users.email, email) 
        )
      );

  if (existingUser.length > 0) {
    return Response.json({message:"User alredy exist"})
  }
    
    const newUser = await db.insert(users).values({name, email, password: hashpassword}).returning();

    return Response.json(
        {message: "User Registered", user:newUser},
        {status:201}
    );
} catch (error) {
    return Response.json({error: String(error)}, {status:500});
}
}

export async function GET() {
  try {
    const allUsers = await db.select().from(users).where(eq(users.isDeleted, false));
    return Response.json({ users: allUsers }, { status: 200 });
  } catch (error) {
    return Response.json({ error: String(error) }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
    try {
       const { id } = await req.json();

   await db
  .update(users)
  .set({ isDeleted: true })
  .where(eq(users.id, id));
   return Response.json({ message: "User deleted (soft delete)" }, { status: 200 });

    } catch (error) {
        return Response.json({ error: String(error) }, { status: 500 });
    }
}


