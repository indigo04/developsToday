import { SidebarMenu } from "@/components/SidebarMenu/SidebarMenu";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof SidebarMenu> = {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const mockItems = [
  {
    label: "Dashboard",
  },
  {
    label: "Projects",
    children: [
      { label: "Project A" },
      { label: "Project B" },
      { label: "Project C" },
    ],
  },
  {
    label: "Settings",
    children: [
      { label: "Profile" },
      {
        label: "Account",
        children: [
          {
            label: "Payment Methods",
          },
        ],
      },
      { label: "Security" },
    ],
  },
];

export const Default: Story = {
  args: {
    items: mockItems,
    onClose: () => alert("Sidebar closed"),
  },
};
