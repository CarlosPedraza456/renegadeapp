export enum CardStatusStriga {
    CREATED = 'CREATED', // - A physical card has been created
    DISPATCHED = 'DISPATCHED', // - A physical card has been manufactured and shipped
    ACTIVE = 'ACTIVE', // - A physical card has been activated using the last 4 digits of the card
    BLOCKED = 'BLOCKED', // - A physical card can be blocked intentionally or if it was lost/stolen/damaged
    CLOSED = 'CLOSED', // - A card that has been permanently closed
    EXPIRED = 'EXPIRED' // - A card that has expired
}
