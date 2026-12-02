import argon2 from "argon2"

const argon2idHashPattern =
  /^\$argon2id\$v=(\d+)\$m=(\d+),t=(\d+),p=(\d+)\$([A-Za-z0-9+/]+={0,2})\$([A-Za-z0-9+/]+={0,2})$/

export const hashPassword = (password: string) =>
  argon2.hash(password, { type: argon2.argon2id })

export const verifyPassword = async (password: string, passwordHash: string) => {
  const match = argon2idHashPattern.exec(passwordHash)
  if (!match) return false

  const [, version, memoryCost, timeCost, parallelism, salt, hash] = match
  const memory = Number(memoryCost)
  const time = Number(timeCost)
  const lanes = Number(parallelism)
  const saltLength = Buffer.from(salt, "base64").length
  const hashLength = Buffer.from(hash, "base64").length

  if (
    Number(version) !== 19 ||
    !Number.isSafeInteger(memory) ||
    memory < 8 * lanes ||
    memory > 262_144 ||
    !Number.isSafeInteger(time) ||
    time < 1 ||
    time > 10 ||
    !Number.isSafeInteger(lanes) ||
    lanes < 1 ||
    lanes > 16 ||
    saltLength < 8 ||
    saltLength > 64 ||
    hashLength < 16 ||
    hashLength > 64
  ) {
    return false
  }

  return argon2.verify(passwordHash, password)
}
