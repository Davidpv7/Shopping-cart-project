import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Cart from './Cart'

const mockCartItems = [
    {
        id: 1,
        title: 'Test Product One',
        price: 10.00,
        image: 'https://test.com/image1.jpg',
        quantity: 2
    },
    {
        id: 2,
        title: 'Test Product Two',
        price: 20.00,
        image: 'https://test.com/image2.jpg',
        quantity: 1
    }
]

describe('Cart', () => {
    it('renders empty cart message when cart is empty', () => {
        render(
            <Cart 
                cartItems={[]} 
                removeItem={vi.fn()} 
                adjustQuantity={vi.fn()} 
            />
        )

        expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    })

    it('renders cart items when cart has products', () => {
        render(
            <Cart 
                cartItems={mockCartItems} 
                removeItem={vi.fn()} 
                adjustQuantity={vi.fn()} 
            />
        )

        expect(screen.getByText('Test Product One')).toBeInTheDocument()
        expect(screen.getByText('Test Product Two')).toBeInTheDocument()
    })

    it('calls removeItem with correct id when remove is clicked', async () => {
        const mockRemoveItem = vi.fn()
        render(
            <Cart 
                cartItems={mockCartItems} 
                removeItem={mockRemoveItem} 
                adjustQuantity={vi.fn()} 
            />
        )

        const removeButtons = screen.getAllByText('Remove')
        await userEvent.click(removeButtons[0])

        expect(mockRemoveItem).toHaveBeenCalledWith(1)
    })

    it('renders correct total price', () => {
        render(
            <Cart 
                cartItems={mockCartItems} 
                removeItem={vi.fn()} 
                adjustQuantity={vi.fn()} 
            />
        )

        // 10.00 x 2 + 20.00 x 1 = 40.00
        expect(screen.getByText('Total: $40.00')).toBeInTheDocument()
    })
})