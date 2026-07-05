import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'
import toast from 'react-hot-toast'

import { useActions } from '@/hooks/useActions'
import { useCart } from '@/hooks/useCart'

import { PUBLIC_URL } from '@/config/url.config'

import { orderService } from '@/services/order.service'

export const useCheckout = () => {
	const { items } = useCart()

	const { reset } = useActions()

	const router = useRouter()

	const { mutate: placeOrder, isPending: isLoadingPlace } = useMutation({
		mutationKey: ['place order'],
		mutationFn: () =>
			orderService.place({
				items: items.map(item => ({
					price: item.price,
					quantity: item.quantity,
					productId: item.product.id,
					storeId: item.product.storeId
				}))
			}),
		onSuccess() {
			router.push(PUBLIC_URL.thanks())
			reset()
		},
		onError() {
			toast.error('Error while placing the order')
		}
	})

	return useMemo(
		() => ({
			placeOrder,
			isLoadingPlace
		}),
		[placeOrder, isLoadingPlace]
	)
}
