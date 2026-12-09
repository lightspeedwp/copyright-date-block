/**
 * Tests for the block edit and save components.
 */

import { fireEvent, render, screen } from '@testing-library/react';

/**
 * Internal dependencies
 */
import Edit from '../../src/copyright-block/edit';
import save from '../../src/copyright-block/save';

jest.mock('@wordpress/block-editor', () => {
	const useBlockProps = () => ({
		className: 'wp-block-create-block-copyright-date-block',
	});
	useBlockProps.save = () => ({
		className: 'wp-block-create-block-copyright-date-block',
	});
	return {
		InspectorControls: ({ children }) => (
			<div data-testid="inspector">{children}</div>
		),
		useBlockProps,
	};
});

jest.mock('@wordpress/components', () => ({
	PanelBody: ({ title, children }) => (
		<section>
			<h2>{title}</h2>
			{children}
		</section>
	),
	TextControl: ({ label, value, onChange }) => (
		<input
			aria-label={label}
			value={value || ''}
			onChange={(event) => onChange(event.target.value)}
		/>
	),
	ToggleControl: ({ label, checked, onChange }) => (
		<input
			type="checkbox"
			aria-label={label}
			checked={!!checked}
			onChange={() => onChange(!checked)}
		/>
	),
}));

jest.mock('@wordpress/i18n', () => ({
	__: (text) => text,
}));

describe('Edit', () => {
	it('renders the current year and stores it as fallback', () => {
		const setAttributes = jest.fn();
		const currentYear = new Date().getFullYear().toString();

		render(<Edit attributes={{}} setAttributes={setAttributes} />);

		expect(screen.getByText(`© ${currentYear}`)).toBeInTheDocument();
		expect(setAttributes).toHaveBeenCalledWith({
			fallbackCurrentYear: currentYear,
		});
	});

	it('renders a year range when a starting year is shown', () => {
		const currentYear = new Date().getFullYear().toString();

		render(
			<Edit
				attributes={{
					fallbackCurrentYear: currentYear,
					showStartingYear: true,
					startingYear: '2019',
				}}
				setAttributes={jest.fn()}
			/>
		);

		expect(screen.getByText(`© 2019–${currentYear}`)).toBeInTheDocument();
		expect(screen.getByLabelText('Starting year')).toHaveValue('2019');
	});

	it('propagates control changes to attributes', () => {
		const setAttributes = jest.fn();

		render(<Edit attributes={{}} setAttributes={setAttributes} />);

		fireEvent.click(screen.getByLabelText('Show starting year'));
		expect(setAttributes).toHaveBeenCalledWith({
			showStartingYear: true,
		});
	});
});

describe('save', () => {
	it('renders nothing without a fallback year', () => {
		const { container } = render(
			save({ attributes: { fallbackCurrentYear: undefined } })
		);

		expect(container).toBeEmptyDOMElement();
	});

	it('renders the fallback year', () => {
		render(save({ attributes: { fallbackCurrentYear: '2024' } }));

		expect(screen.getByText('© 2024')).toBeInTheDocument();
	});

	it('renders the saved year range', () => {
		render(
			save({
				attributes: {
					fallbackCurrentYear: '2024',
					showStartingYear: true,
					startingYear: '2019',
				},
			})
		);

		expect(screen.getByText('© 2019–2024')).toBeInTheDocument();
	});
});
