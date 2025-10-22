export interface IAddressStriga {
    addressLine1: string; //The first line of the address. A string up to 80 characters in length

    addressLine2: string; //The second line of the address. A string up to 80 characters in length

    city: string; //The city of the address. A string up to 40 characters in length

    postalCode: string; //The postal code - A string up to 20 characters in length

    state?: string; //Optional state - A string 3-80 characters in length

    country: string; //The country of the address expressed in ISO 3166 alpha-2 format.
}
