const username = process.argv[2];
const password = "wrongpassword";

const sql =
  "SELECT * FROM users WHERE username = '" + username +
  "' AND password = '" + password + "'";

console.log(sql);