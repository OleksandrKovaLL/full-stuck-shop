import { Metadata } from 'next'
import React from 'react'

import { Home } from '@/app/(root)/Home'

const metadata: Metadata = {
	title: 'Your shopping and pleasure in one place'
}

export default function HomePage() {
	return <Home />
}
