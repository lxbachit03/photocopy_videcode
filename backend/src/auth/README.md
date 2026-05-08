# Auth Module

## Purpose

This NestJS module owns the current authentication entry point for user registration.

## Public API

- `POST /auth/register`
- Request body: `{ "email": string, "password": string }`
- Response: raw boolean
  - `true` when a user is created
  - `false` when validation fails, the email already exists, or persistence fails

## Current Behavior

- Normalizes email by trimming whitespace and converting it to lowercase.
- Validates email with a basic email pattern.
- Requires `password` to be a non-empty string.
- Checks the MongoDB `users` collection for an existing normalized email before creating a user.
- Hashes the password with bcrypt using salt rounds `10`.
- Stores users with `email` and `passwordHash`; plaintext passwords are not stored.
- Uses the `User` Mongoose schema mapped to the `users` collection.

## Current Non-Scope

This module does not currently implement login, guards, sessions, roles, refresh tokens, frontend integration, or a JWT return from registration.

`AuthModule` imports `JwtModule` configuration, but the current `POST /auth/register` behavior returns only a raw boolean and does not issue tokens.

## Agent Guidance

Read this README first when working on `backend/src/auth`, then verify exact details in the code and tests before changing behavior. Update this file whenever the public API, data or security behavior, configuration assumptions, or test coverage changes.
