import type { Meta, StoryObj } from '@storybook/html';
import SGDSArgTypes from '../../../.storybook/sgdsArgTypes';

// @ts-expect-error no type defs
import ComponentTemplate from './button-tokens.njk';

type ButtonWidth = 'fluid' | 'fixed' | 'max';

export type ButtonArgs = {
    content: string
    onTheme?: boolean
    onThemeSubtle?: boolean
};

const meta: Meta<ButtonArgs> = {
    title: 'Components/Button/Token test',
    render: (args) => {
        return(ComponentTemplate(args))
    },
    args: {
        content: 'Button text',
        onTheme: false,
    },
    argTypes: {
    }
};

export default meta;
type Story = StoryObj<ButtonArgs>;

export const Default: Story = {};

export const OnTheme: Story = {
    name: 'Button on theme background',
    args: {
        onTheme: true
    }
};

export const OnThemeSubtle: Story = {
    name: 'Button on subtle theme (tint) background',
    args: {
        onThemeSubtle: true
    }
};
