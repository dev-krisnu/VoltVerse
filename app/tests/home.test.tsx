import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import { useUiStore } from '@/stores/uiStore';

describe('HomePage', () => {
  beforeEach(() => useUiStore.setState({ openCategory: null }));
  it('shows the product name and library categories, and opens a category', async () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>);
    expect(await screen.findByText(/Simulate-X Electrical is a growing library/)).toBeInTheDocument();
    const btn = await screen.findByRole('button', { name: /Transformer/ });
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    const row = screen.getByText('3D Transformer').closest('[aria-disabled]');
    expect(row).not.toBeNull();
    expect(row).toHaveTextContent('Coming soon');
  });
});
