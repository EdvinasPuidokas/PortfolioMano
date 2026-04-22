import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Project from "../models/Project.js";

const seedUsers = async () => {
  const defaultUsers = [
    {
      name: "Admin",
      email: "admin@test.com",
      password: "admin123",
      role: "admin",
    },
    {
      name: "Moderator",
      email: "moderator@test.com",
      password: "mod123",
      role: "moderator",
    },
    {
      name: "User",
      email: "user@test.com",
      password: "user123",
      role: "user",
    },
  ];

  for (const item of defaultUsers) {
    const existing = await User.findOne({ email: item.email });

    if (!existing) {
      const hashed = await bcrypt.hash(item.password, 10);

      await User.create({
        name: item.name,
        email: item.email,
        password: hashed,
        role: item.role,
      });

      console.log(`Seeded user: ${item.email} (${item.role})`);
    }
  }
};

const seedProjects = async () => {
  const count = await Project.countDocuments();

  if (count === 0) {
    await Project.insertMany([
      {
        title: "Portfolio Website",
        description: "Personal portfolio built with React and Node.js",
        image: "",
        link: "https://example.com",
      },
      {
        title: "Admin Dashboard",
        description: "Role-based dashboard with projects and comments",
        image: "",
        link: "https://example.com",
      },
      {
        title: "E-commerce Demo",
        description: "Demo online store project with product management",
        image: "",
        link: "https://example.com",
      },
    ]);

    console.log("Seeded sample projects");
  }
};

const seedData = async () => {
  try {
    await seedUsers();
    await seedProjects();
    console.log("Seed complete");
  } catch (err) {
    console.error("SEED ERROR:", err.message);
  }
};

export default seedData;