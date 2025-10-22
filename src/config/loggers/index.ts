import pino from 'pino'

const logger = pino({
	browser: {
		asObject: true,
		write: {
			error: (o: any) => {
				try {
					delete o.time
					console.error(JSON.stringify(o))
				} catch (e) {
					console.error(o)
				}
			},
			fatal: (o: any) => {
				try {
					delete o.time
					console.error(JSON.stringify(o))
				} catch (e) {
					console.error(o)
				}
			},
		},
	},
})

export default logger
