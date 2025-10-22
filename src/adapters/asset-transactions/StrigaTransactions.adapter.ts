import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { ITransactionStriga } from '@/models/striga'
import { Asset } from '@/models/web3/Asset'
import { formatUnits } from 'viem'

export function strigaTransactionsAdapter(strigaTransaction: ITransactionStriga, asset: Asset): Web3Transaction {
	const amount = formatUnits(
		strigaTransaction.credit?.toString() || strigaTransaction.blockchainTransactionAmount?.toString() || '0',
		strigaTransaction.balanceAfter.currency === 'cents' ? 2 : asset.tokenDecimals
	)
	const date = new Date(strigaTransaction.timestamp)

	return {
		name: strigaTransaction.currency,
		img: asset.live ? asset.live.image.small : asset.thumbnail,
		from: strigaTransaction.blockchainSourceAddress,
		to: strigaTransaction.blockchainDestinationAddress || strigaTransaction.blockchainDepositAddress,
		type: strigaTransaction.txType,
		description: `strigaTransactionTypes.${strigaTransaction.txType}`,
		blockchain: strigaTransaction.blockchainNetwork,
		amount: amount.toString() ,
		date: date.toLocaleString(),
		timestamp: date.getTime(),
		hash: strigaTransaction.txHash,
		originalData: strigaTransaction,
	}
}
