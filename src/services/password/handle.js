import { randomInt } from "node:crypto";
import permittedCharacters from "./utils/permitted-characters.js";

async function handle() {
  let characters = [];
  let password = "";

  const passwordLength = process.env.PASSWORD_LENGTH;
  characters = await permittedCharacters();

  for (let i = 0; i < passwordLength; i++) {
    // randomInt usa um gerador criptográfico; Math.random é previsível
    // e não deve ser usado para gerar senhas
    const index = randomInt(characters.length);
    password += characters[index];
  }

  return password;
}

export default handle;