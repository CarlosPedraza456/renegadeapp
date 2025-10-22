export enum Web3AuthVerifier {
	android = import.meta.env.VITE_WEB3AUTH_ANDROID_VERIFIER,
	ios = import.meta.env.VITE_WEB3AUTH_IOS_VERIFIER,
	web = import.meta.env.VITE_WEB3AUTH_WEB_VERIFIER,
}
