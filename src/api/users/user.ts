import { renegadeKy, renegadeWithoutAuth } from '@/api/api'
import { User } from '@/models/commons/User'

export async function fetchUser(): Promise<User> {
	return await renegadeKy.get('users/user').json<User>()
}

export async function requestToJoin(): Promise<User> {
	return await renegadeKy.patch('users/user/join').json<User>()
}

export async function UpdateUser(data: {
	countriesId: number
	firstName: string
	lastName: string
	dateOfBirth: string
	phone: string
}): Promise<User> {
	return await renegadeKy.patch('users/user', { json: data }).json<User>()
}

export async function UpdateUserEmailNotification(data: { emailNotification: boolean }): Promise<User> {
	return await renegadeKy.patch('users/user', { json: data }).json<User>()
}

export async function UpdateUserPushNotification(data: { pushNotification: boolean }): Promise<User> {
	return await renegadeKy.patch('users/user', { json: data }).json<User>()
}

export async function UpdateUserVault(data: { vault: boolean }): Promise<User> {
	return await renegadeKy.patch('users/user', { json: data }).json<User>()
}

export async function changePasswordUser(passwords: object): Promise<User> {
	try {
		return await renegadeKy.patch('users/user/pass', { json: passwords }).json<User>()
	} catch (error) {
		throw new Error(error)
	}
}

export async function isExistedEmail(email: string): Promise<{ success: boolean }> {
	try {
		return await renegadeWithoutAuth.post('email/check/existing', { json: { email } }).json<{ success: boolean }>()
	} catch (error) {
		throw new Error(error)
	}
}

export async function isExistedPhone(phone: string): Promise<{ success: boolean }> {
	try {
		return await renegadeWithoutAuth.post('sms/check/existing', { json: { phone } }).json<{ success: boolean }>()
	} catch (error) {
		throw new Error(error)
	}
}

export async function UpdateUserCurrency(data: { currency: string }): Promise<User> {
	return await renegadeKy.patch('users/user', { json: data }).json<User>()
}
