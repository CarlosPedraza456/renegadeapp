export class JsonUtils {
	public static isJson(str) {
		try {
			JSON.parse(str)
		} catch (e) {
			return false
		}
		return true
	}
}
