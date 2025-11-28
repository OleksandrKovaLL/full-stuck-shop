import { IsString } from 'class-validator'

export class CreateStoreDto {
	@IsString({
		message: 'The name is required'
	})
	title: string
}
