import { EnumOrderStatus } from '@prisma/client'
import {
	IsArray,
	IsEnum,
	IsNumber,
	IsOptional,
	IsString,
	ValidateNested
} from 'class-validator'
import { Type } from 'class-transformer'

export class OrderDto {
	@IsOptional()
	@IsEnum(EnumOrderStatus, {
		message: 'Order Status is required'
	})
	status: EnumOrderStatus

	@IsArray({
		message: 'Order list is empty'
	})
	@ValidateNested({ each: true })
	@Type(() => OrderItemDto)
	items: OrderItemDto[]
}

export class OrderItemDto {
	@IsNumber({}, { message: 'Quantity must be a number' })
	quantity: number

	@IsNumber({}, { message: 'Price must be a number' })
	price: number

	@IsString({ message: 'Product ID must be a string' })
	productId: string

	@IsString({ message: 'Store ID must be a string' })
	storeId: string
}
