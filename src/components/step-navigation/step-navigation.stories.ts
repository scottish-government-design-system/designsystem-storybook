import type { Meta, StoryObj } from '@storybook/html';
import { StepArgs } from './step.stories';
import SGDSArgTypes from '../../../.storybook/sgdsArgTypes';

// @ts-expect-error no type defs
import ComponentTemplate from './step-navigation.njk';
// @ts-expect-error no type defs
import ComponentTemplateLegacy from './step-navigation-legacy.njk';

export type StepNavigationArgs = {
    isSmall?: boolean
    steps: StepArgs[],
    title?: string
};

const meta: Meta<StepNavigationArgs> = {
    title: 'Components/Step navigation',
    render: (args) => {
        return(ComponentTemplate(args))
    },
    args: {
        isSmall: false,
        steps: [
            {
                content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <ol>
                        <li>
                            <a id="target-link" href="#">Link 1</a>
                        </li>
                        <li>
                            <a href="#">Link 2</a>
                        </li>
                    </ol>`,
                heading: 'Apples',
                index: 1, // for legacy version
                labelStart: 'Step 1 part 1 of 2',
                step: 1,
                type: 'number'
            },
            {
                content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <ul>
                        <li>
                            <a href="#">Link 1</a>
                        </li>
                        <li>
                            <a href="#">Link 2</a>
                        </li>
                    </ul>`,
                heading: 'Bananas',
                index: 2, // for legacy version
                labelStart: 'Step 1 part 2 of 2',
                step: 1,
                type: 'and'
            },
            {
                content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <ul>
                        <li>
                            <a href="#">Link 1</a>
                        </li>
                        <li>
                            <a href="#">Link 2</a>
                        </li>
                    </ul>`,
                isCurrent: true,
                isOpen: true,
                heading: 'Cherries',
                index: 3, // for legacy version
                labelStart: 'Step 2 option 1 of 2',
                step: 2,
                type: 'number'
            },
            {
                content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <ul>
                        <li>
                            <a href="#">Link 1</a>
                        </li>
                        <li>
                            <a href="#">Link 2</a>
                        </li>
                    </ul>`,
                heading: 'Dates',
                index: 4, // for legacy version
                labelStart: 'Step 2 option 2 of 2',
                step: 2,
                type: 'or'
            },
            {
                content: `<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <ul>
                        <li>
                            <a href="#">Link 1</a>
                        </li>
                        <li>
                            <a href="#">Link 2</a>
                        </li>
                    </ul>`,
                heading: 'Elderberry',
                index: 5, // for legacy version
                labelStart: 'Step 3',
                step: 3,
                type: 'number'
            }
        ],
        title: 'Fruit steps'
    },
    argTypes: {
        isSmall: SGDSArgTypes.boolean(),
        steps: SGDSArgTypes.hidden(),
        title: {type: 'string'}
    },
    play: () => {
        window.DS.initAll();
    }
};

export default meta;
type Story = StoryObj<StepNavigationArgs>;

export const Default: Story = {
    parameters: {
        docs: {
            story: { autoplay: true },
        }
    }
};

export const Small: Story = {
    args: {
        isSmall: true
    }
}

export const LegacyMarkup: Story = {
    name: 'Legacy markup (deprecated)',
    render: (args) => {
        return(ComponentTemplateLegacy(args))
    }
};
