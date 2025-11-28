import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    h1Text: {
      control: { type: "text" },
      description: "Text content for the main heading (h1)",
    },
    h2Text: {
      control: { type: "text" },
      description: "Text content for the secondary heading (h2)",
    },
    h4Text: {
      control: { type: "text" },
      description: "Text content for the smaller heading (h4)",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    h1Text: "Header 1",
    h2Text: "Header 2",
    h4Text: "Header 4",
  },
};

export const CustomContent: Story = {
  args: {
    h1Text: "Welcome to Our Platform",
    h2Text: "Getting Started Guide",
    h4Text: "Step by step instructions",
  },
};

export const ShortText: Story = {
  args: {
    h1Text: "Hi",
    h2Text: "Hello",
    h4Text: "Hey",
  },
};
