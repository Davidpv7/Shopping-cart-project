import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NavBar from './Navbar'

describe('Navbar', () => {
    it('renders all navigation links', () => {
        render(
            <MemoryRouter>
                <NavBar cartItems={[]} />
            </MemoryRouter>
        )

        expect(screen.getByText('Home')).toBeInTheDocument()
        expect(screen.getByText('Shop')).toBeInTheDocument()
        expect(screen.getByText('Cart')).toBeInTheDocument()
    })

    it('does not show cart count when cart is empty', () => {
        render(
            <MemoryRouter>
                <NavBar cartItems={[]} />
            </MemoryRouter>
        )

        expect(screen.queryByText(/\d+/)).not.toBeInTheDocument()
    })

    it('shows cart count when items are in the cart', () => {
        const cartItems = [
            { id: 1, title: 'Test Product', price: 10, quantity: 1 }
        ]

        render(
            <MemoryRouter>
                <NavBar cartItems={cartItems} />
            </MemoryRouter>
        )

        expect(screen.getByText('1')).toBeInTheDocument()
    })
})