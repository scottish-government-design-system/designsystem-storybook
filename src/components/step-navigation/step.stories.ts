import type { Meta, StoryObj } from '@storybook/html';

// @ts-expect-error no type defs
import ComponentTemplate from './step.njk';
import SGDSArgTypes from '../../../.storybook/sgdsArgTypes';

export type StepArgs = {
    content: string
    heading: string
    index?: number
    isCurrent?: boolean
    isOpen?: boolean
    labelStart: string
    parentIsSmall?: boolean
    type: 'number' | 'and' | 'or'
    step: number
};

const meta: Meta<StepArgs> = {
    title: 'Components/Step navigation/Step',
    decorators: [(Story) => '<div class="ds_step-navigation">\n<div class="ds_accordion">\n<ol class="ds_step-navigation__list">' + Story() + '</ol>\n</div>\n</div>'],
    render: (args) => {
        return(ComponentTemplate(args))
    },
    args: {
        content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <ol>
                <li>
                    <a id="target-link" href="/my/target/link">Link 1</a>
                </li>
                <li>
                    <a href="#">Link 2</a>
                </li>
            </ol>`,
        heading: 'Apples',
        index: 0,
        labelStart: 'Step 1',
        step: 1,
        type: 'number'
    },
    argTypes: {
        isCurrent: SGDSArgTypes.boolean(),
        isOpen: SGDSArgTypes.boolean(),
        index: {
            table: {
                disable: true,
            }
        },
        type: {
            // description: 'Name of the icon to use',
            options: ['number', 'and', 'or'],
            control: { type: 'radio' },
            type: 'string'
        }
    }
};

export default meta;
type Story = StoryObj<StepArgs>;

export const Default: Story = {};
