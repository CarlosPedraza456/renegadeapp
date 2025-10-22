import { onMounted } from 'vue'
import { getSdkError, parseUri } from '@walletconnect/utils'
import { availableMethods, createWeb3Wallet, web3wallet } from '@/utils/WalletConnectUtils'
import { config } from '../../wagmi.config'
import { getAccount } from '@wagmi/vue/actions'
import { useWalletKitStore } from '@/stores/walletKit.store'
import { ethers } from 'ethers'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { getI18nConfig } from '@/locales/i18n.config'
import logger from '@/config/loggers'

export function useWalletKit() {
	const walletKitStore = useWalletKitStore()
	const blockchainsStore = useBlockchainsStore()

	onMounted(async () => {
		await createWeb3Wallet()
		if (web3wallet) {
			web3wallet.on('session_request', handleSessionRequest)
			updateSessions()
		}
	})

	async function onConnect(link: string) {
		const uri = link
		const { topic: pairingTopic } = parseUri(uri)
		// if for some reason, the proposal is not received, we need to close the modal when the pairing expires (5mins)
		const pairingExpiredListener = ({ topic }: { topic: string }) => {
			if (pairingTopic === topic) web3wallet.core.pairing.events.removeListener('pairing_expire', pairingExpiredListener)
		}
		web3wallet.once('session_proposal', () => {
			web3wallet.core.pairing.events.removeListener('pairing_expire', pairingExpiredListener)
		})

		web3wallet.on('session_proposal', async (proposal) => {
			walletKitStore.proposal = proposal.params.proposer.metadata
			// Stop listening for pairing expiration
			web3wallet.core.pairing.events.removeListener('pairing_expire', pairingExpiredListener)

			if (proposal.verifyContext?.verified.isScam) {
				logger.error('The session proposal is flagged as a potential scam:', proposal.verifyContext.verifyUrl)
				return
			}

			walletKitStore.proposalId = proposal.id
			walletKitStore.isProposalModalOpen = true
		})

		try {
			await web3wallet.pair({ uri })
			web3wallet.core.pairing.events.on('pairing_expire', pairingExpiredListener)
		} catch (error) {
			logger.error(error)
		}
	}

	async function disconnectSession(dappSession: any) {
		const t = getI18nConfig().global.t

		try {
			await web3wallet.disconnectSession({
				topic: dappSession.topic,
				reason: {
					code: 6000,
					message: t('walletKit.disconnectMessage'),
				},
			})

			updateSessions()
		} catch (error) {
			logger.error('Error disconnecting session:', error)
		}
	}

	const handleConnect = async () => {
		const account = getAccount(config)
		const { address, chainId } = account
		await web3wallet.approveSession({
			id: walletKitStore.proposalId,
			namespaces: {
				eip155: {
					accounts: [`eip155:${chainId}:${address}`],
					methods: availableMethods,
					events: ['chainChanged', 'accountsChanged', 'message', 'disconnect', 'connect'],
				},
			},
		})

		try {
			updateSessions()
			walletKitStore.isProposalModalOpen = false
		} catch (error) {
			logger.error(error)
		}
	}

	const updateSessions = () => {
		const sessions = web3wallet.getActiveSessions()

		const keys = Object.keys(sessions)
		if (keys.length > 0) {
			const formattedDappsConnected: any = []
			keys.forEach((dapp) => {
				formattedDappsConnected.push(sessions[dapp])
			})
			walletKitStore.sessions = formattedDappsConnected
		} else walletKitStore.sessions = []
	}

	const handleSessionRequest = (event: any) => {
		walletKitStore.sessionRequest = event
		walletKitStore.isRequestModalOpen = true
	}

	const handleReciveRequest = async () => {
		const { topic, params, id } = walletKitStore.sessionRequest

		web3wallet.engine.signClient.session.get(topic)
		const { request } = params
		const requestParamsMessage = request.params[0]
		const message = requestParamsMessage
		const provider = new ethers.JsonRpcProvider(blockchainsStore._selectedChain?.rpcUrl)

		const privateKey = await getPrivateKey()
		const wallet = new ethers.Wallet(privateKey, provider)

		try {
			const signedMessage = await wallet.sendTransaction(message)

			const response = { id, result: signedMessage.hash, jsonrpc: '2.0' }
			if (response)
				await web3wallet.respondSessionRequest({
					topic,
					response,
				})

			walletKitStore.isRequestModalOpen = false
		} catch (e) {
			logger.error('error in rrequest', e)
			return
		}
	}

	const handleReject = async () => {
		const { topic, id } = walletKitStore.sessionRequest
		const response = formatJsonRpcResult(id, getSdkError('USER_REJECTED').message)
		await web3wallet.respondSessionRequest({
			topic,
			response,
		})
		walletKitStore.isRequestModalOpen = false
		// closeModalRequest()
	}

	async function getPrivateKey(): Promise<any> {
		try {
			const { connector } = getAccount(config)
			if (!connector) return console.warn('No wallets connected')
			const provider = await connector?.getProvider()
			const privateKey = await provider.request({
				method: 'eth_private_key',
			})
			return privateKey
		} catch (error) {
			logger.error('error with private key', error)
			return error as string
		}
	}

	function formatJsonRpcResult(id, result) {
		return {
			jsonrpc: '2.0',
			result: result,
			id,
		}
	}

	return {
		onConnect,
		handleConnect,
		disconnectSession,
		handleReciveRequest,
		handleReject,
		getPrivateKey,
	}
}
