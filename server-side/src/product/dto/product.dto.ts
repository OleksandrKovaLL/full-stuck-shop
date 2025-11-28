import { ArrayMinSize, IsNotEmpty, IsNumber, IsString } from 'class-validator'

export class ProductDto {
	@IsString({
		message: 'Name is required'
	})
	@IsNotEmpty({ message: 'The name cannot be empty' })
	title: string

	@IsString({ message: 'Description is required' })
	@IsNotEmpty({ message: 'The description cannot be empty' })
	description: string

	@IsNumber({}, { message: 'The number should be a number' })
	@IsNotEmpty({ message: 'Description cannot be empty' })
	price: number

	@IsString({
		message: 'Please provide at least one image',
		each: true
	})
	@ArrayMinSize(1, { message: 'Should be at least one image' })
	@IsNotEmpty({
		each: true,
		message: 'Path to image cannot be empty'
	})
	images: string[]

	@IsString({
		message: 'Category is required'
	})
	@IsNotEmpty({ message: 'Category ID cannot be empty' })
	categoryId: string

	@IsString({
		message: 'Color is required'
	})
	@IsNotEmpty({ message: 'Color ID cannot be empty' })
	colorId: string
}
