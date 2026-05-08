# Auth Module

## Purpose

This NestJS module owns the current authentication entry points for user registration, login, refresh, and logout.

## Public API

- `POST /auth/register`
- Request body: `{ "email": string, "password": string }`
- Response: raw boolean
  - `true` when a user is created
  - `false` when validation fails, the email already exists, or persistence fails
- `POST /auth/login`
- Request body: `{ "email": string, "password": string }`
- Response: `{ "accessToken": string }` when credentials are valid, or raw `false` when validation or credential checks fail
- Successful login also sets an HTTP-only `refreshToken` cookie
- `POST /auth/refresh`
- Request body: none
- Response: `{ "accessToken": string }` when the refresh cookie is valid, or raw `false` when the cookie is missing, invalid, expired, or references a missing user
- Successful refresh rotates the HTTP-only `refreshToken` cookie
- `POST /auth/logout`
- Request body: none
- Response: raw `true`
- Clears the HTTP-only `refreshToken` cookie

## Current Behavior

- Normalizes email by trimming whitespace and converting it to lowercase.
- Validates email with a basic email pattern.
- Requires `password` to be a non-empty string.
- Checks the MongoDB `users` collection for an existing normalized email before creating a user.
- Hashes the password with bcrypt using salt rounds `10`.
- Stores users with `email` and `passwordHash`; plaintext passwords are not stored.
- Uses the `User` Mongoose schema mapped to the `users` collection.
- Login verifies the submitted password against `passwordHash` with bcrypt.
- Login signs access tokens with `JWT_SECRET` / `JWT_EXPIRES_IN`.
- Login signs refresh tokens with `JWT_REFRESH_SECRET` / `JWT_REFRESH_EXPIRES_IN` and returns them only through the HTTP-only cookie.
- Refresh verifies the `refreshToken` cookie with `JWT_REFRESH_SECRET`, confirms the user still exists, signs a new access token, and rotates the refresh cookie.
- Logout clears the `refreshToken` cookie and does not require a request body or an existing cookie.

## Current Non-Scope

This module does not currently implement refresh-token database storage, token revocation, guards, sessions, roles, or a JWT return from registration.

`POST /auth/register` returns only a raw boolean and does not issue tokens.

## Agent Guidance

Read this README first when working on `backend/src/auth`, then verify exact details in the code and tests before changing behavior. Update this file whenever the public API, data or security behavior, configuration assumptions, or test coverage changes.
