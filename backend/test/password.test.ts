import assert from "node:assert/strict"
import { test } from "node:test"
import { hashPassword, verifyPassword } from "../src/utils/password.js"

test("hashes passwords with Argon2id and verifies the correct password", async () => {
  const hash = await hashPassword("correct horse battery staple")

  assert.match(hash, /^\$argon2id\$/)
  assert.equal(
    await verifyPassword("correct horse battery staple", hash),
    true,
  )
  assert.equal(await verifyPassword("incorrect password", hash), false)
})

test("rejects password hashes from unsupported algorithms", async () => {
  assert.equal(
    await verifyPassword("correct horse battery staple", "$2b$10$legacy"),
    false,
  )
})
