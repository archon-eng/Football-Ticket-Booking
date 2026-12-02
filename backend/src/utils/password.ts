import argon2 from "argon2"

export const hashPassword = (password: string) =>
  argon2.hash(password, { type: argon2.argon2id })

export const verifyPassword = async (password: string, passwordHash: string) => {
  if (!passwordHash.startsWith("$argon2id$")) return false
  return argon2.verify(passwordHash, password)
}
