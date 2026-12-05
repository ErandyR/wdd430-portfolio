import { sql } from "@vercel/postgres";

interface User {
    id: number;
    name: string;
    email: string;
    password_hash: string;
}

// Retrieve a user by email
export async function getUserByEmail(email: string) {
    const { rows } = await sql<User>`
        SELECT id, name, email, password_hash
        FROM users
        WHERE LOWER(email) = LOWER(${email})
        LIMIT 1
    `;

    return rows[0] ?? null;
}