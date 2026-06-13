import { getDb } from "@/config/database";
import { roles, users } from "@/db/schema";

async function seed() {
  const db = getDb();

  console.log("🌱 Seeding database...");

  // Seed default roles
  const [adminRole, userRole] = await db
    .insert(roles)
    .values([
      { name: "admin", description: "Full system access" },
      { name: "user", description: "Standard user access" },
    ])
    .onConflictDoNothing()
    .returning();

  console.log("✅ Roles seeded:", adminRole?.name, userRole?.name);

  // Seed admin user (password: "admin123")
  const passwordHash = await Bun.password.hash("admin123", {
    algorithm: "bcrypt",
    cost: 10,
  });

  const [adminUser] = await db
    .insert(users)
    .values([
      {
        email: "admin@example.com",
        passwordHash,
        name: "Admin",
        roleId: adminRole?.id,
      },
    ])
    .onConflictDoNothing()
    .returning();

  console.log("✅ Admin user seeded:", adminUser?.email);
  console.log("🎉 Seeding complete!");
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
