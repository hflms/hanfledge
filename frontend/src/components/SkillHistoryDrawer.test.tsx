import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SkillHistoryDrawer from './SkillHistoryDrawer';

describe('SkillHistoryDrawer', () => {
    it('should close when Escape key is pressed', () => {
        render(<SkillHistoryDrawer items={[]} onItemClick={() => {}} />);
        const toggleBtn = screen.getByRole('button', { name: '展开历史' });

        // Open drawer
        fireEvent.click(toggleBtn);
        expect(screen.getByRole('button', { name: '收起历史' })).toBeInTheDocument();

        // Press Escape
        fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

        // Drawer should be closed
        expect(screen.getByRole('button', { name: '展开历史' })).toBeInTheDocument();
    });
});
