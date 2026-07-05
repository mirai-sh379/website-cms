import { IsString } from 'class-validator'

export class ColorDto {
	@IsString({
		message: 'Title is required'
	})
	name: string

	@IsString({
		message: 'Value is required'
	})
	value: string
}
