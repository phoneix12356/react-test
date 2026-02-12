export const sectionOneData = [
  { name: "My Tickets", count: 9, active: true },
  { name: "Past Due", count: 4 },
  { name: "High Priority", count: 11 },
  { name: "Unassigned", count: 98 },
  { name: "All Tickets", count: "2,192" },
];

export const sectionTwoData = [
  {
    id: "APPS-216",
    title: "Soluta quam velit",
    date: "Jun 2",
    status: "To Do",
    indicators: ["Clock", "Alert_Red", "Avatar_User", "Priority_2"],
  },
  {
    id: "OPS-102",
    title: "Laudantium neque veritatis",
    date: "Jun 2",
    status: "To Do",
    indicators: ["Priority_High_Arrow", "Avatar_User", "Priority_2"],
    isSelected: true,
  },
  {
    id: "APPS-216",
    title: "Molestiae saepe illum",
    date: "Jun 1",
    status: "To Do",
    indicators: ["Avatar_User_Green", "Avatar_User_Tan"],
  },
  {
    id: "APPS-216",
    title: "Dignissimos maiores porro",
    date: "May 31",
    status: "To Do",
    indicators: ["Avatar_User_Green", "Avatar_User_Tan"],
  },
];

export const sectionThreeData = {
  header: {
    title: "Laudantium neque veritatis",
    ticketId: "OPS-102",
    internalId: "100669518",
    timestamp: "11/14/22 12:32 PST",
  },
  messages: [
    {
      sender: "Allie Harmon",
      recipient: "Danny Amacher",
      timestamp: "Feb 9, 2022 10:31 AM",
      body: "Ex beatae aliquid mollitia. Enim doloremque molestiae voluptatem recusandae...",
      attachments: ["Screen_shot.png", "Screen_shot.png"],
    },
    {
      sender: "Allie Harmon",
      timestamp: "Feb 9, 2022 10:31 AM",
      body: "Dolorem similique et aliquid illum dolor. Vel quo magnam.",
    },
  ],
};

export const sectionFourData = {
  fields: [
    { label: "Priority", value: "Medium", icon: "Minus_Circle_Green" },
    { label: "Assigned To", value: "Allie Harmon", action: "Assign to me" },
    { label: "Project", value: "Administrative", type: "Dropdown" },
    { label: "Ticket Type", value: "Task", icon: "Checkbox_Icon" },
    { label: "Due Date", value: "mm/dd/yyyy", icon: "Calendar_Icon" },
    { label: "Reporter", value: "Allie Harmon", type: "Dropdown" },
    { label: "Tags", value: "Add Tag +", type: "Input" },
  ],
  collapsibleSections: [
    { title: "TASKS", hasItems: false },
    { title: "COLLECTED FIELDS", hasItems: false },
    { title: "LINKED TICKETS", count: 2 },
    { title: "HISTORY", hasItems: false },
  ],
};
