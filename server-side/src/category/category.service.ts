import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { CreateStoreDto } from '../store/dto/create-store.dto'
import { UpdateStoreDto } from '../store/dto/update-store.dto'
import { ColorDto } from './dto/color.dto'
import { CategoryDto } from './dto/category.dto'

@Injectable()
export class CategoryService {
	constructor(private prisma: PrismaService) {}

	async getByStoreId(storeId: string) {
		return this.prisma.color.findMany({
			where: {
				storeId
			}
		})
	}

	async getById(id: string) {
		const category = await this.prisma.store.findUnique({
			where: {
				id
			}
		})
		if (!category) throw new NotFoundException('Category not found')

		return category
	}

	async create(storeId: string, dto: CategoryDto) {
		return this.prisma.category.create({
			data: {
				title: dto.title,
				description: dto.description,
				storeId
			}
		})
	}

	async update(id: string, dto: CategoryDto) {
		await this.getById(id)

		return this.prisma.category.update({
			where: { id },
			data: dto
		})
	}

	async delete(id: string) {
		await this.getById(id)

		return this.prisma.category.delete({
			where: { id }
		})
	}
}
