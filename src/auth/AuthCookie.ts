import type { Request, Response } from 'express'
import { SignJWT, jwtVerify } from 'jose'

export interface AuthPayload {
    email: string
    role: 'admin'
}

const SESSION_MAX_AGE_MS = 2 * 60 * 60 * 1000

export class AuthCookie {
    private readonly secretKey: Uint8Array

    constructor(
        secret: string,
        private readonly isProduction: boolean,
    ) {
        this.secretKey = new TextEncoder().encode(secret)
    }

    private get name(): string {
        return this.isProduction ? '__Host-auth' : 'auth'
    }

    public async set(res: Response, email: string): Promise<void> {
        const token = await new SignJWT({ email, role: 'admin' })
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setExpirationTime('2h')
            .sign(this.secretKey)

        res.cookie(this.name, token, {
            httpOnly: true,
            secure: this.isProduction,
            sameSite: 'lax',
            path: '/',
            maxAge: SESSION_MAX_AGE_MS,
        })
    }

    public async verify(req: Request): Promise<AuthPayload | null> {
        const token = this.readCookie(req.headers.cookie)
        if (!token) {
            return null
        }

        try {
            const { payload } = await jwtVerify(token, this.secretKey, {
                algorithms: ['HS256'],
            })

            if (typeof payload['email'] !== 'string' || payload['role'] !== 'admin') {
                return null
            }

            return { email: payload['email'], role: 'admin' }
        } catch {
            return null
        }
    }

    public clear(res: Response): void {
        res.clearCookie(this.name, {
            httpOnly: true,
            secure: this.isProduction,
            sameSite: 'lax',
            path: '/',
        })
    }

    private readCookie(header: string | undefined): string | null {
        if (!header) {
            return null
        }

        const prefix = `${this.name}=`
        const part = header
            .split(';')
            .map((item) => item.trim())
            .find((item) => item.startsWith(prefix))

        return part ? decodeURIComponent(part.slice(prefix.length)) : null
    }
}
