import { Validator } from '@vueform/vueform'

export const isPasswordValidator = function (node: any) {
	const PASS_PATTERN =
		// eslint-disable-next-line
		/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[°!"§$%&\/()\\=?'*_\-:.;,€£^+#~\]\[{}@><])[a-zA-Z0-9°!"§$%&\/()\\=?'*_\-:.;,€£^+#~\]\[{}@><]+$/
	try {
		return PASS_PATTERN.test(node.value)
	} catch {
		return false
	}
}

export const IsSamePasswordValidator = (pass: string) => {
	return class IsSamePasswordValidator extends Validator {
		get msg() {
			return 'Passwords must match'
		}

		check(str: string) {
			return pass === str
		}
	}
}
