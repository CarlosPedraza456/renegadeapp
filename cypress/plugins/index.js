module.exports = (on, config) => {
	const baseUrl = config.env.baseUrl || null
	if (baseUrl) config.baseUrl = baseUrl
	return config
}
