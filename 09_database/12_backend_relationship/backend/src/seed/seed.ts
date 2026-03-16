import { User, Todo, sequelize } from "../models/index"; // Stelle sicher, dass hier deine Assoziationen (hasMany) geladen werden

const seedDatabase = async () => {
  try {
    // 1. Tabellen synchronisieren
    // ACHTUNG: force: true löscht alle vorhandenen Daten!
    await sequelize.sync({ force: true });
    console.log("✅ Datenbanktabellen wurden neu erstellt (Force Sync).");

    // 2. Admin erstellen
    // Das Passwort wird durch den beforeCreate-Hook in deinem Model automatisch gehasht!
    const admin = await User.create({
      username: "ChefAdmin",
      email: "admin@test.com",
      password: "Password123!", // Erfüllt deine Validierung (Großbuchstabe + Zahl + Länge)
      role: "admin",
    });

    // 3. 5 User erstellenº
    const users = [];
    for (let i = 1; i <= 5; i++) {
      const user = await User.create({
        username: `TestUser_${i}`,
        email: `user${i}@example.com`,
        password: "UserPassword123!",
        role: "user",
      });
      users.push(user);
    }
    console.log("✅ Admin und 5 User erfolgreich angelegt.");

    // 4. Todos für alle erstellen
    const allTodosData = [];

    // Todos für die 5 User
    users.forEach((user) => {
      allTodosData.push(
        {
          title: `Hausaufgaben von ${user.username}`,
          completed: false,
          user_id: user.id,
        },
        {
          title: `Einkaufsliste für ${user.username}`,
          completed: true,
          user_id: user.id,
        },
      );
    });

    // Todos für den Admin
    allTodosData.push(
      {
        title: "Server-Monitoring checken",
        completed: false,
        user_id: admin.id,
      },
      {
        title: "Backup-Strategie planen",
        completed: true,
        user_id: admin.id,
      },
    );

    // BulkCreate um alle Todos auf einmal einzufügen
    await Todo.bulkCreate(allTodosData);
    console.log(`✅ ${allTodosData.length} Todos wurden erstellt.`);

    console.log("\n-----------------------------------------");
    console.log("LOGIN DATEN:");
    console.log("Admin: admin@test.com | Password123!");
    console.log("User:  user1@example.com | UserPassword123!");
    console.log("-----------------------------------------");

    process.exit(0);
  } catch (error: any) {
    console.error("❌ Fehler beim Seeding:");
    // Zeigt Validierungsfehler im Detail an (z.B. wenn das Passwort zu kurz ist)
    if (error.errors) {
      error.errors.forEach((err: any) => console.error(`- ${err.message}`));
    } else {
      console.error(error);
    }
    process.exit(1);
  }
};

seedDatabase();
