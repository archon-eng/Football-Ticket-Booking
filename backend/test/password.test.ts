/// <reference types="node" />
import assert from "node:assert/strict"
import { test } from "node:test"
import { hashPassword, verifyPassword } from "../src/utils/password.js"

test("creates a unique Argon2id hash and verifies the matching password", async () => {
  const password = "SamplePassword2026!"
  const hash = await hashPassword(password)
  const secondHash = await hashPassword(password)

  assert.match(hash, /^\$argon2id\$/)
  assert.notEqual(hash, secondHash)
  assert.equal(await verifyPassword(password, hash), true)
  assert.equal(await verifyPassword("IncorrectPassword2026!", hash), false)
})

test("rejects malformed or unsupported password hashes", async () => {
  assert.equal(await verifyPassword("SamplePassword2026!", "invalid-hash"), false)
  assert.equal(await verifyPassword("SamplePassword2026!", "$unsupported$hash"), false)
  assert.equal(
    await verifyPassword(
      "SamplePassword2026!",
      "$argon2id$v=19$m=0,t=0,p=0$abc$abc",
    ),
    false,
  )
})
