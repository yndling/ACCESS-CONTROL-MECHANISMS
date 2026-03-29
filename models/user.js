// In-memory user store (use DB in production)
const users = [
  { id: 1, username: 'admin', password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4o0aYd4B7w1cLcecVNkKqwMLh1n6FQO', role: 'admin', mfaSecret: null }, // bcrypt('adminpass')
  { id: 2, username: 'user', password: '$2a$10$NZ8gqX5K0r7z3v4w6u8yqO5m9n2b4v7x1z3c5d7e9f0g2h4i6j8k', role: 'user', mfaSecret: null }  // bcrypt('userpass')
];

const addUser = (username, hashedPassword, role, mfaSecret = null) => {
  const id = users.length + 1;
  users.push({ id, username, hashedPassword, role, mfaSecret });
  return { id, username, role };
};

const findUser = (username) => {
  const user = users.find(u => u.username === username);
  if (user) {
    user.hasMFA = !!user.mfaSecret;
  }
  return user;
};

module.exports = { users, addUser, findUser };
