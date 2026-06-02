import { render, screen } from '@testing-library/react';
import LoadingSpinner from './LoadingSpinner';

describe('LoadingSpinner', () => {
    it('renders with accessibility attributes', () => {
        render(<LoadingSpinner />);

        // Assert wrapper has role="status" and correct label
        const statusElement = screen.getByRole('status');
        expect(statusElement).toBeInTheDocument();
        expect(statusElement).toHaveAttribute('aria-label', '加载中...');

        // Assert inner spinner is hidden from screen readers
        const spinnerInner = screen.getByTestId('spinner-inner');
        expect(spinnerInner).toHaveAttribute('aria-hidden', 'true');
    });

    it('applies the correct size class', () => {
        const { container } = render(<LoadingSpinner size="large" />);
        // The wrapper should have the 'large' class
        const wrapper = container.firstChild as HTMLElement;
        expect(wrapper.className).toContain('large');
    });
});
