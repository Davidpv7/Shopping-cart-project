import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProductCard from './ProductCard'

const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 9.99,
    image: 'https://test.com/image.jpg',
    category: 'test category'
}

describe('ProductCard', () => {
    it('renders product title, price and category', () => {
        render(<ProductCard product={mockProduct} addItem={vi.fn()} />)

        expect(screen.getByText('Test Product')).toBeInTheDocument()
        expect(screen.getByText('$9.99')).toBeInTheDocument()
        expect(screen.getByText('test category')).toBeInTheDocument()
    })

    it('renders with initial quantity of 1', () => {
        render(<ProductCard product={mockProduct} addItem={vi.fn()} />)

        expect(screen.getByRole('spinbutton')).toHaveValue(1)
    })

    it('calls addItem when Add to Cart is clicked', async () => {
    const mockAddItem = vi.fn()
    render(<ProductCard product={mockProduct} addItem={mockAddItem} />)

    await userEvent.click(screen.getByText('Add to Cart'))

    expect(mockAddItem).toHaveBeenCalledTimes(1)
    })
    
    it('does not decrement quantity below 1', async () => {
        render(<ProductCard product={mockProduct} addItem={vi.fn()} />)

        const decrementBtn = screen.getByText('-')
        await userEvent.click(decrementBtn)

        expect(screen.getByRole('spinbutton')).toHaveValue(1)
    })
})