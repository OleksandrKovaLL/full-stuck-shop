import { IsNotEmpty, IsNumber, IsString, Max, Min, MIN } from 'class-validator'

export class ReviewDto {
	@IsString({
		message: 'The review text must be a string '
	})
	@IsNotEmpty({ message: 'Review text is required' })
	text: string

	@IsNumber({}, { message: 'The rating must be a number' })
	@Min(1, { message: 'Minimum rating must be a - 1' })
	@Max(5, { message: 'Maximum rating must be a - 5' })
	@IsNotEmpty({ message: 'Rating is required' })
	rating: number
}
