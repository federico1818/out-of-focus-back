import { randomInt } from 'node:crypto'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const LENGTH = 8

export class RoomCode {
    private constructor(
        public readonly value: string
    ) {}

    public static generate(): RoomCode {
        let value = ''

        for (let i = 0; i < LENGTH; i++) {
            value += ALPHABET.charAt(randomInt(ALPHABET.length))
        }

        return new RoomCode(value)
    }
}
