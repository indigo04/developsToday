import { Toast } from "@/components/Toast/Toast";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  render: () => <Toast message="Operation successful!" type="success"/>,
};

export const SuccessWithShortDuration: Story = {
  render: () => <Toast message="Operation successful!" type="success" duration={500}/>,
};

export const Error: Story = {
  render: () => <Toast message="Something went wrong!" type="error"/>,
};

export const ErrorWithLongDuration: Story = {
  render: () => <Toast message="Something went wrong!" type="error" duration={5000}/>,
};
