export type OrderStatus = 'Paid' | 'Preparing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type Order = {
  id: string;
  customer: string;
  status: OrderStatus;
  amount: number;
  orderedAt: string;
};

export const orders: Order[] = [
  {
    "id": "ORD-1001",
    "customer": "Mia Chen",
    "status": "Paid",
    "amount": 1200,
    "orderedAt": "2026-11-01T09:00:00Z"
  },
  {
    "id": "ORD-1002",
    "customer": "Sophia Cho",
    "status": "Delivered",
    "amount": 25100,
    "orderedAt": "2026-11-14T10:17:00Z"
  },
  {
    "id": "ORD-1003",
    "customer": "Elijah Shin",
    "status": "Preparing",
    "amount": 49000,
    "orderedAt": "2026-11-27T11:34:00Z"
  },
  {
    "id": "ORD-1004",
    "customer": "Liam Park",
    "status": "Cancelled",
    "amount": 24900,
    "orderedAt": "2026-11-12T12:51:00Z"
  },
  {
    "id": "ORD-1005",
    "customer": "Ethan Yoon",
    "status": "Shipped",
    "amount": 48800,
    "orderedAt": "2026-11-25T13:08:00Z"
  },
  {
    "id": "ORD-1006",
    "customer": "Evelyn Kwon",
    "status": "Paid",
    "amount": 24700,
    "orderedAt": "2026-11-10T14:25:00Z"
  },
  {
    "id": "ORD-1007",
    "customer": "Noah Kim",
    "status": "Delivered",
    "amount": 48600,
    "orderedAt": "2026-11-23T15:42:00Z"
  },
  {
    "id": "ORD-1008",
    "customer": "Isabella Jang",
    "status": "Preparing",
    "amount": 24500,
    "orderedAt": "2026-11-08T16:59:00Z"
  },
  {
    "id": "ORD-1009",
    "customer": "Mia Chen",
    "status": "Cancelled",
    "amount": 48400,
    "orderedAt": "2026-11-21T17:16:00Z"
  },
  {
    "id": "ORD-1010",
    "customer": "Emma Lee",
    "status": "Shipped",
    "amount": 24300,
    "orderedAt": "2026-11-06T18:33:00Z"
  },
  {
    "id": "ORD-1011",
    "customer": "Mason Lim",
    "status": "Paid",
    "amount": 48200,
    "orderedAt": "2026-11-19T19:50:00Z"
  },
  {
    "id": "ORD-1012",
    "customer": "Aria Ahn",
    "status": "Delivered",
    "amount": 24100,
    "orderedAt": "2026-11-04T20:07:00Z"
  },
  {
    "id": "ORD-1013",
    "customer": "Oliver Choi",
    "status": "Preparing",
    "amount": 48000,
    "orderedAt": "2026-11-17T09:24:00Z"
  },
  {
    "id": "ORD-1014",
    "customer": "Amelia Han",
    "status": "Cancelled",
    "amount": 23900,
    "orderedAt": "2026-11-02T10:41:00Z"
  },
  {
    "id": "ORD-1015",
    "customer": "James Song",
    "status": "Shipped",
    "amount": 47800,
    "orderedAt": "2026-11-15T11:58:00Z"
  },
  {
    "id": "ORD-1016",
    "customer": "Ava Jung",
    "status": "Paid",
    "amount": 23700,
    "orderedAt": "2026-11-28T12:15:00Z"
  },
  {
    "id": "ORD-1017",
    "customer": "Theo Tak",
    "status": "Delivered",
    "amount": 47600,
    "orderedAt": "2026-11-13T13:32:00Z"
  },
  {
    "id": "ORD-1018",
    "customer": "Grace Jeon",
    "status": "Preparing",
    "amount": 23500,
    "orderedAt": "2026-11-26T14:49:00Z"
  },
  {
    "id": "ORD-1019",
    "customer": "Lucas Kang",
    "status": "Cancelled",
    "amount": 47400,
    "orderedAt": "2026-11-11T15:06:00Z"
  },
  {
    "id": "ORD-1020",
    "customer": "Harper Seo",
    "status": "Shipped",
    "amount": 23300,
    "orderedAt": "2026-11-24T16:23:00Z"
  },
  {
    "id": "ORD-1021",
    "customer": "Mia Chen",
    "status": "Paid",
    "amount": 47200,
    "orderedAt": "2026-11-09T17:40:00Z"
  },
  {
    "id": "ORD-1022",
    "customer": "Sophia Cho",
    "status": "Delivered",
    "amount": 23100,
    "orderedAt": "2026-11-22T18:57:00Z"
  },
  {
    "id": "ORD-1023",
    "customer": "Elijah Shin",
    "status": "Preparing",
    "amount": 47000,
    "orderedAt": "2026-11-07T19:14:00Z"
  },
  {
    "id": "ORD-1024",
    "customer": "Liam Park",
    "status": "Cancelled",
    "amount": 22900,
    "orderedAt": "2026-11-20T20:31:00Z"
  },
  {
    "id": "ORD-1025",
    "customer": "Ethan Yoon",
    "status": "Shipped",
    "amount": 46800,
    "orderedAt": "2026-11-05T09:48:00Z"
  },
  {
    "id": "ORD-1026",
    "customer": "Evelyn Kwon",
    "status": "Paid",
    "amount": 22700,
    "orderedAt": "2026-11-18T10:05:00Z"
  },
  {
    "id": "ORD-1027",
    "customer": "Noah Kim",
    "status": "Delivered",
    "amount": 46600,
    "orderedAt": "2026-11-03T11:22:00Z"
  },
  {
    "id": "ORD-1028",
    "customer": "Isabella Jang",
    "status": "Preparing",
    "amount": 22500,
    "orderedAt": "2026-11-16T12:39:00Z"
  },
  {
    "id": "ORD-1029",
    "customer": "Mia Chen",
    "status": "Cancelled",
    "amount": 46400,
    "orderedAt": "2026-11-01T13:56:00Z"
  },
  {
    "id": "ORD-1030",
    "customer": "Emma Lee",
    "status": "Shipped",
    "amount": 22300,
    "orderedAt": "2026-11-14T14:13:00Z"
  },
  {
    "id": "ORD-1031",
    "customer": "Mason Lim",
    "status": "Paid",
    "amount": 46200,
    "orderedAt": "2026-11-27T15:30:00Z"
  },
  {
    "id": "ORD-1032",
    "customer": "Aria Ahn",
    "status": "Delivered",
    "amount": 22100,
    "orderedAt": "2026-11-12T16:47:00Z"
  },
  {
    "id": "ORD-1033",
    "customer": "Oliver Choi",
    "status": "Preparing",
    "amount": 46000,
    "orderedAt": "2026-11-25T17:04:00Z"
  },
  {
    "id": "ORD-1034",
    "customer": "Amelia Han",
    "status": "Cancelled",
    "amount": 21900,
    "orderedAt": "2026-11-10T18:21:00Z"
  },
  {
    "id": "ORD-1035",
    "customer": "James Song",
    "status": "Shipped",
    "amount": 45800,
    "orderedAt": "2026-11-23T19:38:00Z"
  },
  {
    "id": "ORD-1036",
    "customer": "Ava Jung",
    "status": "Paid",
    "amount": 21700,
    "orderedAt": "2026-11-08T20:55:00Z"
  },
  {
    "id": "ORD-1037",
    "customer": "Logan Oh",
    "status": "Delivered",
    "amount": 45600,
    "orderedAt": "2026-11-21T09:12:00Z"
  },
  {
    "id": "ORD-1038",
    "customer": "Grace Jeon",
    "status": "Preparing",
    "amount": 21500,
    "orderedAt": "2026-11-06T10:29:00Z"
  },
  {
    "id": "ORD-1039",
    "customer": "Lucas Kang",
    "status": "Cancelled",
    "amount": 45400,
    "orderedAt": "2026-11-19T11:46:00Z"
  },
  {
    "id": "ORD-1040",
    "customer": "Harper Seo",
    "status": "Shipped",
    "amount": 21300,
    "orderedAt": "2026-11-04T12:03:00Z"
  }
];
