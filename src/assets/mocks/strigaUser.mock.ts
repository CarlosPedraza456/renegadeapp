export const strigaUserMock: any = {
	firstName: 'Andres',
	lastName: 'Royo',
	email: 'deteorlabs@gmail.com',
	mobile: {
		countryCode: '+372',
		number: '59895336',
	},
	dateOfBirth: {
		year: '1997',
		month: '01',
		day: '30',
	},
	address: {
		addressLine1: 'Molino del viento 6',
		addressLine2: '4A',
		city: 'Madrid',
		postalCode: '28004',
		country: 'ES',
	},
	KYC: {
		emailVerified: true,
		mobileVerified: true,
		status: 'APPROVED',
		currentTier: 3,
		tier0: {
			eligible: false,
			status: 'NOT_STARTED',
			outboundLimitConsumed: '10',
			outboundLimitAllowed: '1500000',
		},
		tier1: {
			eligible: false,
			status: 'APPROVED',
			inboundLimitConsumed: {
				all: '211121372242',
				va: '13342',
			},
			inboundLimitAllowed: {
				all: '2500000',
				va: '1500000',
			},
			outboundLimitConsumed: '0',
			outboundLimitAllowed: '1000000',
		},
		tier2: {
			eligible: false,
			status: 'APPROVED',
			outboundLimitConsumed: '0',
			outboundLimitAllowed: '10000000',
			verificationExpiryDate: '2025-03-20T17:12:16.676Z',
		},
		tier3: {
			eligible: true,
			status: 'APPROVED',
			outboundLimitConsumed: '10',
			outboundLimitAllowed: '10000000',
		},
		rejectionComments: {},
	},
	userId: '7b21de8c-1437-462d-aefb-1c64d0701420',
	createdAt: 1734449876624,
}
