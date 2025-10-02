import { Input } from "@/components/Input/Input";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: {
    type: "text",
    placeholder: "Enter your name",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter your password",
  },
};

export const Clearable: Story = {
  args: {
    type: "text",
    placeholder: "Clearable input",
    clearable: true,
  },
};

export const PasswordWithClear: Story = {
  args: {
    type: "password",
    placeholder: "Password + Clear",
    clearable: true,
  },
};

export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter a number",
  },
};

export const NumberWithClear: Story = {
  args: {
    type: "number",
    placeholder: "Enter a number",
    clearable: true,
  },
};
