export const stakeContractABI = [
	{
		inputs: [],
		name: 'InvalidInitialization',
		type: 'error',
	},
	{
		inputs: [],
		name: 'NotInitializing',
		type: 'error',
	},
	{
		anonymous: false,
		inputs: [
			{
				indexed: false,
				internalType: 'uint64',
				name: 'version',
				type: 'uint64',
			},
		],
		name: 'Initialized',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{
				indexed: true,
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				indexed: false,
				internalType: 'uint256',
				name: 'duration',
				type: 'uint256',
			},
			{
				components: [
					{
						internalType: 'uint256',
						name: 'amount',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'token',
						type: 'address',
					},
					{
						internalType: 'uint256',
						name: 'totalProfit',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'initDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'endDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'userAddress',
						type: 'address',
					},
					{
						internalType: 'bool',
						name: 'isInStake',
						type: 'bool',
					},
					{
						internalType: 'bool',
						name: 'autoRenove',
						type: 'bool',
					},
					{
						internalType: 'enum RenegadeStaking.MonthOption',
						name: 'monthDuration',
						type: 'uint8',
					},
				],
				indexed: false,
				internalType: 'struct RenegadeStaking.DepositStruct',
				name: 'depositData',
				type: 'tuple',
			},
		],
		name: 'NewStake',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{
				indexed: true,
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				components: [
					{
						internalType: 'uint256',
						name: 'amount',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'token',
						type: 'address',
					},
					{
						internalType: 'uint256',
						name: 'totalProfit',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'initDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'endDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'userAddress',
						type: 'address',
					},
					{
						internalType: 'bool',
						name: 'isInStake',
						type: 'bool',
					},
					{
						internalType: 'bool',
						name: 'autoRenove',
						type: 'bool',
					},
					{
						internalType: 'enum RenegadeStaking.MonthOption',
						name: 'monthDuration',
						type: 'uint8',
					},
				],
				indexed: false,
				internalType: 'struct RenegadeStaking.DepositStruct',
				name: 'depositData',
				type: 'tuple',
			},
		],
		name: 'WithdrawalStake',
		type: 'event',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'CompletedDailyWithdrawals',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'MONTH_BASE',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: '_usdcAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: '_usdtAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '_tokenOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_numberOfTokens',
				type: 'uint256',
			},
			{
				internalType: 'uint128',
				name: '_initDepositTimestamp',
				type: 'uint128',
			},
			{
				internalType: 'uint128',
				name: '_endDepositTimestamp',
				type: 'uint128',
			},
			{
				internalType: 'address',
				name: '_userAddress',
				type: 'address',
			},
			{
				internalType: 'uint128',
				name: '_lastDailyRewards',
				type: 'uint128',
			},
		],
		name: 'adminRegisterStake',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: '_tokenAddress',
				type: 'address',
			},
		],
		name: 'adminWithdrawal',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: '_tokenAddress',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_recipient',
				type: 'address',
			},
		],
		name: 'adminWithdrawalTo',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'calculateDaily',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'calculateDailyWithdraw',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'calculateDateWithAutorenove',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
			{
				internalType: 'bool',
				name: '',
				type: 'bool',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'start',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'end',
				type: 'uint256',
			},
		],
		name: 'calculateDays',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'pure',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'calculateTotalProfit',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'dailyAccumulatedAmount',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'dailyWithdraw',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'deposits',
		outputs: [
			{
				internalType: 'uint256',
				name: 'amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				internalType: 'uint256',
				name: 'totalProfit',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'initDepositTimestamp',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'endDepositTimestamp',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				internalType: 'bool',
				name: 'isInStake',
				type: 'bool',
			},
			{
				internalType: 'bool',
				name: 'autoRenove',
				type: 'bool',
			},
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: 'monthDuration',
				type: 'uint8',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'endAutoRenove',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
		],
		name: 'getApy',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'getApyByAmount',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'getAutoRenoveDepositInfo',
		outputs: [
			{
				components: [
					{
						internalType: 'uint256',
						name: 'amount',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'token',
						type: 'address',
					},
					{
						internalType: 'uint256',
						name: 'totalProfit',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'initDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'endDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'userAddress',
						type: 'address',
					},
					{
						internalType: 'bool',
						name: 'isInStake',
						type: 'bool',
					},
					{
						internalType: 'bool',
						name: 'autoRenove',
						type: 'bool',
					},
					{
						internalType: 'enum RenegadeStaking.MonthOption',
						name: 'monthDuration',
						type: 'uint8',
					},
				],
				internalType: 'struct RenegadeStaking.DepositStruct',
				name: 'userDeposit',
				type: 'tuple',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_usdc',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_usdt',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_renegadeWalletAddress',
				type: 'address',
			},
		],
		name: 'initialize',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'lastDailyRewards',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'monthAPY',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'monthDurations',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_completedDailysAmount',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'registerCompletedDailyWithdrawals',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '_tokenOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_numberOfTokens',
				type: 'uint256',
			},
			{
				internalType: 'bool',
				name: '_autoRenove',
				type: 'bool',
			},
		],
		name: 'stake',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'tokenAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_newAdmin',
				type: 'address',
			},
		],
		name: 'updateAdmin',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_newRenegadeAddress',
				type: 'address',
			},
		],
		name: 'updateRenegadeAdminAddress',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'validateReward',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'viewRenegadeAdminAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'withdraw',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
]

export const oldStakeContractABI = [
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '_tokenOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_numberOfTokens',
				type: 'uint256',
			},
			{
				internalType: 'uint128',
				name: '_initDepositTimestamp',
				type: 'uint128',
			},
			{
				internalType: 'uint128',
				name: '_endDepositTimestamp',
				type: 'uint128',
			},
			{
				internalType: 'address',
				name: '_userAddress',
				type: 'address',
			},
			{
				internalType: 'uint128',
				name: '_lastDailyRewards',
				type: 'uint128',
			},
		],
		name: 'adminRegisterStake',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: '_tokenAddress',
				type: 'address',
			},
		],
		name: 'adminWithdrawal',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: '_tokenAddress',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_recipient',
				type: 'address',
			},
		],
		name: 'adminWithdrawalTo',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'dailyWithdraw',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_usdc',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_usdt',
				type: 'address',
			},
			{
				internalType: 'address',
				name: '_renegadeWalletAddress',
				type: 'address',
			},
		],
		stateMutability: 'nonpayable',
		type: 'constructor',
	},
	{
		anonymous: false,
		inputs: [
			{
				indexed: true,
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				indexed: false,
				internalType: 'uint256',
				name: 'duration',
				type: 'uint256',
			},
			{
				components: [
					{
						internalType: 'uint256',
						name: 'amount',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'token',
						type: 'address',
					},
					{
						internalType: 'uint256',
						name: 'totalProfit',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'initDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'endDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'userAddress',
						type: 'address',
					},
					{
						internalType: 'bool',
						name: 'isInStake',
						type: 'bool',
					},
					{
						internalType: 'enum RenegadeStaking.MonthOption',
						name: 'monthDuration',
						type: 'uint8',
					},
				],
				indexed: false,
				internalType: 'struct RenegadeStaking.DepositStruct',
				name: 'depositData',
				type: 'tuple',
			},
		],
		name: 'NewStake',
		type: 'event',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '_completedDailysAmount',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'registerCompletedDailyWithdrawals',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '_tokenOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_numberOfTokens',
				type: 'uint256',
			},
		],
		name: 'stake',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_newAdmin',
				type: 'address',
			},
		],
		name: 'updateAdmin',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'address',
				name: '_newRenegadeAddress',
				type: 'address',
			},
		],
		name: 'updateRenegadeAdminAddress',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'withdraw',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		anonymous: false,
		inputs: [
			{
				indexed: true,
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				indexed: true,
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				components: [
					{
						internalType: 'uint256',
						name: 'amount',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'token',
						type: 'address',
					},
					{
						internalType: 'uint256',
						name: 'totalProfit',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'initDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'uint256',
						name: 'endDepositTimestamp',
						type: 'uint256',
					},
					{
						internalType: 'address',
						name: 'userAddress',
						type: 'address',
					},
					{
						internalType: 'bool',
						name: 'isInStake',
						type: 'bool',
					},
					{
						internalType: 'enum RenegadeStaking.MonthOption',
						name: 'monthDuration',
						type: 'uint8',
					},
				],
				indexed: false,
				internalType: 'struct RenegadeStaking.DepositStruct',
				name: 'depositData',
				type: 'tuple',
			},
		],
		name: 'WithdrawalStake',
		type: 'event',
	},
	{
		inputs: [],
		name: '_usdcAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: '_usdtAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'calculateDaily',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'calculateDailyWithdraw',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'start',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'end',
				type: 'uint256',
			},
		],
		name: 'calculateDays',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'pure',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'calculateTotalProfit',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'CompletedDailyWithdrawals',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'dailyAccumulatedAmount',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'deposits',
		outputs: [
			{
				internalType: 'uint256',
				name: 'amount',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: 'token',
				type: 'address',
			},
			{
				internalType: 'uint256',
				name: 'totalProfit',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'initDepositTimestamp',
				type: 'uint256',
			},
			{
				internalType: 'uint256',
				name: 'endDepositTimestamp',
				type: 'uint256',
			},
			{
				internalType: 'address',
				name: 'userAddress',
				type: 'address',
			},
			{
				internalType: 'bool',
				name: 'isInStake',
				type: 'bool',
			},
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: 'monthDuration',
				type: 'uint8',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
		],
		name: 'getApy',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '_monthOption',
				type: 'uint8',
			},
			{
				internalType: 'uint256',
				name: '_amount',
				type: 'uint256',
			},
		],
		name: 'getApyByAmount',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		name: 'lastDailyRewards',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'MONTH_BASE',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'monthAPY',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.MonthOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'monthDurations',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'enum RenegadeStaking.TokenOption',
				name: '',
				type: 'uint8',
			},
		],
		name: 'tokenAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [
			{
				internalType: 'uint256',
				name: 'depositId',
				type: 'uint256',
			},
		],
		name: 'validateReward',
		outputs: [
			{
				internalType: 'uint256',
				name: '',
				type: 'uint256',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'viewRenegadeAdminAddress',
		outputs: [
			{
				internalType: 'address',
				name: '',
				type: 'address',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
]
