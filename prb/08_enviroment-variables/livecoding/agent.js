//* ✅❌✍️✏️👉
//
// ### Umgebungsvariable anzeigen lassen
//console.log(process.env);

// ### Unsere geheimm Password
//cleaconsole.log(process.env.GEHEIM_CODE);

const agent = {
  name: "agent001",
  mission: process.env.GEHEIM_CODE,
};

// 1. Wie greifen auf die Eigenschaft mission
if (agent.mission === "Mausi1234!") {
  console.log(" ✅ Du bist eingeloggt, welche sind deine Information");
} else {
  console.log("❌ Du bist nicht von uns!");
}

/* 
// ### Zum Test
export GEHEIM_CODE=Mausi1234!
node agent.js

*/
