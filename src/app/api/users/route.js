/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users
 */
export async function GET() {
  return Response.json([{ id: 1, name: "Ali" }]);
}

/**
 * @openapi
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */
export async function POST(req) {
  const body = await req.json();
  const newUser = { id: Date.now(), name: body.name };
  return new Response(JSON.stringify(newUser), { status: 201 });
}
