import { prisma } from "./services/prisma.js";

async function main() {
  console.log("Seeding database...");

  // Create a user if none exists
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: "owner@example.com",
        role: "owner",
      },
    });
    console.log("Created user:", user.id);
  } else {
    console.log("Using existing user:", user.id);
  }

  // Create a sample property if none exist
  const count = await prisma.property.count();
  if (count === 0) {
    const property = await prisma.property.create({
      data: {
        title: "Sample House",
        description: "A lovely sample property.",
        price: 350000,
        bedrooms: 3,
        bathrooms: 2,
        ownerId: user.id,
      },
    });
    console.log("Created property:", property.id);
  } else {
    console.log(`Properties already present: ${count}`);
  }

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
