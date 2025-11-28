import { IsString, IsOptional, IsEmail, MinLength } from 'class-validator'

export class AuthDto {
	@IsOptional()
	@IsString()
	name: string

	@IsString({
		message: 'Email is required'
	})
	@IsEmail()
	email: string

	@MinLength(8, {
		message: 'Password must contain more that 6 characters!'
	})
	@IsString({
		message: 'Password is required'
	})
	password: string
}
